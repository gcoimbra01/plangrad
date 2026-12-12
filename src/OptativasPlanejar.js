// Optativas no Planejar (opção A do rascunho de 06/12): a mesma gaveta do
// Histórico, com "Pôr no plano" no lugar de "Já fiz". As que o aluno pode
// cursar no semestre vêm primeiro; as trancadas ficam acinzentadas, com o
// motivo. A conta fica em src/optativasPlanejar.js.
import { useEffect, useMemo, useState } from "react";
import s from "./CartoesHistorico.module.css";
import p from "./OptativasPlanejar.module.css";
import { buscarOptativas } from "./optativas";
import { catalogoDoSemestre, formatarSemestre } from "./planoOptativas";
import { extrairTurmas, formatoMatrufscValido, inferirSemestreCampus, lerDisciplinaMatrufsc } from "./sugestao";

const MATRUFSC_BASE = "https://matrufsc.github.io/data";
const HORAS_POR_CREDITO = 18;
const horas = (m) => (m.cred || 0) * HORAS_POR_CREDITO;

// Turmas do semestre que o aluno planeja (o da Grade; sem pista, o mais novo do
// MatrUFSC, Florianópolis). Gancho de teste: window.__plangradTurmasTeste =
// { semestre, campus, lista: [{ id, nome, cred, turmas }], porCodigo? }.
// porCodigo (11/12/2026) = as turmas de cada código (sugestao.js → extrairTurmas),
// para conferir se a optativa cabe na grade.
const cache = {};
function carregarTurmas(cursoKey) {
  if (typeof window !== "undefined" && window.__plangradTurmasTeste) return Promise.resolve(window.__plangradTurmasTeste);
  let { semestre, campus } = inferirSemestreCampus(cursoKey, localStorage);
  campus = campus || "FLO";
  const pegarSemestre = semestre
    ? Promise.resolve(semestre)
    : fetch(`${MATRUFSC_BASE}/index.json`)
        .then((r) => r.json())
        .then((j) => (j.semesters || [])[0]);
  return pegarSemestre.then((sem) => {
    if (!sem) throw new Error("sem semestre");
    const chave = `${sem}-${campus}`;
    if (!cache[chave])
      cache[chave] = fetch(`${MATRUFSC_BASE}/${sem.slice(0, 4)}/${sem}-${campus}.json`)
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then((j) => {
          if (!formatoMatrufscValido(j)) throw new Error("formato do MatrUFSC não reconhecido");
          const lista = (j.disciplinas || [])
            .map(lerDisciplinaMatrufsc)
            .filter(Boolean)
            .map((d) => {
              const validas = d.turmas.filter((t) => t[10] !== "Cancelada");
              const ha = validas[0] ? validas[0][1] : 0;
              return { id: d.codigo, nome: d.nome, cred: Math.round(ha / HORAS_POR_CREDITO), turmas: validas.length };
            });
          return { semestre: sem, campus, lista, porCodigo: extrairTurmas(j, { has: () => true }) };
        })
        .catch((e) => {
          delete cache[chave];
          throw e;
        });
    return cache[chave];
  });
}

export function useTurmasDoSemestre(ativo, cursoKey) {
  const [estado, setEstado] = useState({ status: "parado", semestre: null, campus: null, lista: [], turmas: null, porCodigo: null });
  useEffect(() => {
    if (!ativo || estado.status === "ok" || estado.status === "carregando") return;
    let vivo = true;
    setEstado((e) => ({ ...e, status: "carregando" }));
    carregarTurmas(cursoKey)
      .then((r) => {
        if (!vivo) return;
        const turmas = new Map();
        (r.lista || []).forEach((d) => turmas.set(d.id, d.turmas || 0));
        setEstado({ status: "ok", semestre: r.semestre, campus: r.campus || "FLO", lista: r.lista || [], turmas, porCodigo: r.porCodigo || null });
      })
      .catch(() => vivo && setEstado({ status: "erro", semestre: null, campus: null, lista: [], turmas: null, porCodigo: null }));
    return () => {
      vivo = false;
    };
    // eslint-disable-next-line
  }, [ativo, cursoKey]);
  return estado;
}

function Linha({ item, semestre, acao, apagada, motivo }) {
  return (
    <div className={apagada ? p.linhaApagada : s.achado} data-optativa-planejar={item.id} data-apagada={apagada || undefined}>
      <span className={s.textoMateria}>
        <strong>
          {item.id} · {horas(item)}h
        </strong>
        <span>{item.nome}</span>
        {item.sugerida && !apagada && <span className={p.sugerida}>Sugerida para o seu semestre</span>}
        {motivo ? (
          <span className={p.motivo}>{motivo}</span>
        ) : item.turmas > 0 ? (
          <span className={p.turmas}>
            {item.turmas} turma{item.turmas > 1 ? "s" : ""}
            {semestre ? ` em ${formatarSemestre(semestre)}` : ""}
          </span>
        ) : null}
      </span>
      {acao}
    </div>
  );
}

const VISIVEIS = 4;

// Texto apagadinho embaixo de "Pôr uma optativa no plano", conforme a regra do currículo
function dicaDoPlano(regra) {
  if (regra.livre === "proibido") return "No seu currículo, só contam as optativas da lista do curso.";
  if (regra.livre === "nao_informado") return "Vale também matéria de outro curso, mas confirme com a coordenação se ela conta.";
  return regra.livreMax != null ? `Vale também matéria de outro curso: contam até ${regra.livreMax}h.` : "Vale também matéria de outro curso.";
}

export function CartaoOptativasPlanejar({ db, classif, regra, contagem, comPlano, situacao, turmas, cumpridas, livres, planoExtras, onPor, onPorFora, onTirar }) {
  const [busca, setBusca] = useState("");
  const [verTodas, setVerTodas] = useState(false);
  const [listaAberta, setListaAberta] = useState(false);
  const { noPlano, podem, semTurma, trancadas, naoCabem = [] } = situacao;
  const sem = turmas.status === "ok" ? turmas.semestre : null;
  const semTxt = sem ? formatarSemestre(sem) : null;
  const aceitaLivre = regra.livre !== "proibido";
  const idsDoCurso = useMemo(() => new Set(db.map((m) => m.id)), [db]);
  const catalogo = useMemo(() => (aceitaLivre ? catalogoDoSemestre(turmas.lista, idsDoCurso) : []), [aceitaLivre, turmas.lista, idsDoCurso]);
  const planoForaIds = useMemo(() => new Set(planoExtras.map((e) => e.id)), [planoExtras]);
  const porId = useMemo(() => {
    const m = {};
    [...noPlano, ...podem, ...semTurma, ...trancadas, ...naoCabem].forEach((x) => (m[x.id] = x));
    return m;
  }, [noPlano, podem, semTurma, trancadas, naoCabem]);
  const idsEscolhas = useMemo(() => new Set(classif.escolhas.map((m) => m.id)), [classif]);
  const achados = useMemo(() => {
    if (!busca.trim()) return null;
    const jaNoPlano = new Set([...cumpridas, ...noPlano.map((x) => x.id)]);
    const r = buscarOptativas({
      consulta: busca,
      db,
      classif,
      catalogo,
      feitas: jaNoPlano,
      livres: [...livres, ...planoExtras],
    });
    // No Planejar só importa optativa da lista (equivalente a obrigatória é coisa do Histórico)
    return { daLista: r.daLista.filter((x) => idsEscolhas.has(x.marca)), outros: r.outros.filter((x) => !planoForaIds.has(x.id)) };
  }, [busca, db, classif, catalogo, cumpridas, noPlano, livres, planoExtras, idsEscolhas, planoForaIds]);

  const { alvo, total } = contagem;
  const totalComPlano = comPlano.total;
  const doPlano = Math.max(0, totalComPlano - total);
  const pct = (h) => (alvo > 0 ? Math.min(100, (h / alvo) * 100) : 0);
  const textoFalta =
    doPlano > 0
      ? comPlano.falta === 0 && comPlano.faltaRol === 0
        ? "Com as do plano, as optativas fecham ✓"
        : `Depois do plano, faltam ${comPlano.falta || comPlano.faltaRol}h.`
      : contagem.falta > 0
      ? `Faltam ${contagem.falta}h.`
      : "Optativas completas ✓";

  const botaoPor = (item, origem) => (
    <button type="button" className={p.por} onClick={() => onPor(item.id, origem)} aria-label={`Pôr a ${item.id} no plano`}>
      Pôr no plano
    </button>
  );
  const dePodem = verTodas ? podem : podem.slice(0, VISIVEIS);
  const naLista = podem.length + semTurma.length + trancadas.length + naoCabem.length;

  return (
    <section className={s.cartao} aria-labelledby="optativas-plano-titulo" data-cartao-optativas-planejar>
      <div className={s.topo}>
        <h2 id="optativas-plano-titulo" className={s.titulo}>
          Optativas
        </h2>
        <span className={p.placar}>
          <strong>{total}h feitas</strong>
          {doPlano > 0 && (
            <>
              {" "}
              + <strong className={p.rosa}>{doPlano}h no plano</strong>
            </>
          )}
          , de {alvo}h
        </span>
        <div className={s.barra} role="img" aria-label={`${total} horas feitas e ${doPlano} no plano, de ${alvo}`}>
          <div className={s.barraLista} style={{ width: `${pct(total)}%` }} />
          <div className={p.barraPlano} style={{ width: `${Math.min(100 - pct(total), pct(doPlano))}%` }} />
        </div>
        <span className={doPlano > 0 && comPlano.falta === 0 && comPlano.faltaRol === 0 ? p.fecha : s.falta} data-falta-optativas-plano>
          {textoFalta}
        </span>
      </div>

      {noPlano.length + planoExtras.length > 0 && (
        <div className={s.bloco} data-no-plano>
          <h3 className={p.subtitulo}>No seu plano</h3>
          {noPlano.map((m) => (
            <Linha
              key={m.id}
              item={m}
              semestre={sem}
              acao={
                <button type="button" className={s.tirar} onClick={() => onTirar(m.id)} aria-label={`Tirar a ${m.id} do plano`}>
                  Tirar
                </button>
              }
            />
          ))}
          {planoExtras.map((m) => (
            <div key={m.id} className={s.achado} data-optativa-planejar={m.id}>
              <span className={s.textoMateria}>
                <strong>
                  {m.id} · {horas(m)}h <span className={s.etiquetaLivre}>· de outro curso</span>
                </strong>
                <span>{m.nome}</span>
              </span>
              <button type="button" className={s.tirar} onClick={() => onTirar(m.id)} aria-label={`Tirar a ${m.id} do plano`}>
                Tirar
              </button>
            </div>
          ))}
        </div>
      )}

      <div className={s.bloco}>
        <label htmlFor="busca-optativa-plano" className={s.rotulo}>
          Pôr uma optativa no plano
        </label>
        <span id="busca-optativa-plano-dica" className={s.dicaBusca}>
          {dicaDoPlano(regra)}
        </span>
        <input
          id="busca-optativa-plano"
          type="text"
          className={s.campo}
          aria-describedby="busca-optativa-plano-dica"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Digite o nome ou o código"
          autoComplete="off"
          data-busca-optativa-plano
        />
        {achados && (
          <div className={s.resultados}>
            <h4 className={s.secaoLista}>Da lista do seu curso</h4>
            {achados.daLista.map((r) => {
              const it = porId[r.marca] || { id: r.marca, nome: r.nome, cred: r.cred };
              const apagada = Boolean(it.motivo) || it.turmas === 0;
              return (
                <Linha
                  key={r.id}
                  item={it}
                  semestre={sem}
                  apagada={apagada}
                  motivo={it.motivo || (it.turmas === 0 ? `Sem turma em ${semTxt}` : null)}
                  acao={apagada ? null : botaoPor(it, "busca")}
                />
              );
            })}
            {achados.daLista.length === 0 && <span className={s.vazio}>Nenhuma da lista com “{busca.trim()}”.</span>}
            {aceitaLivre ? (
              <>
                <h4 className={s.secaoOutros}>
                  De outros cursos
                  <span className={s.secaoDetalhe}>{semTxt ? ` · com turma em ${semTxt}` : ""}</span>
                </h4>
                {achados.outros.map((r) => (
                  <div key={r.id} className={`${s.achado} ${s.achadoOutro}`} data-achado-outro-plano>
                    <span className={s.textoMateria}>
                      <strong>
                        {r.id} · {horas(r)}h
                      </strong>
                      <span>{r.nome}</span>
                    </span>
                    <button type="button" className={p.porContorno} onClick={() => onPorFora(r)} aria-label={`Pôr a ${r.id} no plano`}>
                      Pôr no plano
                    </button>
                  </div>
                ))}
                {turmas.status === "carregando" && <span className={s.vazio}>Procurando as turmas…</span>}
                {turmas.status === "ok" && achados.outros.length === 0 && (
                  <span className={s.vazio}>Nenhuma matéria de outro curso com turma e com “{busca.trim()}”.</span>
                )}
                {turmas.status === "erro" && <span className={s.vazio}>Não deu para carregar as turmas agora; tente de novo daqui a pouco.</span>}
              </>
            ) : (
              <p className={s.nota}>No seu currículo, matéria de outro curso não conta como optativa.</p>
            )}
          </div>
        )}
      </div>

      <div className={s.bloco} data-da-para-cursar>
        <h3 className={p.subtitulo}>
          {semTxt ? `Dá para cursar em ${semTxt}` : "Dá para cursar"} <span className={s.grupoConta}>· {podem.length}</span>
        </h3>
        {turmas.status === "carregando" && <span className={s.vazio}>Procurando as turmas do semestre…</span>}
        {turmas.status === "erro" && (
          <span className={s.vazio}>Não deu para ver as turmas agora: a lista mostra o que o seu histórico já libera.</span>
        )}
        {dePodem.map((m) => (
          <Linha key={m.id} item={m} semestre={sem} acao={botaoPor(m, m.sugerida ? "sugerida" : "lista")} />
        ))}
        {naoCabem.length > 0 && (
          <span className={s.vazio} data-nao-cabem>
            {naoCabem.length === 1 ? "1 optativa tem turma, mas não cabe na sua grade" : `${naoCabem.length} optativas têm turma, mas não cabem na sua grade`}: veja na lista toda.
          </span>
        )}
        {podem.length === 0 && turmas.status !== "carregando" && (
          <span className={s.vazio}>
            {naLista === 0 ? "Nenhuma optativa que falte fazer na lista do seu currículo." : "Nenhuma da lista dá para cursar agora. Veja o motivo de cada uma na lista toda."}
          </span>
        )}
        {podem.length > VISIVEIS && (
          <button type="button" className={s.link} onClick={() => setVerTodas(!verTodas)}>
            {verTodas ? "Ver menos" : `Ver mais ${podem.length - VISIVEIS}`}
          </button>
        )}
      </div>

      {naLista > 0 && (
        <div className={s.grupo}>
          <button type="button" className={s.grupoBotao} aria-expanded={listaAberta} onClick={() => setListaAberta(!listaAberta)} data-lista-toda-plano>
            <strong>
              Ver a lista toda do currículo <span className={s.grupoConta}>· {naLista}</span>
            </strong>
            <span aria-hidden="true">{listaAberta ? "▲" : "▼"}</span>
          </button>
          {listaAberta && (
            <div className={p.listaToda}>
              {podem.map((m) => (
                <Linha key={m.id} item={m} semestre={sem} acao={botaoPor(m, "lista")} />
              ))}
              {naoCabem.map((m) => (
                <Linha key={m.id} item={m} semestre={sem} apagada motivo={m.motivo} />
              ))}
              {semTurma.map((m) => (
                <Linha key={m.id} item={m} semestre={sem} apagada motivo={`Sem turma em ${semTxt}`} />
              ))}
              {trancadas.map((m) => (
                <Linha key={m.id} item={m} semestre={sem} apagada motivo={m.motivo} />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
