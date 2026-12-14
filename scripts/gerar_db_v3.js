// gerar_db_v3.js — Parser posicional de currículos UFSC (CAGR) via pdf2json
//
// Por que v3: o v2 parseava o TXT extraído, que perde as coordenadas das colunas
// e inverte a ordem visual das linhas. O v3 lê o PDF diretamente e usa as
// coordenadas (x, y) de cada fragmento de texto, o que permite:
//   1. Reconstruir expressões de pré-requisito com lógica OU/E (modelo DNF)
//   2. Popular equivalências automaticamente (também DNF)
//   3. Nomes completos (junta linhas de continuação)
//   4. reqHoras lido da coluna "Pré CH" real (sem hardcode)
//   5. Categorizar optativas pelo "Rol" de origem
//   6. Auto-calibrar colunas pelo cabeçalho de cada página (robusto p/ outros cursos)
//
// Modelo de saída por disciplina:
//   req / equivalentes: DNF — array de grupos-E; satisfeito se ALGUM grupo
//   tiver TODOS os códigos cumpridos. Ex: (A e B) ou C  =>  [["A","B"],["C"]]
//
// Uso: node scripts/gerar_db_v3.js

const fs = require("fs");
const path = require("path");
const PDFParser = require("pdf2json");
const REGRAS = require("./regras_curriculos");

const curriculosDir = path.join(__dirname, "..", "public", "curriculos");
const CODE_RE = /^[A-Z]{2,4}\d{4}$/;

// ---------- Utilitários ----------

function loadPdf(file) {
  return new Promise((resolve, reject) => {
    const p = new PDFParser();
    p.on("pdfParser_dataError", (e) => reject(e.parserError || e));
    p.on("pdfParser_dataReady", (data) => resolve(data));
    p.loadPDF(file);
  });
}

// Lê da capa (página 1) o código do curso e a versão do currículo:
// "Curso: 203 - ENGENHARIA MECÂNICA", "Currículo: 20251".
function lerCapa(data) {
  const frags = data.Pages[0].Texts.map((t) => ({ x: t.x, y: t.y, s: decodeURIComponent(t.R[0].T).trim() }));
  const valorAoLado = (rotulo) => {
    const r = frags.find((f) => f.s.startsWith(rotulo));
    if (!r) return null;
    const resto = r.s.slice(rotulo.length).trim();
    if (resto) return resto;
    const prox = frags
      .filter((f) => Math.abs(f.y - r.y) < 0.6 && f.x > r.x)
      .sort((a, b) => a.x - b.x)[0];
    return prox ? prox.s : null;
  };
  const curso = valorAoLado("Curso:") || "";
  const versao = valorAoLado("Currículo:") || "";
  return { codigo: (curso.match(/^\d+/) || [""])[0], curso: curso.replace(/^\d+\s*-\s*/, ""), versao };
}

// Agrupa os fragmentos de texto de uma página em linhas visuais (cluster por y)
function buildRows(page) {
  const frags = page.Texts.map((t) => ({
    x: t.x,
    y: t.y,
    s: decodeURIComponent(t.R[0].T),
  })).sort((a, b) => a.y - b.y || a.x - b.x);

  const rows = [];
  for (const f of frags) {
    const last = rows[rows.length - 1];
    if (last && Math.abs(f.y - last.y) < 0.3) {
      last.frags.push(f);
    } else {
      rows.push({ y: f.y, frags: [f] });
    }
  }
  rows.forEach((r) => r.frags.sort((a, b) => a.x - b.x));
  return rows;
}

const rowText = (r) => r.frags.map((f) => f.s).join(" ");

// ---------- Parser de expressões OU/E -> DNF ----------
// Gramática: expr := and ("ou" and)* ; and := atom (("e"|"eh") atom)* ; atom := CODE | "(" expr ")"
// Tolerante a parênteses desbalanceados (PDF pode quebrar expressão entre páginas).

function tokenize(str) {
  const tokens = [];
  const re = /([A-Z]{2,4}\d{4})|(\bou\b)|(\beh?\b)|([()])/g;
  let m;
  while ((m = re.exec(str))) {
    if (m[1]) tokens.push({ t: "code", v: m[1] });
    else if (m[2]) tokens.push({ t: "ou" });
    else if (m[3]) tokens.push({ t: "e" });
    else tokens.push({ t: m[4] });
  }
  return tokens;
}

function parseExpr(tokens, pos = { i: 0 }) {
  // OR de ANDs
  const orGroups = [parseAnd(tokens, pos)];
  while (pos.i < tokens.length && tokens[pos.i].t === "ou") {
    pos.i++;
    orGroups.push(parseAnd(tokens, pos));
  }
  return { type: "or", kids: orGroups };
}

function parseAnd(tokens, pos) {
  const kids = [parseAtom(tokens, pos)];
  while (pos.i < tokens.length && tokens[pos.i].t === "e") {
    pos.i++;
    kids.push(parseAtom(tokens, pos));
  }
  return { type: "and", kids };
}

function parseAtom(tokens, pos) {
  const tk = tokens[pos.i];
  if (!tk) return { type: "empty" };
  if (tk.t === "code") {
    pos.i++;
    return { type: "code", v: tk.v };
  }
  if (tk.t === "(") {
    pos.i++;
    const e = parseExpr(tokens, pos);
    if (tokens[pos.i] && tokens[pos.i].t === ")") pos.i++; // tolera ausência
    return e;
  }
  pos.i++; // token inesperado: pula (tolerância)
  return parseAtom(tokens, pos);
}

function toDNF(node) {
  // retorna array de grupos-E: [["A","B"],["C"]]
  if (!node || node.type === "empty") return [];
  if (node.type === "code") return [[node.v]];
  const kidDNFs = node.kids.map(toDNF).filter((d) => d.length > 0);
  if (kidDNFs.length === 0) return [];
  if (node.type === "or") return kidDNFs.flat();
  // AND: produto cartesiano dos grupos
  return kidDNFs.reduce((acc, dnf) => {
    const out = [];
    for (const g1 of acc) for (const g2 of dnf) out.push([...new Set([...g1, ...g2])]);
    return out;
  });
}

function exprToDNF(str) {
  if (!str || !str.trim()) return [];
  return toDNF(parseExpr(tokenize(str)));
}

// ---------- Carga de optativas ----------

// Decide limites.cargaOptativas e registra de onde veio (limites.fonteCargaOptativas):
//   "texto"  = regra de regras_curriculos.js, com o trecho achado no PDF
//   "capa"   = "Optativas Profissionais: N H/A" da capa
//   "padrao" = nenhum dos dois: 288h, um palpite (hoje, os currículos de 2027.1)
// A regra só vale se o trecho estiver no PDF; senão avisa e cai na capa/padrão.
const normTrecho = (t) => t.normalize("NFC").replace(/\s+/g, " ").trim().toLowerCase();

function aplicarCargaOptativas(limites, cargaDaCapa, regraDoCurso, textoDoPdf, warnings) {
  limites.cargaOptativas = cargaDaCapa ?? limites.cargaOptativas;
  limites.fonteCargaOptativas = cargaDaCapa != null ? "capa" : "padrao";
  const regra = regraDoCurso && regraDoCurso.cargaOptativas;
  if (!regra) return;
  if (!normTrecho(textoDoPdf.join("\n")).includes(normTrecho(regra.trecho))) {
    warnings.push(
      `regras_curriculos: trecho da carga de optativas (${regra.valor}h) não está mais no PDF; ` +
        `ficou ${limites.cargaOptativas}h (${limites.fonteCargaOptativas}). Conferir o texto novo.`
    );
    return;
  }
  if (cargaDaCapa != null && cargaDaCapa !== regra.valor) {
    warnings.push(`carga de optativas: a capa diz ${cargaDaCapa}h e o texto diz ${regra.valor}h; vale o texto`);
  }
  limites.cargaOptativas = regra.valor;
  limites.fonteCargaOptativas = "texto";
}

// Regra do que conta como optativa (regras_curriculos.js → curso.regras.optativas),
// lida pelo cartão de optativas do Histórico. Sem regra, ou com o trecho fora do
// PDF: livre "nao_informado" (o site deixa marcar matéria de outro curso e avisa).
// O trecho não vai para o database: só serve para conferir aqui.
const CAMPOS_REGRA_OPTATIVAS = ["livre", "livreMax", "rolMin", "confirmar", "aviso"];

function aplicarRegraOptativas(regraDoCurso, textoDoPdf, warnings, disciplinas = []) {
  const regra = regraDoCurso && regraDoCurso.optativas;
  if (!regra) return { livre: "nao_informado" };
  const texto = normTrecho(textoDoPdf.join("\n"));
  if (!texto.includes(normTrecho(regra.trecho))) {
    warnings.push(`regras_curriculos: trecho da regra de optativas não está mais no PDF; ficou "nao_informado". Conferir o texto novo.`);
    return { livre: "nao_informado" };
  }
  const out = {};
  for (const c of CAMPOS_REGRA_OPTATIVAS) if (regra[c] !== undefined) out[c] = regra[c];
  // Atividades complementares que contam como optativa (06/12/2026): só com o
  // próprio trecho no PDF e com as matérias na seção de optativas do currículo
  const at = regra.atividades;
  if (at) {
    const daSecao = disciplinas.filter((d) => d.fase === 0);
    const ids = at.ids
      ? at.ids.filter((id) => daSecao.some((d) => d.id === id))
      : daSecao.filter((d) => d.cred > 0 && (d.rol || "").trim().toLowerCase() === at.rol.toLowerCase()).map((d) => d.id); // sem o intercâmbio (0 créditos)
    if (!texto.includes(normTrecho(at.trecho)))
      warnings.push("regras_curriculos: trecho das atividades que contam como optativa não está mais no PDF; elas voltam a não contar.");
    else if (ids.length === 0 || (at.ids && ids.length !== at.ids.length))
      warnings.push(`regras_curriculos: atividades que contam como optativa não estão todas no PDF (${(at.ids || [at.rol]).join(", ")}); elas voltam a não contar.`);
    else out.atividades = { ids, max: at.max, comoLivre: !!at.comoLivre };
  }
  return out;
}

// Estágio com caminhos ("1 longo ou 2 curtos": regras_curriculos.js → curso.regras.estagio).
// Só vale com o trecho no PDF e com todas as matérias dos caminhos no currículo.
function aplicarRegraEstagio(regraDoCurso, textoDoPdf, idsDoCurso, warnings) {
  const regra = regraDoCurso && regraDoCurso.estagio;
  if (!regra) return undefined;
  if (!normTrecho(textoDoPdf.join("\n")).includes(normTrecho(regra.trecho))) {
    warnings.push(`regras_curriculos: trecho da regra do estágio não está mais no PDF; os estágios voltam a ser matérias soltas. Conferir o texto novo.`);
    return undefined;
  }
  const faltam = regra.caminhos.flatMap((c) => c.ids).filter((id) => !idsDoCurso.has(id));
  if (faltam.length) {
    warnings.push(`regras_curriculos: estágio cita ${faltam.join(", ")}, que não está no currículo; regra ignorada.`);
    return undefined;
  }
  return { rotulo: regra.rotulo, caminhos: regra.caminhos.map((c) => ({ ids: [...c.ids], nome: c.nome })) };
}

// ---------- Parser principal ----------

function parseCurriculum(pdfData, cursoKey, nomeCurso, centro) {
  const disciplinasObj = {};
  const ordem = []; // preserva ordem de aparição
  const warnings = [];

  let fase = 0; // 0 = fora de fase (rols/optativas)
  let rol = null;
  const limites = { cargaOptativas: 288, horasEstagio: 324, horasTCC: 126 }; // defaults; sobrescritos pela capa
  // Colunas padrão (recalibradas pelo cabeçalho de cada página)
  let col = { code: 2.3, nome: 4.9, tipo: 15.5, ha: 17.4, aulas: 19.2, equiv: 21.6, prereq: 25.9, conjunto: 30, preCH: 33.2 };
  let current = null; // disciplina em construção (para linhas de continuação)
  let currentMainY = -99;

  const zone = (x) => {
    if (x < col.tipo - 0.5) return x < col.nome - 0.5 ? "code" : "nome";
    if (x < col.equiv - 0.5) return "meta"; // tipo/ha/aulas
    if (x < col.prereq - 0.5) return "equiv";
    if (x < col.conjunto - 0.5) return "prereq";
    return "preCH"; // inclui coluna Conjunto (vazia nos PDFs analisados)
  };

  let cargaDaCapa = null; // "Optativas Profissionais: N H/A", quando a capa traz
  const textoDoPdf = []; // todas as linhas, para conferir os trechos de regras_curriculos.js

  // Nome que termina em "e", "de", "em"… ficou pela metade: continua na próxima linha ou página
  const NOME_INCOMPLETO = /(\s(e|de|da|do|das|dos|em|para|com|a|o|à|ao|aos)|,)$/i;

  for (const page of pdfData.Pages) {
    const rows = buildRows(page);
    // Expressões não continuam entre páginas com segurança (o cabeçalho separa), então
    // a disciplina corrente é encerrada. Exceção: o nome que quebrou na virada da página
    // (ex.: EAS5955 "Tópicos Avançados em Controle e" | "Automação V"), que é a 1ª linha da página.
    const nomeQuebrado = current && NOME_INCOMPLETO.test(current.nome) ? current : null;
    let primeiraLinha = true;
    current = null;

    for (const row of rows) {
      const text = rowText(row);
      textoDoPdf.push(text);

      // Lixo estrutural (cabeçalhos/rodapés)
      if (/SeTIC|Página:|CURRÍCULO DO CURSO|^Curso:|^Currículo:|^Habilitação:|Data da consulta|^Disciplina\s+Tipo/.test(text.trim()) ||
          (row.frags.some((f) => f.s === "Disciplina") && row.frags.some((f) => f.s === "Tipo"))) {
        // Recalibra colunas pelo cabeçalho
        if (row.frags.some((f) => f.s === "Disciplina") && row.frags.some((f) => f.s === "Tipo")) {
          for (const f of row.frags) {
            if (f.s === "Disciplina") col.code = f.x;
            if (f.s === "Tipo") col.tipo = f.x;
            if (f.s === "H/A") col.ha = f.x;
            if (f.s === "Aulas") col.aulas = f.x;
            if (f.s === "Equivalentes") col.equiv = f.x;
            if (f.s === "Pré-Requisito") col.prereq = f.x;
            if (f.s === "Conjunto") col.conjunto = f.x;
            if (f.s === "Pré CH") col.preCH = f.x;
          }
          col.nome = col.code + 2.6;
        }
        continue;
      }

      if (primeiraLinha) {
        primeiraLinha = false;
        if (nomeQuebrado && row.frags.every((f) => zone(f.x) === "nome")) {
          nomeQuebrado.nome = (nomeQuebrado.nome + " " + text).replace(/\s+/g, " ").trim();
          continue;
        }
      }

      // Marcadores de seção
      const faseMatch = text.match(/^Fase\s+(\d+)\s*$/i) || text.match(/^(\d+)ª\s*Fase\s*$/i);
      if (faseMatch) {
        fase = parseInt(faseMatch[1], 10);
        rol = null;
        current = null;
        continue;
      }
      // Limites na capa (Estágio: 324 H/A | Optativas Profissionais: 288 H/A)
      const estagioMatch = text.match(/Estágio:\s*(\d+)\s*H\/A/i);
      if (estagioMatch) limites.horasEstagio = parseInt(estagioMatch[1], 10);
      const optMatch = text.match(/Optativas[^:]*:\s*(\d+)\s*H\/A/i);
      if (optMatch) cargaDaCapa = parseInt(optMatch[1], 10);
      // "Número de aulas semanais: Mínimo: 14 Máximo: 31" (créditos por semestre;
      // varia por currículo, de 26 a 33 no máximo). Antes o site usava 14 e 31
      // fixos para todos (achado do Gabriel em 06/12/2026).
      const aulasMatch = text.match(/aulas\s+semanais:\s*M[ií]nimo:\s*(\d+)\s*M[aá]ximo:\s*(\d+)/i);
      if (aulasMatch) {
        limites.aulasMin = parseInt(aulasMatch[1], 10);
        limites.aulasMax = parseInt(aulasMatch[2], 10);
      }

      // Cabeçalhos de seção de optativas (formato varia por curso):
      //   mec_novo: "Rol de Disciplinas Optativas..."  | mec_antigo: "Disciplinas Optativas", "Área de Fabricação"...
      //   prod: "Disciplinas Optativas da Área...", "Atividades Acadêmicas..."
      //   currículos 2027.1 (sin, civil 20271): só "Outras", na posição do título "Fase NN" (#26)
      const first = row.frags[0];
      const isShortHeader = text.length < 80 && row.frags.length <= 2 && first.x > 6 && first.x < 21 &&
        !row.frags.some((f) => CODE_RE.test(f.s.trim()));
      if (isShortHeader) {
        if (/rol de|optativ|pós-gradua|intercâmbio|extra curso|atividades|ações de extensão|complementar|^outras$/i.test(text.trim())) {
          fase = 0;
          rol = text.replace(/^Rol de\s+/i, "").trim();
          current = null;
          continue;
        }
        if (fase === 0 && rol) {
          // Sub-área dentro da seção de optativas (ex: "Área de Fabricação")
          rol = text.trim();
          current = null;
          continue;
        }
      }

      // Linha principal de disciplina: código na coluna 'code'
      const codeFrag = row.frags.find((f) => Math.abs(f.x - col.code) < 0.6 && CODE_RE.test(f.s.trim()));
      if (codeFrag) {
        const id = codeFrag.s.trim();
        const nomeFrags = row.frags.filter((f) => f !== codeFrag && zone(f.x) === "nome");
        const metaFrags = row.frags.filter((f) => zone(f.x) === "meta");
        const tipoStr = (metaFrags.find((f) => /^(Ob|Op|EXT|Ex)$/.test(f.s.trim())) || {}).s;
        const nums = metaFrags.map((f) => f.s.trim()).filter((s) => /^\d+$/.test(s)).map(Number);
        // nums = [H/A, Aulas] (ordem por x)
        const aulas = nums.length >= 2 ? nums[1] : nums[0] || 0;

        const d = {
          id,
          nome: nomeFrags.map((f) => f.s).join(" ").replace(/\s+/g, " ").trim(),
          cred: aulas,
          tipo: tipoStr === "Ob" ? "obrigatoria" : "optativa",
          fase,
          rol,
          _equivStr: row.frags.filter((f) => zone(f.x) === "equiv").map((f) => f.s).join(" "),
          _prereqStr: row.frags.filter((f) => zone(f.x) === "prereq").map((f) => f.s).join(" "),
          _preCHStr: row.frags.filter((f) => zone(f.x) === "preCH").map((f) => f.s).join(" "),
        };
        current = d;
        currentMainY = row.y; // última linha do nome (o nome pode ter 3 linhas: EAS5332, EQA5533)

        if (!disciplinasObj[id]) {
          disciplinasObj[id] = d;
          ordem.push(id);
        } else {
          // Repetida (ex: obrigatória listada de novo em um rol): mantém a primeira,
          // mas continua acumulando continuações na instância corrente (descartada).
        }
        continue;
      }

      // Linhas de continuação (pertencem à disciplina corrente)
      if (current) {
        const equivFrags = row.frags.filter((f) => zone(f.x) === "equiv");
        const prereqFrags = row.frags.filter((f) => zone(f.x) === "prereq");
        const preCHFrags = row.frags.filter((f) => zone(f.x) === "preCH");
        const nomeFrags = row.frags.filter((f) => zone(f.x) === "nome");
        const isExprCont = equivFrags.length || prereqFrags.length || preCHFrags.length;

        if (isExprCont) {
          if (equivFrags.length) current._equivStr += " " + equivFrags.map((f) => f.s).join(" ");
          if (prereqFrags.length) current._prereqStr += " " + prereqFrags.map((f) => f.s).join(" ");
          if (preCHFrags.length) current._preCHStr += " " + preCHFrags.map((f) => f.s).join(" ");
          // nome pode quebrar na mesma linha da continuação de expressão
          if (nomeFrags.length && row.y - currentMainY < 0.85) {
            current.nome = (current.nome + " " + nomeFrags.map((f) => f.s).join(" ")).replace(/\s+/g, " ").trim();
            currentMainY = row.y;
          }
          continue;
        }

        // Só texto na zona do nome: continuação de nome (colada à linha principal) ou ementa
        // Ignora notas de rodapé como "(*) Código de disciplina que serve para..."
        const isFootnote = nomeFrags.length && /^\(\*/.test(nomeFrags[0].s.trim());
        if (isFootnote) { current = null; continue; }
        if (nomeFrags.length && row.frags.length === nomeFrags.length && row.y - currentMainY < 0.85) {
          current.nome = (current.nome + " " + nomeFrags.map((f) => f.s).join(" ")).replace(/\s+/g, " ").trim();
          currentMainY = row.y; // linhas do nome ficam a ~0,58 uma da outra; a ementa, a ~0,92
          continue;
        }
        // Caso contrário: ementa (da próxima disciplina) — encerra continuações da atual
        if (nomeFrags.length) current = null;
      }
    }
  }

  // Converte expressões acumuladas em DNF e reqHoras
  const disciplinas = ordem.map((id) => {
    const d = disciplinasObj[id];
    let reqHoras = 0;
    const hs = d._preCHStr.match(/(\d+)\s*hs/i);
    if (hs) reqHoras = parseInt(hs[1], 10);
    // PDF no formato antigo (sem a coluna "Pré CH", ex.: Automação 1991.1 de
    // 2022): as horas vêm na própria coluna do pré-requisito, "300 horas", às
    // vezes cortadas pelo CAGR ("(DAS5501 3000"). Número solto de 3 ou 4
    // dígitos = horas de curso (código de matéria tem letras antes, sem \b).
    if (!hs) {
      const solto = d._prereqStr.match(/\b(\d{3,4})\b(\s*horas)?/i);
      if (solto) {
        reqHoras = parseInt(solto[1], 10);
        d._prereqStr = d._prereqStr.replace(solto[0], " ");
      }
    }
    const req = exprToDNF(d._prereqStr);
    const equivalentes = exprToDNF(d._equivStr);

    if (!d.cred) warnings.push(`${id} "${d.nome}": créditos = 0`);
    if (d._prereqStr.trim() && req.length === 0) warnings.push(`${id}: expressão de pré-req não parseada: "${d._prereqStr.trim()}"`);
    if (d._equivStr.trim() && equivalentes.length === 0) warnings.push(`${id}: expressão de equivalentes não parseada: "${d._equivStr.trim()}"`);

    return {
      id: d.id,
      nome: d.nome,
      cred: d.cred,
      req,
      reqHoras,
      equivalentes,
      tipo: d.fase === 0 ? "optativa" : d.tipo,
      fase: d.fase,
      rol: d.rol || null,
    };
  });

  const capa = lerCapa(pdfData);
  if (!/^\d{5}$/.test(capa.versao)) warnings.push(`capa: versão do currículo não lida ("${capa.versao}")`);

  aplicarCargaOptativas(limites, cargaDaCapa, REGRAS[cursoKey], textoDoPdf, warnings);
  const regras = { optativas: aplicarRegraOptativas(REGRAS[cursoKey], textoDoPdf, warnings, disciplinas) };
  const estagio = aplicarRegraEstagio(REGRAS[cursoKey], textoDoPdf, new Set(disciplinas.map((d) => d.id)), warnings);
  if (estagio) regras.estagio = estagio;

  return {
    curso: {
      id: cursoKey,
      nome: nomeCurso,
      centro,
      codigoCurso: capa.codigo,
      curriculo: capa.versao, // "20071" = currículo de quem entrou a partir de 2007.1
      limites,
      regras,
      disciplinas,
    },
    warnings,
  };
}

// ---------- Execução ----------

const CURSOS_CONFIG = [
  { file: "CURRICULO_ENGENHARIA_MECÂNICA_20251.pdf.PDF", key: "mec_novo", nome: "Engenharia Mecânica (Novo)", centro: "CTC" },
  { file: "Mecânica antigo.PDF", key: "mec_antigo", nome: "Engenharia Mecânica (Antigo)", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_DE_PRODUÇÃO_-_BACHARELADO_20231.pdf.PDF", key: "prod_plena", nome: "Engenharia de Produção Plena", centro: "CTC" },
  // Cursos do CTC — PDFs baixados do CAGR (curriculoCurso?curso=NNN), nomes originais do CAGR
  // Civil/Elétrica/Química: usamos o currículo anterior — o 20271 ainda está
  // incompleto no CAGR (só fases iniciais cadastradas). Trocar quando completar.
  { file: "CURRICULO_ENGENHARIA_CIVIL_20201.pdf.PDF", key: "civil", nome: "Engenharia Civil", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_ELÉTRICA_20051.pdf.PDF", key: "eletrica", nome: "Engenharia Elétrica", centro: "CTC" },
  { file: "CURRICULO_ARQUITETURA_E_URBANISMO_20261.pdf.PDF", key: "arq", nome: "Arquitetura e Urbanismo", centro: "CTC" },
  { file: "CURRICULO_CIÊNCIAS_DA_COMPUTAÇÃO_20071.pdf.PDF", key: "cco", nome: "Ciências da Computação", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_SANITÁRIA_E_AMBIENTAL_20151.pdf.PDF", key: "sanitaria", nome: "Engenharia Sanitária e Ambiental", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_DE_PRODUÇÃO_CIVIL_20071.pdf.PDF", key: "prod_civil", nome: "Engenharia de Produção Civil", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_DE_PRODUÇÃO_ELÉTRICA_20071.pdf.PDF", key: "prod_eletrica", nome: "Engenharia de Produção Elétrica", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_DE_PRODUÇÃO_MECÂNICA_20071.pdf.PDF", key: "prod_mecanica", nome: "Engenharia de Produção Mecânica", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_DE_ALIMENTOS_19911.pdf.PDF", key: "alimentos", nome: "Engenharia de Alimentos", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_QUÍMICA_19911.pdf.PDF", key: "quimica", nome: "Engenharia Química", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_DE_CONTROLE_E_AUTOMAÇÃO_20241.pdf.PDF", key: "automacao", nome: "Engenharia de Controle e Automação", centro: "CTC" },
  // Automação de quem entrou até 2023.2 (PDF do CAGR de 04/02/2022, sem a coluna "Pré CH")
  { file: "CURRICULO_ENGENHARIA_DE_CONTROLE_E_AUTOMAÇÃO_19911.pdf.PDF", key: "automacao_antigo", nome: "Engenharia de Controle e Automação (currículo 1991.1)", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_ELETRÔNICA_20092.pdf.PDF", key: "eletronica", nome: "Engenharia Eletrônica", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_DE_MATERIAIS_[SEMESTRAL]_20181.pdf.PDF", key: "materiais", nome: "Engenharia de Materiais", centro: "CTC" },
  { file: "CURRICULO_SISTEMAS_DE_INFORMAÇÃO_(NOTURNO)_20111.pdf.PDF", key: "sin", nome: "Sistemas de Informação (noturno)", centro: "CTC" },
  // Currículos de quem entra a partir de 2027.1 (a página inicial escolhe pela data de entrada)
  { file: "CURRICULO_CIÊNCIAS_DA_COMPUTAÇÃO_20271.pdf.PDF", key: "cco_2027", nome: "Ciências da Computação (currículo 2027.1)", centro: "CTC" },
  { file: "CURRICULO_ENGENHARIA_CIVIL_20271.pdf.PDF", key: "civil_2027", nome: "Engenharia Civil (currículo 2027.1)", centro: "CTC" },
  { file: "CURRICULO_SISTEMAS_DE_INFORMAÇÃO_(NOTURNO)_20271.pdf.PDF", key: "sin_2027", nome: "Sistemas de Informação (noturno, currículo 2027.1)", centro: "CTC" },
];

async function main() {
  const cursos = [];
  for (const cfg of CURSOS_CONFIG) {
    const pdfPath = path.join(curriculosDir, cfg.file);
    if (!fs.existsSync(pdfPath)) {
      console.error(`AVISO: PDF não encontrado: ${cfg.file}`);
      continue;
    }
    process.stdout.write(`Processando ${cfg.key}... `);
    const data = await loadPdf(pdfPath);
    const { curso, warnings } = parseCurriculum(data, cfg.key, cfg.nome, cfg.centro);
    cursos.push(curso);
    const obrig = curso.disciplinas.filter((d) => d.tipo === "obrigatoria").length;
    console.log(`${curso.disciplinas.length} disciplinas (${obrig} obrigatórias)`);
    warnings.forEach((w) => console.log(`   ⚠ ${w}`));
  }

  const outputPath = path.join(__dirname, "..", "src", "db_extracao.json");
  fs.writeFileSync(outputPath, JSON.stringify(cursos, null, 2));
  console.log(`\nSalvo em ${outputPath}. Rode: node scripts/merge_db.js`);
}

// Rodando direto (npm run db): gera o database. Importado (comparar_curriculos.js): só exporta.
if (require.main === module) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}

module.exports = { loadPdf, parseCurriculum, lerCapa, aplicarCargaOptativas, aplicarRegraOptativas, aplicarRegraEstagio, CURSOS_CONFIG, curriculosDir };
