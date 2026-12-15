// Teste das preferências de horário da Grade (12/12/2026, rascunho
// https://claude.ai/artifact/FEmJQ6mLEL8oPEaxs5E5Ln, seções 4C e 6):
// - a lógica de src/preferencias.js (guardar, avaliar, ordenar, textos);
// - a tela, em jsdom contra preview/bundle.js, no celular e no PC, com um aluno
//   e turmas INVENTADOS de Engenharia Mecânica 2025.1.
// Uso: node scripts/teste_preferencias.js (jsdom no NODE_PATH)
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { JSDOM } = require("jsdom");

const raiz = path.join(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pref-"));
const saida = path.join(tmp, "p.cjs");
execFileSync("npx", ["esbuild", path.join(raiz, "src", "preferencias.js"), "--bundle", "--format=cjs", "--platform=node", "--log-level=error", `--outfile=${saida}`], { cwd: raiz });
const P = require(saida);

let falhas = 0;
let total = 0;
const ok = (cond, msg) => {
  total++;
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

// --- Lógica -----------------------------------------------------------------------
console.log("\n# Lógica");
const memoria = () => {
  const d = {};
  return { getItem: (k) => (k in d ? d[k] : null), setItem: (k, v) => (d[k] = String(v)), d };
};
{
  const st = memoria();
  const vazio = P.lerPreferencias(st);
  ok(!vazio.cedo && !vazio.noite && !vazio.diaLivre && !vazio.juntas && vazio.evitar.length === 0, "sem nada salvo: tudo desmarcado");
  st.setItem(P.CHAVE_PREFERENCIAS, "{quebrado");
  ok(P.quantasAtivas(P.lerPreferencias(st)) === 0, "JSON quebrado não derruba o site");
  P.salvarPreferencias(st, { ...vazio, noite: true, evitar: [{ id: "c1", nome: "Academia", dias: [6], inicio: "1010", fim: "1150" }] });
  const lido = P.lerPreferencias(st);
  ok(lido.noite && lido.evitar.length === 1 && P.quantasAtivas(lido) === 2, "salva e lê de volta (2 ativas)");
  ok(P.CHAVE_PREFERENCIAS === "plangrad_pref_horario", "chave única, sem curso nem semestre (vale para sempre)");
  ok(P.lerPreferencias(null).evitar.length === 0, "sem localStorage: vazio");
}
// Combinações inventadas: { codigo, grupo: { horarios: [{ dia, slots }] } }
const g = (...hs) => ({ horarios: hs.map(([dia, slots]) => ({ dia, slots })) });
const COMB = {
  cedo: [{ codigo: "AAA0001", grupo: g([3, ["0730", "0820"]]) }, { codigo: "BBB0001", grupo: g([6, ["1010", "1100"]]) }],
  noite: [{ codigo: "AAA0001", grupo: g([2, ["1830", "1920"]]) }, { codigo: "BBB0001", grupo: g([6, ["1010", "1100"]]) }],
  boa: [{ codigo: "AAA0001", grupo: g([2, ["1330", "1420"]]) }, { codigo: "BBB0001", grupo: g([6, ["1010", "1100"]]) }],
};
{
  const p = { ...P.PREFERENCIAS_VAZIAS, cedo: true, noite: true, evitar: [] };
  const r = P.ordenarCombinacoes([COMB.cedo, COMB.noite, COMB.boa], p);
  ok(r.ordenadas[0] === COMB.boa && r.respeitam === 1, "a que respeita as duas vem primeiro");
  ok(r.ordenadas[1] === COMB.cedo && r.ordenadas[2] === COMB.noite, "empate: a ordem de antes fica");
  ok(P.linhaDaCombinacao(r, 0).texto === "Apenas esta combinação respeita todas as suas preferências.", "D: só uma respeita");
  ok(P.linhaDaCombinacao(r, 1).texto === "Esta combinação não respeita sua preferência de evitar aula antes das 8:20.", "B: diz qual não respeita");
  ok(P.linhaDaCombinacao(r, 2).texto === "Esta combinação não respeita sua preferência de evitar aula à noite.", "B: noite");
  ok(P.resumoDaJanela(r, 3) === "1 de 3 combinações respeita as duas. Ela vem primeiro.", `quadro azul: ${P.resumoDaJanela(r, 3)}`);
  const r2 = P.ordenarCombinacoes([COMB.boa, COMB.boa], p);
  ok(P.linhaDaCombinacao(r2, 0).texto === "Esta combinação respeita todas as suas preferências." && P.linhaDaCombinacao(r2, 0).tom === "ok", "A: respeita todas");
  ok(P.resumoDaJanela(r2, 2) === "As 2 combinações respeitam as duas.", "todas respeitam");
  const semPref = P.ordenarCombinacoes([COMB.cedo, COMB.boa], P.PREFERENCIAS_VAZIAS);
  ok(semPref.ordenadas[0] === COMB.cedo && P.linhaDaCombinacao(semPref, 0) === null && P.resumoDaJanela(semPref, 2) === null, "F: sem preferência, nada muda e nada aparece");
}
{
  // Horário a evitar (E) e nenhuma respeitando tudo (C)
  const academia = { id: "c1", nome: "Academia", dias: [6], inicio: "1010", fim: "1150" };
  const p = { ...P.PREFERENCIAS_VAZIAS, cedo: true, evitar: [academia] };
  const r = P.ordenarCombinacoes([COMB.cedo, COMB.boa], p);
  ok(r.respeitam === 0 && r.ordenadas[0] === COMB.boa, "C: ninguém respeita tudo; vem primeiro a que chega mais perto");
  const l = P.linhaDaCombinacao(r, 0);
  ok(l.texto === "Nenhuma combinação respeita todas as suas preferências." && l.nota === "As primeiras são as que chegam mais perto. Esta combinação não respeita sua preferência “Academia”.", `C + E: ${l.nota}`);
  ok(P.linhaDaCombinacao(r, 1).nota.endsWith("não respeita suas preferências de evitar aula antes das 8:20 e “Academia”."), "duas que falham, com a personalizada");
  ok(P.resumoDaJanela(r, 2) === "Nenhuma das 2 combinações respeita todas. Vêm primeiro as que chegam mais perto.", "quadro azul sem nenhuma");
  ok(JSON.stringify(P.celulasEvitar([academia])) === JSON.stringify({ "6-1010": "Academia", "6-1100": "Academia" }), "células do tracejado");
  ok(P.nomesDosEvitar([{ id: "c1" }, { id: "c2", nome: " " }]).c2 === "Horário a evitar 2", "sem nome: \"Horário a evitar\", repetido ganha número");
  ok(P.textoEvitar(academia) === "sex, 10:10–11:50", "texto do horário");
}
{
  // Dia livre, aulas juntas e compromisso (que não é aula)
  const p = { ...P.PREFERENCIAS_VAZIAS, diaLivre: true };
  const todos = [2, 3, 4, 5, 6].map((d, i) => ({ codigo: `D${i}`, grupo: g([d, ["0820"]]) }));
  const comFolga = todos.slice(0, 4);
  const r = P.ordenarCombinacoes([todos, comFolga], p);
  ok(r.ordenadas[0] === comFolga && r.respeitam === 1, "dia livre: a que deixa a sexta livre vem primeiro");
  const comComp = [...comFolga, { codigo: "Estágio", grupo: g([6, ["1330", "1420"]]) }];
  ok(P.ordenarCombinacoes([comComp], p, (c) => c === "Estágio").respeitam === 1, "compromisso não conta como aula (a sexta segue livre)");
  const pj = { ...P.PREFERENCIAS_VAZIAS, juntas: true };
  const separadas = [{ codigo: "J1", grupo: g([2, ["0730"]]) }, { codigo: "J2", grupo: g([2, ["1100"]]) }];
  const juntas = [{ codigo: "J1", grupo: g([2, ["0730"]]) }, { codigo: "J2", grupo: g([2, ["0820"]]) }];
  const rj = P.ordenarCombinacoes([separadas, juntas], pj);
  ok(rj.ordenadas[0] === juntas && rj.respeitam === 1, "aulas mais juntas: a de menos vago vem primeiro (respeita = o mínimo possível)");
  const almoco = [{ codigo: "J1", grupo: g([2, ["1100"]]) }, { codigo: "J2", grupo: g([2, ["1330"]]) }];
  ok(P.ordenarCombinacoes([almoco], pj).avaliacoes[0].penal === 0, "o almoço não conta como horário vago");
}

// --- Tela (jsdom) --------------------------------------------------------------------
const bundle = fs.readFileSync(path.join(raiz, "preview", "bundle.js"), "utf8");
const CURSO = "mec_novo";
const turma = (id, horarios) => [id, 72, 40, 0, 0, 40, 0, horarios, ["Profa. Inventada"]];
// EMC5361: A cedo (ter e qui 07:30) ou B (seg e qua 13:30); EMC5202: de manhã
// (seg e qua 08:20) ou à noite (ter e qui 18:30); EEL5113: sex 10:10 (sempre)
const MATRUFSC = {
  campus: "FLO", cursos: [], data_extracao: "05/12/26 - 15:26",
  disciplinas: [
    ["EMC5361", "Dinâmica de Corpos Rígidos", [turma("A", ["3.0730-2 / S1", "5.0730-2 / S1"]), turma("B", ["2.1330-2 / S1", "4.1330-2 / S1"])]],
    ["EMC5202", "Usinagem dos Materiais", [turma("05215", ["2.0820-2 / S2", "4.0820-2 / S2"]), turma("05216", ["3.1830-2 / S2", "5.1830-2 / S2"])]],
    ["EEL5113", "Eletrotécnica Geral", [turma("05215", ["6.1010-2 / S3"])]],
  ],
};
function makeDom(mobile, extra = {}) {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: "https://localhost/", runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.scrollTo = () => {};
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.matchMedia = (q) => ({ matches: q.includes("max-width") ? mobile : q.includes("coarse") ? mobile : false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  w.fetch = (url) => Promise.resolve({ ok: true, json: () => Promise.resolve(String(url).includes("index.json") ? { semesters: ["20271"] } : MATRUFSC) });
  w.localStorage.setItem("plangrad_curso", JSON.stringify({ key: CURSO, situacao: "ok", faixa: null }));
  w.localStorage.setItem(`ufsc_${CURSO}_done`, JSON.stringify(["EMC5807"]));
  w.localStorage.setItem(`ufsc_${CURSO}_plan`, JSON.stringify(["EMC5361", "EMC5202", "EEL5113"]));
  Object.entries(extra).forEach(([k, v]) => w.localStorage.setItem(k, v));
  w.eval(bundle);
  return dom;
}
const clique = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
const botao = (r, txt) => r && [...r.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith(txt));
const digitar = (w, el, v) => {
  Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, "value").set.call(el, v);
  el.dispatchEvent(new w.Event("input", { bubbles: true }));
};
const escolher = (w, sel, v) => {
  Object.getOwnPropertyDescriptor(w.HTMLSelectElement.prototype, "value").set.call(sel, v);
  sel.dispatchEvent(new w.Event("change", { bubbles: true }));
};
// Horário livre (15/12/2026): o seletor de rolagem, pelo teclado (↑ ↓) e ✓
const tecla = (w, el, key) => el.dispatchEvent(new w.KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
const escolherHora = async (w, f, campo, hhmm) => {
  clique(w, f.querySelector(`[data-campo-hora="${campo}"]`));
  await espera(30);
  const [ch, cm] = f.querySelectorAll("[data-coluna-hora]");
  const passos = (el, alvo, n, div) => (((alvo - Number(el.getAttribute("aria-valuenow")) / div) % n) + n) % n;
  const ph = passos(ch, Number(hhmm.slice(0, 2)), 24, 1);
  for (let i = 0; i < ph; i++) tecla(w, ch, "ArrowDown");
  const pm = passos(cm, Number(hhmm.slice(2)) / 5, 12, 5);
  for (let i = 0; i < pm; i++) tecla(w, cm, "ArrowDown");
  await espera(30);
  clique(w, f.querySelector("[data-confirmar-hora]"));
  await espera(30);
};
const linha = (doc) => doc.querySelector("[data-linha-preferencias]");
const janela = (doc) => doc.querySelector("[data-janela-preferencias]");

(async () => {
  for (const mobile of [true, false]) {
    const lado = mobile ? "celular" : "PC";
    console.log(`\n# Tela (${lado})`);
    const w = makeDom(mobile).window;
    const doc = w.document;
    await espera(60);
    clique(w, botao(doc, "3. Grade"));
    await espera(150);

    const bt = doc.querySelector("[data-botao-preferencias], [data-botao-horarios]");
    // Celular (12/12/2026): "Horários", embaixo da lista, ao lado de "+ Matéria" e "+ Compromisso"
    if (mobile) ok(bt && bt.textContent.trim() === "Horários" && bt.closest("[data-acoes-grade]") && !doc.querySelector("[data-botao-preferencias]"), `${lado}: botão "Horários" embaixo da lista`);
    else ok(bt && bt.textContent.trim() === "Preferências de horário", `${lado}: botão "Preferências de horário" ao lado de "+ Compromisso"`);
    ok(doc.body.textContent.includes("/ 4 combinações"), `${lado}: 4 combinações`);
    ok(!linha(doc), `${lado}: sem preferência, nenhuma linha embaixo das combinações (F)`);

    clique(w, bt);
    await espera(40);
    let j = janela(doc);
    ok(j && j.querySelectorAll("input[type=checkbox]").length === 4 && j.textContent.includes("Valem para todos os semestres."), `${lado}: abre a janela com as quatro opções`);
    ok(doc.activeElement === j.querySelector("[data-pref=cedo]"), `${lado}: o foco vai para a primeira opção`);
    ok(!j.querySelector("[data-resumo-preferencias]"), `${lado}: sem nada marcado, sem o quadro azul`);
    clique(w, j.querySelector("[data-pref=cedo]"));
    await espera(20);
    clique(w, j.querySelector("[data-pref=noite]"));
    await espera(40);
    j = janela(doc);
    const resumo = j.querySelector("[data-resumo-preferencias]");
    ok(resumo && resumo.textContent === "1 de 4 combinações respeita as duas. Ela vem primeiro.", `${lado}: quadro azul (${resumo && resumo.textContent})`);
    const salvo = JSON.parse(w.localStorage.getItem("plangrad_pref_horario") || "{}");
    ok(salvo.cedo && salvo.noite && !salvo.diaLivre, `${lado}: salvo na chave das preferências (para sempre)`);
    ok(!Object.keys(JSON.parse(w.localStorage.getItem(`ufsc_${CURSO}_grade_20271_FLO`) || "{}")).some((k) => /cedo|noite|evitar/.test(k)), `${lado}: fora das preferências do semestre`);
    clique(w, botao(j, "Pronto"));
    await espera(40);
    ok(!janela(doc), `${lado}: "Pronto" fecha`);
    ok(doc.querySelector("[data-botao-preferencias], [data-botao-horarios]").textContent.includes("· 2"), `${lado}: botão "Preferências de horário · 2"`);
    let l = linha(doc);
    ok(l && l.getAttribute("data-linha-preferencias") === "ok" && l.textContent === "✓ Apenas esta combinação respeita todas as suas preferências.", `${lado}: D na 1ª (${l && l.textContent})`);
    ok(!doc.querySelector("td[data-celula]") || ![...doc.querySelectorAll("tr")].some((tr) => tr.textContent.startsWith("07:30") && tr.querySelector("td[data-celula]")),
      `${lado}: a 1ª combinação não tem aula às 07:30`);
    clique(w, [...doc.querySelectorAll("button")].find((b) => b.textContent.trim() === "›"));
    await espera(40);
    l = linha(doc);
    ok(l && l.getAttribute("data-linha-preferencias") === "aviso" && /^Esta combinação não respeita sua preferência de (evitar aula antes das 8:20|evitar aula à noite)\.$/.test(l.textContent), `${lado}: B na 2ª (${l && l.textContent})`);

    // --- Horário que prefiro evitar -------------------------------------------
    clique(w, doc.querySelector("[data-botao-preferencias], [data-botao-horarios]"));
    await espera(30);
    clique(w, janela(doc).querySelector("[data-novo-evitar]"));
    await espera(40);
    const f = doc.querySelector("[data-form-evitar]");
    ok(f && f.textContent.includes("Horário que prefiro evitar") && f.textContent.includes("Não tira nenhuma turma"), `${lado}: formulário "Horário que prefiro evitar"`);
    ok(!janela(doc), `${lado}: a janela das preferências dá lugar ao formulário`);
    digitar(w, f.querySelector("input[type=text]"), "Academia");
    clique(w, botao(f, "Sex"));
    await espera(10);
    await escolherHora(w, f, "inicio", "1010");
    await escolherHora(w, f, "fim", "1150");
    ok(f.querySelector('[data-campo-hora="inicio"]').textContent.includes("10:10") && f.querySelector('[data-campo-hora="fim"]').textContent.includes("11:50"),
      `${lado}: o seletor de rolagem escolhe 10:10 e 11:50`);
    ok(f.querySelector("[data-aulas-pegas]") && f.querySelector("[data-aulas-pegas]").textContent === "Pega 2 aulas da UFSC (das 10:10 às 11:50).",
      `${lado}: "Pega 2 aulas da UFSC (das 10:10 às 11:50)."`);
    clique(w, botao(f, "Adicionar"));
    await espera(60);
    j = janela(doc);
    ok(!doc.querySelector("[data-form-evitar]") && j, `${lado}: "Adicionar" volta para a janela`);
    const et = j && j.querySelector("[data-evitar]");
    ok(et && et.textContent.includes("Academia") && et.textContent.includes("sex, 10:10–11:50"), `${lado}: etiqueta "Academia · sex, 10:10–11:50"`);
    const r2 = j.querySelector("[data-resumo-preferencias]");
    ok(r2 && r2.textContent === "Nenhuma das 4 combinações respeita todas. Vêm primeiro as que chegam mais perto.", `${lado}: quadro azul sem nenhuma (${r2 && r2.textContent})`);
    // Esc fecha
    doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await espera(40);
    ok(!janela(doc), `${lado}: Esc fecha`);
    ok(doc.querySelector("[data-botao-preferencias], [data-botao-horarios]").textContent.includes("· 3"), `${lado}: botão com 3`);
    l = linha(doc);
    ok(l && l.textContent.startsWith("Nenhuma combinação respeita todas as suas preferências.") && l.textContent.includes("As primeiras são as que chegam mais perto. Esta combinação não respeita sua preferência “Academia”."),
      `${lado}: C + E (${l && l.textContent})`);
    ok(doc.querySelector('td[data-sobre-evitar="Academia"]'), `${lado}: a EEL5113 de sexta ganha o contorno tracejado`);
    ok(doc.body.textContent.includes("Contorno tracejado = horário que você prefere evitar."), `${lado}: legenda do tracejado`);

    // Editar e remover
    clique(w, doc.querySelector("[data-botao-preferencias], [data-botao-horarios]"));
    await espera(30);
    clique(w, janela(doc).querySelector("[data-evitar]"));
    await espera(40);
    const f2 = doc.querySelector("[data-form-evitar]");
    ok(f2 && f2.querySelector("h2").textContent === "Academia" && botao(f2, "Remover"), `${lado}: tocar na etiqueta edita`);
    clique(w, botao(f2, "Remover"));
    await espera(60);
    ok(janela(doc) && !janela(doc).querySelector("[data-evitar]"), `${lado}: removido`);
    clique(w, botao(janela(doc), "Pronto"));
    await espera(40);
    ok(!doc.querySelector('[data-evitar="Academia"]') && !doc.querySelector("td[data-sobre-evitar]"), `${lado}: o tracejado some da grade`);
  }

  // Vale para qualquer curso: outro curso já abre com as preferências
  console.log("\n# Outro curso");
  {
    const pref = JSON.stringify({ cedo: true, noite: false, diaLivre: true, juntas: false, evitar: [] });
    const w = makeDom(false, { [`plangrad_pref_horario`]: pref }).window;
    await espera(60);
    clique(w, botao(w.document, "3. Grade"));
    await espera(150);
    ok(w.document.querySelector("[data-botao-preferencias], [data-botao-horarios]").textContent.includes("· 2"), "as preferências salvas aparecem sem o aluno fazer nada");
  }

  console.log(`\n${total - falhas}/${total} asserções ok`);
  if (falhas > 0) process.exit(1);
})();
