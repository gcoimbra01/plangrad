// PlanejarCelular.js — o Planejar no celular (revisão do celular, etapa 2,
// 13/12/2026; rascunho https://claude.ai/artifact/3C1dAwKPxgUuEvQbhdmKZr,
// aprovado pelo Gabriel em 12/12). Só no celular: o PC continua como está.
//
// Evidência (tela de 390×844, aluno inventado de Mecânica 2025.1): o topo fixo
// ocupava 42% da tela e a primeira tela não mostrava nenhuma matéria liberada;
// o "simular" (azul, dois toques) destacava matérias dentro de fases fechadas,
// a 1 a 2 telas de distância, e o azul parecia "marquei".
//
// - TopoPlanejar: "9 créditos · mín 13 · máx 29" + barrinha + "Sugerir", numa linha.
// - FasesCelular: fileira de botões de fase para pular (sem sanfona); as fases
//   já todas feitas ficam escondidas num botão "1ª–4ª ✓" (escolha do Gabriel).
// - FolhaMateria: tocar numa matéria liberada (ou do plano) abre "Ela destrava",
//   "Precisa antes" e "Pôr no plano". O azul saiu. A trancada continua abrindo a
//   explicação de sempre (ExplicaTrancada), escolha do Gabriel.
// - RodapePlano: "Seu plano: N matérias" (abre a lista) + "Grade →", fixo; a
//   legenda de cores sai no celular (escolha do Gabriel).
import { useState } from "react";
import { Folha } from "./FolhaGrade";
import s from "./PlanejarCelular.module.css";

const plural = (n, um, varios) => (n === 1 ? um : varios);

export function TopoPlanejar({ cred, min, esp, max, sugerindo, temSugestao, onSugerir, aviso }) {
  const pct = (v) => `${Math.min(100, Math.round((v / max) * 100))}%`;
  return (
    <div className={s.topo} data-topo-planejar-celular>
      <div className={s.topoTexto}>
        <div className={s.topoLinha}>
          <strong className={s.cred}>
            {cred} {plural(cred, "crédito", "créditos")}
          </strong>{" "}
          <span className={s.limites}>
            · mín {min} · máx {max}
          </span>
        </div>
        <div className={s.barra} aria-hidden="true">
          <div className={cred > max ? `${s.cheio} ${s.acima}` : s.cheio} style={{ width: pct(cred) }} />
          <div className={s.marcaEsp} style={{ left: pct(esp) }} title={`O normal do seu curso: uns ${esp} por semestre`} />
        </div>
      </div>
      {onSugerir && (
        <button type="button" className={s.sugerir} onClick={onSugerir} disabled={sugerindo} aria-label={temSugestao ? "Limpar sugestões" : undefined}>
          {sugerindo ? "Buscando…" : temSugestao ? "Limpar" : "✨ Sugerir"}
        </button>
      )}
      {aviso && <div className={s.aviso}>{aviso}</div>}
    </div>
  );
}

// "1ª–4ª ✓", "3ª ✓" ou "4 fases feitas ✓" (também no Histórico do celular)
export function rotuloFeitas(fases) {
  if (fases.length === 1) return `${fases[0]}ª ✓`;
  const seguidas = fases.every((f, i) => i === 0 || f === fases[i - 1] + 1);
  return seguidas ? `${fases[0]}ª–${fases[fases.length - 1]}ª ✓` : `${fases.length} fases feitas ✓`;
}

// A lista do Planejar: fileira de fases + uma seção por fase, dois cartões por linha
export function FasesCelular({ fases, renderCartoes }) {
  // fases: [{ fase, mats, feitas, noPlano, liberadas }]
  const [verFeitas, setVerFeitas] = useState(false);
  const completas = fases.filter((f) => f.feitas === f.mats.length).map((f) => f.fase);
  const visiveis = fases.filter((f) => verFeitas || !completas.includes(f.fase));
  const pular = (fase) => {
    const el = document.getElementById(`fase-planejar-${fase}`);
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className={s.fases}>
      <nav className={s.fileira} aria-label="Ir para a fase" data-fileira-fases>
        {completas.length > 0 && (
          <button
            type="button"
            className={verFeitas ? `${s.chip} ${s.chipFeitas} ${s.chipAtivo}` : `${s.chip} ${s.chipFeitas}`}
            onClick={() => setVerFeitas((v) => !v)}
            aria-pressed={verFeitas}
            aria-label={verFeitas ? "Esconder as fases que você já terminou" : "Mostrar as fases que você já terminou"}
            data-chip-feitas
          >
            {rotuloFeitas(completas)}
          </button>
        )}
        {fases
          .filter((f) => !completas.includes(f.fase))
          .map((f) => (
            <button key={f.fase} type="button" className={s.chip} onClick={() => pular(f.fase)} data-chip-fase={f.fase}>
              {f.fase}ª
            </button>
          ))}
      </nav>
      {visiveis.length === 0 && (
        <p className={s.vazio}>Você já fez todas as matérias das fases. Veja as optativas no quadro acima.</p>
      )}
      {visiveis.map((f) => {
        const partes = [];
        if (f.noPlano > 0) partes.push(`${f.noPlano} no plano`);
        if (f.liberadas > 0) partes.push(`${f.liberadas} ${plural(f.liberadas, "liberada", "liberadas")}`);
        if (f.feitas === f.mats.length) partes.push("todas feitas");
        return (
          <section key={f.fase} id={`fase-planejar-${f.fase}`} className={s.secao} data-fase-planejar={f.fase}>
            <h3 className={s.tituloFase}>
              {f.fase}ª fase{partes.length > 0 && <span className={s.resumoFase}> · {partes.join(", ")}</span>}
            </h3>
            <div className={s.grade}>{renderCartoes(f.mats)}</div>
          </section>
        );
      })}
    </div>
  );
}

// Tocar numa matéria liberada ou do plano
export function FolhaMateria({ materia, noPlano, sugerida, destrava, maisDepois, precisa, horas, onPor, onTirar, onFechar }) {
  const idTitulo = `folha-materia-${materia.id}`;
  const rodape = (
    <div className={s.botoes}>
      <button type="button" className={s.agoraNao} onClick={onFechar}>
        {noPlano ? "Fechar" : "Agora não"}
      </button>
      {noPlano ? (
        <button type="button" className={s.tirar} onClick={onTirar}>
          Tirar do plano
        </button>
      ) : (
        <button type="button" className={s.por} onClick={onPor}>
          Pôr no plano
        </button>
      )}
    </div>
  );
  return (
    <Folha idTitulo={idTitulo} onFechar={onFechar} rodape={rodape} data-folha-materia={materia.id}>
      <div className={s.cabeca}>
        <div className={s.cabecaTexto}>
          <div className={s.codigo}>
            {materia.id}
            {materia.fase ? ` · ${materia.fase}ª fase` : ""} · {materia.cred} {plural(materia.cred, "crédito", "créditos")}
          </div>
          <h2 id={idTitulo} className={s.nome}>
            {materia.nome}
          </h2>
          <span className={noPlano ? `${s.estado} ${s.estadoPlano}` : `${s.estado} ${s.estadoLiberada}`}>
            {noPlano ? "✓ No seu plano" : "Liberada para você"}
          </span>
          {sugerida && <div className={s.sugerida}>✨ Sugerida: {sugerida}</div>}
        </div>
        <button type="button" className={s.fechar} onClick={onFechar} aria-label="Fechar">
          ×
        </button>
      </div>

      <div className={s.bloco} data-ela-destrava>
        <h3 className={s.tituloBloco}>Ela destrava</h3>
        {destrava.length === 0 ? (
          <p className={s.nada}>Nenhuma matéria do currículo depende dela.</p>
        ) : (
          <>
            <ul className={s.destrava}>
              {destrava.map((d) => (
                <li key={d.id} className={s.itemDestrava}>
                  <strong>{d.id}</strong> {d.nome}
                  <span className={s.detalheDestrava}>
                    {d.fase ? `${d.fase}ª fase` : "optativa"}
                    {d.tambem.length > 0 && ` · também pede ${d.tambem.join(", ")}`}
                  </span>
                </li>
              ))}
            </ul>
            <p className={s.atrasam}>
              {destrava.length === 1
                ? "Se ela ficar para depois, essa atrasa junto"
                : `Se ela ficar para depois, essas ${destrava.length} atrasam junto`}
              {maisDepois > 0 ? `, e mais ${maisDepois} que dependem ${destrava.length === 1 ? "dela" : "delas"}.` : "."}
            </p>
          </>
        )}
      </div>

      <div className={s.bloco} data-precisa-antes>
        <h3 className={s.tituloBloco}>Precisa antes</h3>
        {precisa.length === 0 && !horas ? (
          <p className={s.nada}>Nada: ela não tem pré-requisito.</p>
        ) : (
          <ul className={s.precisa}>
            {precisa.map((p) => (
              <li key={p.id} className={p.ok ? s.ok : s.falta}>
                {p.ok ? "✓" : "✗"} {p.id} {p.nome}
                {p.por && <span className={s.por2}> (pela {p.por})</span>}
              </li>
            ))}
            {horas && (
              <li className={s.ok}>
                ✓ {horas.pede}h de curso <span className={s.por2}>(você tem {horas.tem}h)</span>
              </li>
            )}
          </ul>
        )}
      </div>
    </Folha>
  );
}

// Rodapé fixo: "Seu plano: N matérias" (abre a lista) + "Grade →"
export function RodapePlano({ itens, cred, onAbrir, onGrade }) {
  const n = itens.length;
  return (
    <div className={s.rodape} data-rodape-plano>
      <button type="button" className={s.abrirPlano} onClick={onAbrir} disabled={n === 0} aria-label={`Seu plano: ${n} ${plural(n, "matéria", "matérias")}. Ver a lista`}>
        <strong>
          Seu plano: {n} {plural(n, "matéria", "matérias")}
          {n > 0 && ` · ${cred} cr`} {n > 0 && <span aria-hidden="true">▴</span>}
        </strong>
        <span className={s.codigos}>{n === 0 ? "Toque numa matéria verde para pôr no plano" : itens.map((m) => m.id).join(", ")}</span>
      </button>
      <button type="button" className={s.botaoGrade} onClick={onGrade}>
        Grade →
      </button>
    </div>
  );
}

export const EspacoRodapePlano = () => <div className={s.espaco} aria-hidden="true" />;

// A lista do plano, aberta pelo rodapé
export function FolhaPlano({ itens, cred, onTirar, onGrade, onFechar }) {
  const rodape = (
    <div className={s.botoes}>
      <button type="button" className={s.agoraNao} onClick={onFechar}>
        Fechar
      </button>
      <button type="button" className={s.irGrade} onClick={onGrade}>
        Montar a grade →
      </button>
    </div>
  );
  return (
    <Folha idTitulo="folha-plano-titulo" onFechar={onFechar} rodape={rodape} data-folha-plano>
      <div className={s.cabeca}>
        <div className={s.cabecaTexto}>
          <h2 id="folha-plano-titulo" className={s.nome}>
            Seu plano
          </h2>
          <div className={s.codigo}>
            {itens.length} {plural(itens.length, "matéria", "matérias")} · {cred} {plural(cred, "crédito", "créditos")}
          </div>
        </div>
        <button type="button" className={s.fechar} onClick={onFechar} aria-label="Fechar">
          ×
        </button>
      </div>
      {itens.length === 0 ? (
        <p className={s.nada}>Seu plano está vazio. Toque numa matéria verde para pôr no plano.</p>
      ) : (
        <ul className={s.listaPlano}>
          {itens.map((m) => (
            <li key={m.id} className={s.itemPlano} data-item-plano={m.id}>
              <span className={s.itemTexto}>
                <strong>{m.id}</strong> {m.nome}
                <span className={s.detalheDestrava}>
                  {m.cred} cr{m.fase ? ` · ${m.fase}ª fase` : ""}
                </span>
              </span>
              <button type="button" className={s.tirarItem} onClick={() => onTirar(m.id)} aria-label={`Tirar ${m.id} do plano`}>
                Tirar
              </button>
            </li>
          ))}
        </ul>
      )}
    </Folha>
  );
}
