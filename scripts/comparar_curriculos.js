// Compara PDFs de currículo recém-baixados do CAGR com os que o site usa.
//
// Por que existe: o CAGR muda o conteúdo de um currículo sem mudar o número
// da versão (em 02/12/2026, 8 cursos tinham mudado desde julho). Então não
// basta olhar o nome do arquivo: é preciso ler e comparar disciplina por disciplina.
//
// Uso:
//   1. Baixar os PDFs pela página public/curriculos/baixar_curriculos_ctc.html,
//      todos numa pasta (o nome dos arquivos não importa).
//   2. node scripts/comparar_curriculos.js <pasta>
//
// Para cada PDF baixado, identifica curso e versão pela capa ("Curso: 203 - ...",
// "Currículo: 20251") e diz se:
//   - é a versão que o site usa, e se o conteúdo mudou;
//   - é uma versão guardada no repositório (não usada), e se mudou;
//   - é uma versão que o repositório não tem, com um resumo para avaliar se
//     está completa (o CAGR publica currículos novos aos poucos).
// Só lê e informa: não copia nem altera nada.
const fs = require("fs");
const path = require("path");
const { loadPdf, parseCurriculum, CURSOS_CONFIG, curriculosDir } = require("./gerar_db_v3");

// Lê da capa (página 1) o código do curso e a versão do currículo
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

function resumo(c) {
  const ob = c.disciplinas.filter((d) => d.tipo === "obrigatoria");
  const fases = [...new Set(ob.map((d) => d.fase))].sort((a, b) => a - b);
  return (
    `${ob.length} obrigatórias (${ob.reduce((s, d) => s + (d.cred || 0), 0)} créditos) em ${fases.length} fases, ` +
    `${c.disciplinas.filter((d) => d.fase === 0).length} optativas, ${c.limites.cargaOptativas}h de optativas`
  );
}

function diferencas(a, b) {
  const ma = new Map(a.disciplinas.map((d) => [d.id, d]));
  const mb = new Map(b.disciplinas.map((d) => [d.id, d]));
  const saiu = [...ma.keys()].filter((k) => !mb.has(k));
  const entrou = [...mb.keys()].filter((k) => !ma.has(k));
  const campos = {};
  for (const [id, da] of ma) {
    const db = mb.get(id);
    if (!db) continue;
    for (const f of new Set([...Object.keys(da), ...Object.keys(db)])) {
      if (JSON.stringify(da[f]) !== JSON.stringify(db[f])) campos[f] = (campos[f] || 0) + 1;
    }
  }
  const limites = JSON.stringify(a.limites) !== JSON.stringify(b.limites);
  const igual = !saiu.length && !entrou.length && !Object.keys(campos).length && !limites;
  return { igual, saiu, entrou, campos, limites };
}

const lista = (ids) => ids.slice(0, 10).join(" ") + (ids.length > 10 ? ` (+${ids.length - 10})` : "");

async function ler(arquivo) {
  const data = await loadPdf(arquivo);
  return { capa: lerCapa(data), curso: parseCurriculum(data, "x", "x", "CTC").curso };
}

(async () => {
  const pasta = process.argv[2];
  if (!pasta || !fs.existsSync(pasta)) {
    console.error("Uso: node scripts/comparar_curriculos.js <pasta com os PDFs baixados>");
    process.exit(1);
  }

  // Tudo que o repositório tem, por curso + versão; marca o que está em uso
  const emUso = new Set(CURSOS_CONFIG.map((c) => c.file));
  const repo = new Map(); // "203|20251" -> { arquivo, usado, key, curso }
  const usadoPorCodigo = new Map(); // "203" -> ["20251 (mec_novo)", ...]
  for (const arq of fs.readdirSync(curriculosDir).filter((f) => /\.pdf$/i.test(f))) {
    const { capa, curso } = await ler(path.join(curriculosDir, arq));
    const cfg = CURSOS_CONFIG.find((c) => c.file === arq);
    repo.set(`${capa.codigo}|${capa.versao}`, { arquivo: arq, usado: emUso.has(arq), key: cfg && cfg.key, curso });
    if (cfg) {
      if (!usadoPorCodigo.has(capa.codigo)) usadoPorCodigo.set(capa.codigo, []);
      usadoPorCodigo.get(capa.codigo).push(`${capa.versao} (${cfg.key})`);
    }
  }

  const baixados = fs.readdirSync(pasta).filter((f) => /\.pdf$/i.test(f)).sort();
  const contagem = { igual: 0, mudou: 0, nova: 0 };
  for (const arq of baixados) {
    const novo = await ler(path.join(pasta, arq));
    const { codigo, curso: nomeCurso, versao } = novo.capa;
    const titulo = `${codigo} ${nomeCurso} — currículo ${versao}`;
    const noRepo = repo.get(`${codigo}|${versao}`);

    if (noRepo) {
      const d = diferencas(noRepo.curso, novo.curso);
      const papel = noRepo.usado ? `EM USO no site (${noRepo.key})` : "guardado, não usado";
      if (d.igual) {
        contagem.igual++;
        console.log(`= ${titulo}: igual ao do repositório [${papel}]`);
        continue;
      }
      contagem.mudou++;
      console.log(`\n≠ ${titulo}: MUDOU no CAGR [${papel}]`);
      if (d.entrou.length) console.log(`    entraram ${d.entrou.length}: ${lista(d.entrou)}`);
      if (d.saiu.length) console.log(`    saíram ${d.saiu.length}: ${lista(d.saiu)}`);
      if (Object.keys(d.campos).length) console.log(`    campos alterados: ${JSON.stringify(d.campos)}`);
      if (d.limites) console.log(`    limites: ${JSON.stringify(noRepo.curso.limites)} → ${JSON.stringify(novo.curso.limites)}`);
      console.log(`    antes: ${resumo(noRepo.curso)}`);
      console.log(`    agora: ${resumo(novo.curso)}`);
      console.log(`    → para atualizar: copiar sobre public/curriculos/${noRepo.arquivo} e rodar npm run db`);
    } else {
      contagem.nova++;
      const usados = usadoPorCodigo.get(codigo);
      console.log(`\n+ ${titulo}: versão que o repositório NÃO tem`);
      console.log(`    o site usa: ${usados ? usados.join(", ") : "nenhuma (curso fora do site)"}`);
      console.log(`    resumo: ${resumo(novo.curso)}`);
      console.log("    → conferir se está completa e para quem vale (calouros ou alunos atuais)");
    }
  }
  console.log(
    `\n${baixados.length} PDFs: ${contagem.igual} iguais, ${contagem.mudou} mudaram, ${contagem.nova} versões novas`
  );
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
