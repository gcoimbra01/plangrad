// Botão "Marcar a fase inteira" da aba Histórico (pedido do Gabriel, 02/12):
// quem não usa a importação pelo PDF marca uma fase com um toque em vez de
// um por matéria. Com a fase toda marcada, vira "Desmarcar a fase".
import s from "./MarcarFase.module.css";

export default function MarcarFase({ fase, ids, feitas, onMarcar }) {
  const todas = ids.length > 0 && ids.every((id) => feitas.includes(id));
  return (
    <button
      type="button"
      className={todas ? `${s.botao} ${s.desmarcar}` : s.botao}
      onClick={() => onMarcar(fase, ids, !todas)}
    >
      {todas ? "Desmarcar a fase" : "✓ Marcar a fase inteira"}
    </button>
  );
}
