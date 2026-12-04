// Teste da lógica pura dos eventos do PostHog (src/rastreio.js, #25).
// Roda direto no node: o módulo não tem import. Carregado num contexto vm
// trocando `export` por declaração normal, como no teste_sugestao.js.
// Uso: node scripts/teste_rastreio.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const codigo = fs
  .readFileSync(path.join(__dirname, "..", "src", "rastreio.js"), "utf8")
  .replace(/^export const /gm, "const ")
  .replace(/^export function /gm, "function ");
const ctx = { setTimeout, clearTimeout, console };
vm.createContext(ctx);
vm.runInContext(
  codigo + "\n;__exports = { EVENTOS, NOME_ABA, ESPERA_MS, ambienteDe, internoDaUrl, criarRastreador, rastreio };",
  ctx
);
const R = ctx.__exports;

let falhas = 0;
const ok = (cond, msg) => {
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};

// Cliente falso do PostHog: guarda o que seria enviado
function clienteFalso() {
  const c = { enviados: [], super: {} };
  c.capture = (evento, props) => c.enviados.push({ evento, props, super: { ...c.super } });
  c.register = (props) => Object.assign(c.super, props);
  c.unregister = (chave) => delete c.super[chave];
  return c;
}
// Relógio falso: os timers só disparam quando o teste manda
function relogioFalso() {
  let prox = 1;
  const timers = new Map();
  return {
    agendar: (fn, ms) => { timers.set(prox, { fn, ms }); return prox++; },
    cancelar: (id) => timers.delete(id),
    passar() { const t = [...timers.values()]; timers.clear(); t.forEach((x) => x.fn()); },
    quantos: () => timers.size,
    ultimoMs: () => [...timers.values()].pop().ms,
  };
}

// --- ambiente ---
ok(R.ambienteDe("www.plangrad.com.br") === "producao", "ambiente: domínio oficial (www.plangrad.com.br) = producao");
ok(R.ambienteDe("plangrad.com.br") === "producao", "ambiente: domínio sem www = producao");
ok(R.ambienteDe("plangrad.vercel.app") === "producao", "ambiente: endereço antigo (redireciona) = producao");
ok(R.ambienteDe("plangrad.com.br.exemplo.com") === "teste", "ambiente: endereço parecido não conta como oficial");
ok(R.ambienteDe("plangrad-git-fix-26-gabriel-coimbra.vercel.app") === "teste", "ambiente: link de teste da Vercel = teste");
ok(R.ambienteDe("localhost") === "local" && R.ambienteDe("127.0.0.1") === "local", "ambiente: npm start = local");
ok(R.ambienteDe("") === "local", "ambiente: sem hostname (jsdom/arquivo) = local");

// --- ?interno ---
ok(R.internoDaUrl("?interno=1") === true, "interno: ?interno=1 marca");
ok(R.internoDaUrl("?a=b&interno=0") === false, "interno: ?interno=0 desmarca");
ok(R.internoDaUrl("") === null && R.internoDaUrl("?interno=10") === null, "interno: sem parâmetro (ou valor estranho) não mexe");

// --- nomes ---
ok(R.NOME_ABA.planejamento === "planejar" && R.NOME_ABA.detalhes === "inicio", "abas: nomes do site, não os internos");
ok(new Set(Object.values(R.EVENTOS)).size === Object.keys(R.EVENTOS).length, "eventos: nomes sem repetição");
ok(Object.values(R.EVENTOS).every((e) => /^[a-z_]+$/.test(e)), "eventos: nomes em snake_case sem acento");

// --- sem cliente: nada quebra ---
{
  const rel = relogioFalso();
  const r = R.criarRastreador(rel);
  let erro = null;
  try {
    r.registrar("x", {});
    r.definirCurso("sin");
    r.registrarQuandoParar("y", {});
    rel.passar();
    r.descarregar();
  } catch (e) { erro = e; }
  ok(erro === null, "sem PostHog (links de teste, sem chave): nenhum erro");
}

// --- conectar: propriedades em todo evento ---
{
  const c = clienteFalso();
  const r = R.criarRastreador(relogioFalso());
  r.conectar(c, { hostname: "www.plangrad.com.br", search: "" });
  r.definirCurso("sin");
  r.registrar(R.EVENTOS.CURSO_ESCOLHIDO, { curso: "sin" });
  ok(c.enviados.length === 1 && c.enviados[0].evento === "curso_escolhido", "registrar: envia na hora");
  ok(c.enviados[0].super.ambiente === "producao" && c.enviados[0].super.curso === "sin", "conectar/definirCurso: ambiente e curso vão em todo evento");
  ok(!("interno" in c.super), "conectar: sem ?interno não marca tráfego interno");

  const c2 = clienteFalso();
  R.criarRastreador(relogioFalso()).conectar(c2, { hostname: "www.plangrad.com.br", search: "?interno=1" });
  ok(c2.super.interno === true, "conectar: ?interno=1 grava interno=true");
  R.criarRastreador(relogioFalso()).conectar(c2, { hostname: "www.plangrad.com.br", search: "?interno=0" });
  ok(!("interno" in c2.super), "conectar: ?interno=0 apaga a marca");
}

// --- registrarQuandoParar: só o último sai ---
{
  const c = clienteFalso();
  const rel = relogioFalso();
  const r = R.criarRastreador(rel);
  r.conectar(c, { hostname: "www.plangrad.com.br" });
  r.registrarQuandoParar("historico_marcado", { quantidade: 1 });
  r.registrarQuandoParar("historico_marcado", { quantidade: 2 });
  r.registrarQuandoParar("historico_marcado", { quantidade: 3 });
  ok(c.enviados.length === 0, "parou de mexer: nada sai enquanto a pessoa clica");
  ok(rel.quantos() === 1 && rel.ultimoMs() === R.ESPERA_MS, `parou de mexer: um único timer de ${R.ESPERA_MS} ms`);
  rel.passar();
  ok(c.enviados.length === 1 && c.enviados[0].props.quantidade === 3, "parou de mexer: sai uma vez, com o último valor");
  ok(r.agendados().length === 0, "parou de mexer: nada fica agendado depois de enviar");
}

// --- eventos diferentes não se cancelam ---
{
  const c = clienteFalso();
  const rel = relogioFalso();
  const r = R.criarRastreador(rel);
  r.conectar(c, {});
  r.registrarQuandoParar("historico_marcado", { quantidade: 5 });
  r.registrarQuandoParar("plano_confirmado", { quantidade: 2 });
  rel.passar();
  ok(c.enviados.map((e) => e.evento).sort().join() === "historico_marcado,plano_confirmado", "agendados: um por evento");
}

// --- descartar ---
{
  const c = clienteFalso();
  const rel = relogioFalso();
  const r = R.criarRastreador(rel);
  r.conectar(c, {});
  r.registrarQuandoParar("plano_confirmado", { quantidade: 1 });
  r.descartar("plano_confirmado");
  rel.passar();
  ok(c.enviados.length === 0 && rel.quantos() === 0, "descartar: a pessoa desmarcou tudo, nada sai");
  r.descartar("nao_existe");
  ok(true, "descartar: evento não agendado não dá erro");
}

// --- descarregar: troca de curso / aba do navegador escondida ---
{
  const c = clienteFalso();
  const rel = relogioFalso();
  const r = R.criarRastreador(rel);
  r.conectar(c, {});
  r.definirCurso("prod_plena");
  r.registrarQuandoParar("historico_marcado", { quantidade: 4 });
  r.descarregar();
  ok(c.enviados.length === 1 && c.enviados[0].super.curso === "prod_plena", "descarregar: sai na hora, ainda com o curso anterior");
  ok(rel.quantos() === 0, "descarregar: cancela o timer (não sai de novo)");
  rel.passar();
  ok(c.enviados.length === 1, "descarregar: o evento não se repete");
}

// --- debug no console ---
{
  const linhas = [];
  const ctxLog = { ...ctx, console: { info: (...a) => linhas.push(a) } };
  vm.createContext(ctxLog);
  vm.runInContext(codigo + "\n;__r = criarRastreador();", ctxLog);
  ctxLog.__r.ativarDebug(true);
  ctxLog.__r.registrar("pdf_baixado", { materias: 3 });
  ok(linhas.length === 1 && linhas[0][1] === "pdf_baixado", "debug: escreve o evento no console, mesmo sem PostHog");
  ctxLog.__r.ativarDebug(false);
  ctxLog.__r.registrar("pdf_baixado", {});
  ok(linhas.length === 1, "debug: desligado não escreve");
}

console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
process.exit(falhas === 0 ? 0 : 1);
