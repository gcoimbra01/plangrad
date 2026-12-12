// Lista que abre embaixo da busca da Grade. Cada linha mostra código, nome,
// créditos e turmas, e marca o que é do currículo do aluno (ou vale por uma
// matéria dele), porque há muitas matérias de mesmo nome em cursos diferentes.
import styles from "./ResultadosBusca.module.css";
import SemResultado from "./SemResultado";

function Marca({ relacao }) {
  if (!relacao) return null;
  if (relacao.tipo === "curriculo") {
    return (
      <span className={styles.marca}>
        ✓ {relacao.fase === 0 ? "Optativa do seu currículo" : `Do seu currículo · ${relacao.fase}ª fase`}
      </span>
    );
  }
  const inicio = relacao.junto.length > 0 ? `Junto com ${relacao.junto.join(" e ")}, vale` : "Vale";
  return (
    <span className={styles.marca}>
      ↔ {inicio} pela {relacao.vale.id} · {relacao.vale.nome}
    </span>
  );
}

export default function ResultadosBusca({ busca, resultados, jaNaGrade, onEscolher, estatica = false }) {
  // estatica: dentro da folha "+ Matéria" do celular (12/12/2026), sem flutuar
  return (
    <div className={`${styles.lista} ${estatica ? styles.estatica : ""}`}>
      {resultados.length === 0 && (
        <SemResultado>
          {jaNaGrade.length > 0
            ? `Já está na sua grade: ${jaNaGrade.slice(0, 3).join(", ")}${jaNaGrade.length > 3 ? "…" : ""}.`
            : `Nenhuma matéria encontrada para “${busca.trim()}” neste semestre.`}
        </SemResultado>
      )}
      {resultados.map((r) => (
        <button type="button" key={r.codigo} className={styles.item} onClick={() => onEscolher(r.codigo)}>
          <span className={styles.titulo}>
            <strong>{r.codigo}</strong> — {r.nome}
          </span>
          <span className={styles.rodape}>
            <span className={styles.detalhes}>
              {r.cred > 0 ? `${r.cred} cr · ` : ""}
              {r.nTurmas === 0
                ? "sem turmas neste semestre"
                : `${r.nTurmas} ${r.nTurmas === 1 ? "turma" : "turmas"}`}
            </span>
            <Marca relacao={r.relacao} />
          </span>
        </button>
      ))}
    </div>
  );
}
