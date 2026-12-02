// Linha mostrada quando uma busca não acha nada, para o campo não ficar em
// silêncio (a pessoa não sabe se a busca travou ou se a matéria não existe).
import styles from "./SemResultado.module.css";

export default function SemResultado({ children }) {
  return (
    <p className={styles.semResultado} role="status">
      {children}
    </p>
  );
}
