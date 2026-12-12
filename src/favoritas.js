// Combinações favoritas da Grade (12/12/2026, ideia do Gabriel no lugar de
// "salvar versões"): o aluno marca com estrela as combinações de que gosta e
// pode ver só elas. Lógica pura, sem import.
//
// Uma combinação é identificada pelo horário de cada matéria (o grupo de turmas
// com o mesmo horário), e não pela posição no "‹ 3 / 12 ›": a ordem muda quando
// o MatrUFSC atualiza as vagas ou o aluno muda as preferências de horário.
// Compromissos e matérias sugeridas ficam fora da assinatura.

export const MAX_FAVORITAS = 30;

const horarioTexto = (grupo) =>
  ((grupo && grupo.horarios) || [])
    .map((h) => `${h.dia}:${(h.slots || []).join(",")}`)
    .sort()
    .join(";");

// "EMC5361@2:0820,0910;4:0820,0910|EMC5407@…" (ordem dos códigos fixa)
export function assinatura(comb, ignorar = () => false) {
  if (!Array.isArray(comb)) return "";
  return comb
    .filter((x) => x && x.codigo && !ignorar(x.codigo))
    .map((x) => `${x.codigo}@${horarioTexto(x.grupo)}`)
    .sort()
    .join("|");
}

export function lerFavoritas(lista) {
  return Array.isArray(lista) ? lista.filter((s) => typeof s === "string" && s) : [];
}

export function ehFavorita(favoritas, assin) {
  return !!assin && lerFavoritas(favoritas).includes(assin);
}

// Marca ou desmarca; as mais antigas saem quando passa do limite
export function alternarFavorita(favoritas, assin) {
  const lista = lerFavoritas(favoritas);
  if (!assin) return lista;
  if (lista.includes(assin)) return lista.filter((s) => s !== assin);
  return [...lista, assin].slice(-MAX_FAVORITAS);
}

// As combinações da lista que estão entre as favoritas, na mesma ordem
export function soAsFavoritas(combinacoes, favoritas, assinaturaDe) {
  const conj = new Set(lerFavoritas(favoritas));
  if (conj.size === 0) return [];
  return combinacoes.filter((c) => conj.has(assinaturaDe(c)));
}

// Posição de uma combinação (pela assinatura) numa lista; -1 se não está
export function posicaoDe(combinacoes, assin, assinaturaDe) {
  if (!assin) return -1;
  return combinacoes.findIndex((c) => assinaturaDe(c) === assin);
}
