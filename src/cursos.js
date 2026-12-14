// --- ARQUIVO: src/cursos.js ---
// Catálogo da página inicial: os cursos como o aluno os conhece e qual
// currículo do database vale para cada faixa de entrada.
//
// Regra: cada aluno segue o currículo que estava valendo quando ele entrou,
// então o currículo certo é o mais novo que começou até a entrada dele. Em vez
// de pedir o semestre exato, a página mostra só as faixas que mudam alguma coisa
// ("Até 2026.2" / "Em 2027.1 ou depois").
//
// Lógica pura, sem React e sem import: o database entra como parâmetro.
// Testes: scripts/teste_cursos.js.

// Quem entrou antes disso já passou do prazo máximo do curso (cerca de 18
// semestres) na matrícula de 2027.1. Currículo que começou até aqui não gera a
// pergunta "antes de".
export const LIMITE_ENTRADA = 20181;

// Onde fica a escolha do aluno no navegador
export const CHAVE_LOCAL = "plangrad_curso";

export const EMAIL_CONTATO = "ogabriel.coimbra@gmail.com";
export const LINK_CAGR = "https://cagr.sistemas.ufsc.br/modules/aluno/";

// versoes: chaves do database (o currículo de cada uma vem do próprio database).
// futuras: currículo que já existe no CAGR mas ainda não está completo.
// antes: o que dizer a quem entrou antes do currículo mais antigo.
export const CATALOGO = [
  { id: "arq", nome: "Arquitetura e Urbanismo", versoes: ["arq"] },
  { id: "cco", nome: "Ciências da Computação", versoes: ["cco", "cco_2027"] },
  { id: "civil", nome: "Engenharia Civil", versoes: ["civil", "civil_2027"] },
  { id: "alimentos", nome: "Engenharia de Alimentos", versoes: ["alimentos"] },
  { id: "automacao", nome: "Engenharia de Controle e Automação", versoes: ["automacao_antigo", "automacao"] },
  { id: "materiais", nome: "Engenharia de Materiais", versoes: ["materiais"] },
  {
    id: "prod",
    nome: "Engenharia de Produção",
    versoes: ["prod_plena"],
    // Antes de 2023.1, Produção era três cursos (Civil, Elétrica e Mecânica)
    antes: { tipo: "outros_cursos", cursos: ["prod_civil", "prod_eletrica", "prod_mecanica"] },
  },
  { id: "prod_civil", nome: "Engenharia de Produção Civil", versoes: ["prod_civil"] },
  { id: "prod_eletrica", nome: "Engenharia de Produção Elétrica", versoes: ["prod_eletrica"] },
  { id: "prod_mecanica", nome: "Engenharia de Produção Mecânica", versoes: ["prod_mecanica"] },
  { id: "eletrica", nome: "Engenharia Elétrica", versoes: ["eletrica"], futuras: [{ curriculo: "20271", motivo: "incompleto" }] },
  { id: "eletronica", nome: "Engenharia Eletrônica", versoes: ["eletronica"] },
  { id: "mec", nome: "Engenharia Mecânica", versoes: ["mec_antigo", "mec_novo"] },
  { id: "quimica", nome: "Engenharia Química", versoes: ["quimica"], futuras: [{ curriculo: "20271", motivo: "incompleto" }] },
  { id: "sanitaria", nome: "Engenharia Sanitária e Ambiental", versoes: ["sanitaria"] },
  { id: "sin", nome: "Sistemas de Informação", versoes: ["sin", "sin_2027"] },
];

// "20071" → "2007.1"
export function formatarCurriculo(v) {
  const s = String(v || "");
  return s.length === 5 ? `${s.slice(0, 4)}.${s.slice(4)}` : s;
}

// 20271 → 20262 ; 20262 → 20261
function semestreAnterior(v) {
  return v % 10 === 1 ? (Math.floor(v / 10) - 1) * 10 + 2 : v - 1;
}

export function itemDoCatalogo(id) {
  return CATALOGO.find((c) => c.id === id) || null;
}

// Curso do catálogo que contém esta chave do database
export function itemDaChave(key) {
  return CATALOGO.find((c) => c.versoes.includes(key)) || null;
}

// Faixas de entrada de um curso, na ordem em que aparecem na tela.
// Cada faixa: { id, rotulo, desc, tipo, key, curriculo, cursos }
//   tipo "ok": o site tem o currículo (key);
//   tipo "falta": entrou antes do currículo mais antigo que o site tem
//                 (key = o mais antigo, para usar mesmo assim);
//   tipo "incompleto": currículo novo, ainda incompleto no CAGR
//                 (key = o mais novo disponível, para usar por enquanto);
//   tipo "outros_cursos": o curso não existia; cursos = alternativas.
// Uma faixa só: o curso não precisa perguntar nada.
export function faixasDoCurso(item, cursos) {
  if (!item) return [];
  const todas = [
    ...item.versoes
      .filter((key) => cursos[key])
      .map((key) => ({ curriculo: Number(cursos[key].curriculo), key, disponivel: true })),
    ...(item.futuras || []).map((f) => ({ curriculo: Number(f.curriculo), key: null, disponivel: false })),
  ].sort((a, b) => a.curriculo - b.curriculo);
  if (!todas.length) return [];

  const disponiveis = todas.filter((v) => v.disponivel);
  const faixas = [];
  const primeira = todas[0];
  if (primeira.curriculo > LIMITE_ENTRADA) {
    const antesOutros = item.antes && item.antes.tipo === "outros_cursos";
    faixas.push({
      rotulo: `Antes de ${formatarCurriculo(primeira.curriculo)}`,
      desc: `antes de ${formatarCurriculo(primeira.curriculo)}`,
      tipo: antesOutros ? "outros_cursos" : "falta",
      key: antesOutros ? null : disponiveis[0].key,
      curriculo: antesOutros ? null : String(disponiveis[0].curriculo),
      cursos: antesOutros ? item.antes.cursos : null,
    });
  }
  todas.forEach((v, i) => {
    const prox = todas[i + 1];
    const ini = formatarCurriculo(v.curriculo);
    let rotulo, desc;
    if (!prox) {
      rotulo = `Em ${ini} ou depois`;
      desc = `em ${ini} ou depois`;
    } else {
      const fim = formatarCurriculo(semestreAnterior(prox.curriculo));
      if (i === 0 && v.curriculo <= LIMITE_ENTRADA) {
        rotulo = `Até ${fim}`;
        desc = `até ${fim}`;
      } else {
        rotulo = `De ${ini} a ${fim}`;
        desc = `de ${ini} a ${fim}`;
      }
    }
    if (v.disponivel) {
      faixas.push({ rotulo, desc, tipo: "ok", key: v.key, curriculo: String(v.curriculo), cursos: null });
    } else {
      // usa o mais novo disponível antes dele (ou o mais antigo, se não houver)
      const usar = [...disponiveis].reverse().find((d) => d.curriculo < v.curriculo) || disponiveis[0];
      faixas.push({
        rotulo,
        desc,
        tipo: "incompleto",
        key: usar.key,
        curriculo: String(usar.curriculo),
        curriculoNovo: String(v.curriculo),
        cursos: null,
      });
    }
  });
  return faixas.map((f, i) => ({ ...f, id: `f${i}` }));
}

// Escolha do curso a partir do Histórico Síntese do CAGR, que traz o código do
// curso ("237") e o currículo do aluno ("20231"). Mesmo formato da escolha da
// página inicial ({ key, situacao, faixa }), mais o item do catálogo.
// null = o curso não está no site.
//   ok: o site tem exatamente o currículo do aluno;
//   incompleto: currículo novo, ainda incompleto no CAGR (usa o mais novo que há);
//   falta: o site não tem esse currículo (usa o mais novo anterior a ele, ou o
//          mais antigo); a faixa diz qual é, para o e-mail de pedido.
export function escolhaDoHistorico(codigoCurso, curriculoAluno, cursos) {
  const cod = String(codigoCurso || "");
  const cur = String(curriculoAluno || "");
  const chaves = Object.keys(cursos)
    .filter((k) => String(cursos[k].codigoCurso) === cod)
    .sort((a, b) => Number(cursos[a].curriculo) - Number(cursos[b].curriculo));
  if (!cod || !chaves.length) return null;
  const exata = chaves.find((k) => String(cursos[k].curriculo) === cur);
  if (exata) {
    const item = itemDaChave(exata);
    const faixas = faixasDoCurso(item, cursos);
    const faixa = faixas.length > 1 ? faixas.find((f) => f.tipo === "ok" && f.key === exata) : null;
    return { key: exata, situacao: "ok", faixa: faixa ? faixa.desc : null, item };
  }
  const usar = [...chaves].reverse().find((k) => Number(cursos[k].curriculo) < Number(cur)) || chaves[0];
  const item = itemDaChave(usar);
  const futura = item && (item.futuras || []).some((f) => String(f.curriculo) === cur);
  return {
    key: usar,
    situacao: futura ? "incompleto" : "falta",
    faixa: /^\d{5}$/.test(cur) ? `com o currículo ${formatarCurriculo(cur)}` : null,
    item,
  };
}

// E-mail pronto para pedir um currículo que o site não tem
export function mailtoCurriculo(item, faixa) {
  const assunto = "PlanGrad: falta o meu currículo";
  const corpo =
    `Curso: ${item ? item.nome : ""}\n` +
    `Entrei: ${faixa ? faixa.desc : ""}\n\n` +
    "(Anexe o PDF do Currículo do Curso, baixado no CAGR. Não precisa mandar o seu histórico.)";
  return `mailto:${EMAIL_CONTATO}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
}

// Escolha salva no navegador: { key, situacao, faixa }.
// Quem usava o site antes da página nova não tem escolha salva: se só um
// curso tem dados marcados, é ele.
export function lerEscolhaSalva(storage, cursos) {
  try {
    const salvo = JSON.parse(storage.getItem(CHAVE_LOCAL) || "null");
    if (salvo && cursos[salvo.key]) return salvo;
  } catch (e) {
    // valor corrompido: segue para a dedução
  }
  const tamanho = (k, s) => {
    try {
      const v = JSON.parse(storage.getItem(`ufsc_${k}_${s}`) || "[]");
      return Array.isArray(v) ? v.length : 0;
    } catch (e) {
      return 0;
    }
  };
  const comDados = Object.keys(cursos).filter((k) => tamanho(k, "done") + tamanho(k, "plan") > 0);
  return comDados.length === 1 ? { key: comDados[0], situacao: "ok", faixa: null, deduzido: true } : null;
}

export function salvarEscolha(storage, escolha) {
  try {
    if (escolha) storage.setItem(CHAVE_LOCAL, JSON.stringify(escolha));
    else storage.removeItem(CHAVE_LOCAL);
  } catch (e) {
    // localStorage bloqueado: a escolha vale só nesta visita
  }
}
