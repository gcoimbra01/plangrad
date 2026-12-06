// Por que uma matéria está trancada no Planejar, lógica pura (sem React):
// horas de curso que faltam (pré-requisito de horas, "Pré CH" do PDF) e/ou
// matérias que faltam fazer antes. Alimenta o selo do cartão, a folha do
// celular e a janelinha do PC (src/ExplicaTrancada.js).

export const HORAS_POR_CREDITO = 18;

// Horas de curso do aluno: créditos cumpridos do currículo (cada vaga uma vez)
// + as horas de optativas de outros cursos que contam (até o limite da regra).
export function horasDeCurso(creditosCumpridos, horasLivresQueContam = 0) {
  return (creditosCumpridos || 0) * HORAS_POR_CREDITO + (horasLivresQueContam || 0);
}

// Quantas horas faltam para a matéria (0 = o pré-requisito de horas está ok)
export function faltaDeHoras(materia, horasFeitas) {
  const pede = (materia && materia.reqHoras) || 0;
  return pede > horasFeitas ? pede - horasFeitas : 0;
}

export function textoSelo(falta) {
  return `Faltam ${falta}h de curso`;
}

// materia: { id, nome, fase, req, reqHoras }
// codigoOk(codigo): cumprido direto ou por equivalência (equivalencias.js)
// porId: código → matéria (para o nome e a fase do que falta)
// plano: códigos no plano do semestre; horasPlano: horas que o plano soma
export function porQueTrancada({ materia, horasFeitas, horasPlano = 0, codigoOk, porId = {}, plano = [] }) {
  const pede = materia.reqHoras || 0;
  const horas =
    pede > horasFeitas
      ? {
          pede,
          tem: horasFeitas,
          falta: pede - horasFeitas,
          horasPlano,
          // O plano do semestre soma horas: depois dele, a matéria libera?
          liberaComPlano: horasPlano > 0 && horasFeitas + horasPlano >= pede,
        }
      : null;

  // Pré-requisitos em DNF: basta um grupo inteiro cumprido. Se nenhum está,
  // mostra o grupo com menos matérias faltando (empate: o primeiro do PDF).
  const req = materia.req || [];
  let faltam = [];
  let outrosCaminhos = 0;
  if (req.length > 0 && !req.some((g) => g.every(codigoOk))) {
    let melhor = null;
    for (const g of req) {
      const f = g.filter((c) => !codigoOk(c));
      if (!melhor || f.length < melhor.length) melhor = f;
    }
    const noPlano = new Set(plano);
    faltam = melhor.map((id) => {
      const d = porId[id];
      return { id, nome: d ? d.nome : null, fase: d ? d.fase : null, noPlano: noPlano.has(id) };
    });
    outrosCaminhos = req.length - 1;
  }

  const motivo = horas && faltam.length > 0 ? "ambos" : horas ? "horas" : faltam.length > 0 ? "materias" : null;
  return { horas, faltam, outrosCaminhos, motivo };
}

// Linha do rodapé do PC (passando o mouse): "EPS5211 pede 2000h de curso.
// Você tem 1854h: faltam 146h."
export function textoRodapeHoras(materia, horasFeitas) {
  const falta = faltaDeHoras(materia, horasFeitas);
  if (!falta) return "";
  return `${materia.id} pede ${materia.reqHoras}h de curso. Você tem ${horasFeitas}h: faltam ${falta}h.`;
}
