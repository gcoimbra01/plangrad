// AvisoMaximo.js — aviso de créditos acima do máximo do currículo (11/12/2026).
// O Gabriel montou uma grade de 32 créditos num curso de máximo 31 e nenhuma
// aba avisou (só o "Sugerir matérias" falava do máximo). Aparece no Planejar,
// embaixo de "Selecionado", e na Grade, ao lado de "Créditos". O máximo é o de
// cada currículo (limites.aulasMax, lido da capa do PDF).
import s from "./AvisoMaximo.module.css";

export function AvisoMaximo({ cred, max }) {
  if (!(max > 0) || !(cred > max)) return null;
  return (
    <span className={s.aviso} role="status" data-acima-maximo={`${cred}/${max}`}>
      Acima do máximo do seu curso ({max} por semestre)
    </span>
  );
}
