// GradeSemana.js — a grade da semana da aba Grade (saiu do Grade.js em
// 06/12/2026, já em CSS Modules).
//
// celulas: { "dia-slot": { codigo, sala, conflito?, preview? } }
// - conflito: duas matérias no mesmo horário ("EMC5361 × EMC5407"), em
//   laranja (o vermelho ficava parecido com o rosa das sugestões; decisão do
//   Gabriel, 06/12)
// - preview: a turma sob o mouse (ou tocada) aparece tracejada
// - sugerida: matéria do "Sugerir matérias" esperando "Manter", tracejada (06/12/2026)
// - compromisso: o compromisso fixo do aluno, cinza listrado com o nome
// - apagada: no modo conflitos (11/12/2026), o que não é do conflito na tela
// Conflito (11/12/2026): as duas matérias do mesmo tamanho, uma em cima da
// outra, separadas por um traço. Antes a segunda vinha com "× " na frente, em
// letra miúda, e parecia legenda da primeira (teste do Gabriel).
// evitar (12/12/2026): { "dia-slot": nome } dos horários que o aluno prefere
// evitar (preferências de horário). Vazio: contorno tracejado cinza com o
// nome; com aula: a aula ganha um contorno tracejado por dentro.
import s from "./GradeSemana.module.css";

const SLOTS = [
  "0730", "0820", "0910", "1010", "1100",
  "1330", "1420", "1510", "1620", "1710",
  "1830", "1920", "2020", "2110",
];
const DIAS = [2, 3, 4, 5, 6, 7];
const DIA_NOME = { 2: "Segunda", 3: "Terça", 4: "Quarta", 5: "Quinta", 6: "Sexta", 7: "Sábado" };
const fmtHora = (h) => `${h.slice(0, 2)}:${h.slice(2)}`;
// Celular (12/12/2026): a semana inteira na largura da tela, sem rolar de lado.
// Cabe só o número ("5202"); a cor diz qual é, e o código inteiro fica no title.
const curto = (codigo, compacta) => (compacta && /^[A-Z]{3}\d{4}$/.test(codigo) ? codigo.slice(3) : codigo);

export default function GradeSemana({ celulas, corDe, selecionada, isMobile, evitar = {} }) {
  const cod = (c) => curto(c, isMobile);
  return (
    <div className={isMobile ? s.inteira : s.rolagem}>
      <table className={isMobile ? `${s.tabela} ${s.compacta}` : s.tabela} data-grade-semana>
        <thead>
          <tr>
            {/* Coluna de horas fixa (sticky) para não sumir na rolagem lateral */}
            <th className={s.canto} />
            {DIAS.map((d) => (
              <th key={d} className={s.dia}>
                {isMobile ? DIA_NOME[d].slice(0, 3) : DIA_NOME[d]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SLOTS.map((sl) => (
            <tr key={sl}>
              <td className={s.hora} data-hora>
                {fmtHora(sl)}
              </td>
              {DIAS.map((d) => {
                const k = `${d}-${sl}`;
                const c = celulas[k];
                if (!c)
                  return evitar[k] ? (
                    <td key={d} className={`${s.celula} ${s.evitar}`} title={`${evitar[k]} (horário que você prefere evitar)`} data-evitar={evitar[k]}>
                      {evitar[k]}
                    </td>
                  ) : (
                    <td key={d} className={s.celula} />
                  );
                const cor = corDe[c.codigo] || { bg: "#f3f4f6", fg: "#374151" };
                const titulo = `${c.codigo}${c.conflito ? ` × ${c.conflito}` : ""}${c.sala ? " — " + c.sala : ""}`;
                const apagada = c.apagada ? s.apagada : "";
                if (c.conflito)
                  return (
                    <td
                      key={d}
                      className={`${s.celula} ${s.conflito} ${apagada}`}
                      title={`${c.codigo} e ${c.conflito} no mesmo horário`}
                      data-conflito={`${c.codigo}×${c.conflito}`}
                      data-apagada={c.apagada || undefined}
                    >
                      <span className={s.choque}>{cod(c.codigo)}</span>
                      <span className={s.choque}>{cod(c.conflito)}</span>
                    </td>
                  );
                if (c.compromisso)
                  return (
                    <td key={d} className={`${s.celula} ${s.compromisso} ${apagada}`} title={`${c.codigo} (seu compromisso)`} data-compromisso={c.codigo}>
                      {c.codigo}
                    </td>
                  );
                const classe = [s.celula, s.ocupada, (c.preview || c.sugerida) && s.preview, !c.preview && !c.sugerida && selecionada === c.codigo && s.focada, evitar[k] && s.evitarSobre, apagada]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <td key={d} className={classe} style={{ "--cor-bg": cor.bg, "--cor-fg": cor.fg }} title={c.sugerida ? `${titulo} (sugerida)` : titulo} data-celula={c.codigo} data-preview={c.preview || undefined} data-sugerida={c.sugerida || undefined} data-apagada={c.apagada || undefined} data-sobre-evitar={evitar[k] || undefined}>
                    {cod(c.codigo)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
