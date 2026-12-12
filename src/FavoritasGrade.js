// Combinações favoritas na Grade (12/12/2026): a estrela embaixo do
// "‹ 3 / 12 combinações ›" e o "Ver só as favoritas". Lógica em src/favoritas.js.
import React from "react";
import s from "./FavoritasGrade.module.css";

export function BarraFavoritas({ favorita, onFavoritar, quantas, soFavoritas, onAlternar }) {
  return (
    <div className={s.barra} data-favoritas>
      <button
        type="button"
        className={favorita ? s.estrelaMarcada : s.estrela}
        aria-pressed={favorita}
        onClick={onFavoritar}
        title={favorita ? "Tirar esta combinação das favoritas" : "Guardar esta combinação nas favoritas"}
        data-favoritar
      >
        <span className={s.icone} aria-hidden="true">{favorita ? "★" : "☆"}</span>
        {favorita ? "Combinação favorita" : "Favoritar combinação"}
      </button>
      {quantas > 0 && (
        <button type="button" className={s.alternar} onClick={onAlternar} aria-pressed={soFavoritas} data-so-favoritas>
          {soFavoritas ? "Ver todas as combinações" : `Ver só as favoritas (${quantas})`}
        </button>
      )}
    </div>
  );
}
