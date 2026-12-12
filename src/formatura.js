// --- ARQUIVO: src/formatura.js ---
// Quantos semestres faltam para o aluno se formar, contando o plano deste
// semestre como feito. Serve para decidir quem fica para depois num conflito da
// Grade (regra do Gabriel, 12/12/2026: preferir a saída que faz o aluno se
// formar primeiro; medida = opção 3).
//
// Semestres = o maior entre
//   (a) os créditos que faltam ÷ o ritmo normal do curso (Esp), para cima, e
//   (b) a maior cadeia de pré-requisitos das obrigatórias que faltam
//       (cada elo da cadeia é um semestre).
// Créditos que faltam = obrigatórias que faltam + horas de optativas que faltam
// ÷ 18. Contas por vaga (equivalencias.js → contagem).
//
// A tela só usa a DIFERENÇA entre as saídas ("Tirando a X, sua formatura não
// atrasa. Tirar a Y atrasaria 1 semestre."; opção B do Gabriel), nunca o número
// solto: ele é uma estimativa e não bate com a faixa "Falta", que conta também
// o semestre de agora.
//
// Fica de fora, de propósito (anotado para depois): matéria oferecida só em um
// semestre do ano e o pré-requisito de horas (estágio, TCC).
//
// Lógica pura, sem React e sem import.

const HORAS_POR_CREDITO = 18;

// contagem: analise.contagem (cada vaga uma vez; o estágio de caminhos é um item
//   com `ids`); ok: Set do que está cumprido (cumpridas.ok); codigoOk(código):
//   pré-requisito cumprido (nos dois sentidos da equivalência); plano: códigos
//   que contam como feitos ao fim deste semestre; espCred: ritmo normal;
//   optFaltaHoras: horas de optativas que faltam, já contando o plano.
// Devolve { semestres, creditos, cadeia }.
export function semestresAteFormar({ contagem = [], ok = new Set(), codigoOk = () => false, plano = [], espCred = 18, optFaltaHoras = 0 }) {
  const noPlano = plano instanceof Set ? plano : new Set(plano || []);
  const porId = {};
  contagem.forEach((m) => {
    porId[m.id] = m;
  });
  const feita = (m) => ok.has(m.id) || noPlano.has(m.id) || (Array.isArray(m.ids) && m.ids.some((id) => noPlano.has(id)));
  const pendentes = contagem.filter((m) => m.tipo === "obrigatoria" && m.fase > 0 && !feita(m));

  const credObrig = pendentes.reduce((s, m) => s + (m.cred || 0), 0);
  const creditos = credObrig + Math.ceil(Math.max(0, optFaltaHoras) / HORAS_POR_CREDITO);

  // Profundidade de cada matéria que falta: 1 + a do pré-requisito mais longo do
  // grupo mais curto (req em DNF: basta um grupo, mas o grupo inteiro).
  const memo = {};
  const visitando = new Set();
  const prof = (codigo) => {
    if (codigoOk(codigo) || noPlano.has(codigo)) return 0;
    const m = porId[codigo];
    if (!m) return 1; // matéria de fora do currículo que ainda falta
    if (feita(m)) return 0;
    if (codigo in memo) return memo[codigo];
    if (visitando.has(codigo)) return 0; // ciclo no PDF: não trava
    visitando.add(codigo);
    const grupos = (m.req || []).filter((g) => g.length > 0);
    const antes = grupos.length === 0 ? 0 : Math.min(...grupos.map((g) => Math.max(...g.map(prof))));
    visitando.delete(codigo);
    memo[codigo] = 1 + antes;
    return memo[codigo];
  };
  const cadeia = pendentes.reduce((mx, m) => Math.max(mx, prof(m.id)), 0);

  const ritmo = espCred > 0 ? espCred : 18;
  const semestres = Math.max(Math.ceil(creditos / ritmo), cadeia);
  return { semestres, creditos, cadeia };
}

// "1 semestre" / "2 semestres"
export const textoSemestres = (n) => `${n} ${n === 1 ? "semestre" : "semestres"}`;
