// CartoesHistorico.js — cartão de optativas e cartão "Outros requisitos" da aba
// Histórico, dentro de uma gaveta (opção A do rascunho, escolhida em 04/12:
// https://claude.ai/artifact/7k3SV4HEf5zBCfF5nnkGXG, seção 4).
// A lógica (classificar, contar, buscar) fica em optativas.js; aqui só a tela.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import s from "./CartoesHistorico.module.css";
import {
  HORAS_POR_CREDITO,
  buscarOptativas,
  cargaTipica,
  gruposDeEscolhas,
  livreManual,
  montarCatalogo,
  requisitosDoCurso,
} from "./optativas";
import { lerDisciplinaMatrufsc } from "./sugestao";
import { ID_ESTAGIO } from "./equivalencias";
import { EtiquetaEquivalente, GrupoEstagio } from "./MarcasEquivalencia";

const MATRUFSC_BASE = "https://matrufsc.github.io/data";

// Matérias da UFSC toda (último semestre do MatrUFSC, Florianópolis), para achar
// optativa de outro curso. Carrega uma vez só, na primeira busca. Gancho de
// teste: window.__plangradMatrufscTeste = [{ id, nome, cred }].
let promessaMatrufsc = null;
function carregarMatrufsc() {
  if (typeof window !== "undefined" && Array.isArray(window.__plangradMatrufscTeste))
    return Promise.resolve(window.__plangradMatrufscTeste);
  if (!promessaMatrufsc) {
    promessaMatrufsc = fetch(`${MATRUFSC_BASE}/index.json`)
      .then((r) => r.json())
      .then((j) => {
        const sem = (j.semesters || [])[0];
        if (!sem) throw new Error("sem semestre");
        return fetch(`${MATRUFSC_BASE}/${sem.slice(0, 4)}/${sem}-FLO.json`);
      })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((j) =>
        (j.disciplinas || [])
          .map(lerDisciplinaMatrufsc)
          .filter((d) => d && d.turmas[0] && d.turmas[0][1] > 0)
          .map((d) => ({ id: d.codigo, nome: d.nome, cred: Math.round(d.turmas[0][1] / HORAS_POR_CREDITO) }))
      )
      .catch((e) => {
        promessaMatrufsc = null; // deixa tentar de novo numa próxima busca
        throw e;
      });
  }
  return promessaMatrufsc;
}

function useMateriasUfsc(ativo) {
  const [estado, setEstado] = useState({ lista: [], status: "parado" });
  useEffect(() => {
    if (!ativo || estado.status !== "parado") return;
    let vivo = true;
    setEstado({ lista: [], status: "carregando" });
    carregarMatrufsc()
      .then((lista) => vivo && setEstado({ lista, status: "ok" }))
      .catch(() => vivo && setEstado({ lista: [], status: "erro" }));
    return () => {
      vivo = false;
    };
    // eslint-disable-next-line
  }, [ativo]);
  return estado;
}

const horas = (m) => (m.cred || 0) * HORAS_POR_CREDITO;

// Texto apagadinho embaixo de "Marcar uma optativa que já fiz" (pedido do
// Gabriel, 04/12): avisa que vale matéria de outro curso, conforme a regra do
// currículo. Onde não vale (Mecânica 2025.1, Civil 2020.1), diz o contrário.
export function dicaDaBusca(regra) {
  if (regra.livre === "proibido") return "No seu currículo, só contam as optativas da lista do curso.";
  const base = "Vale até matéria de outro curso, desde que você já tenha feito.";
  if (regra.livre === "nao_informado") return `${base} Confirme com a coordenação se ela conta.`;
  if (regra.livreMax != null) return `${base} Contam até ${regra.livreMax}h.`;
  return base;
}

// feitas: o que está cumprido (direto ou por equivalência); rotulo(id): a etiqueta
// "Equivalente (X)"; consumidaPor: optativa que valeu por uma obrigatória.
export function CartaoOptativas({
  db,
  cursos,
  classif,
  contagem,
  regra,
  feitas,
  rotulo = () => null,
  consumidaPor = {},
  livres,
  onAlternar,
  onAdicionarLivre,
  onTirarLivre,
}) {
  const [busca, setBusca] = useState("");
  const [listaAberta, setListaAberta] = useState(false);
  const [manual, setManual] = useState(null); // { nome, horas } enquanto o formulário está aberto
  const feitasSet = useMemo(() => new Set(feitas), [feitas]);
  const aceitaLivre = regra.livre !== "proibido";
  const ufsc = useMateriasUfsc(aceitaLivre && busca.trim().length >= 2);
  const idsDoCurso = useMemo(() => new Set(db.map((m) => m.id)), [db]);
  const catalogo = useMemo(() => montarCatalogo(cursos, ufsc.lista, idsDoCurso), [cursos, ufsc.lista, idsDoCurso]);
  const grupos = useMemo(() => gruposDeEscolhas(classif.escolhas), [classif]);
  const achados = useMemo(
    () => buscarOptativas({ consulta: busca, db, classif, catalogo: aceitaLivre ? catalogo : [], feitas: feitasSet, livres }),
    [busca, db, classif, catalogo, aceitaLivre, feitasSet, livres]
  );

  const { alvo, total, rol, livre, livreConta, livreMax, rolMin, falta, faltaRol, passouLivre } = contagem;
  // Atividades complementares que contam como optativa (06/12): na lista (Civil,
  // Mecânica 2025.1) ou junto com as de outros cursos (Elétrica, Automação)
  const at = regra.atividades;
  const ativNaLista = at && !at.comoLivre ? contagem.atividades || 0 : 0;
  const deFora = at && at.comoLivre ? "De outros cursos e atividades" : "De outros cursos";
  const pct = (h) => (alvo > 0 ? Math.min(100, (h / alvo) * 100) : 0);
  const pctRol = pct(rol + ativNaLista);
  const pctLivre = Math.min(100 - pctRol, pct(livreConta));
  const tipica = cargaTipica(classif.escolhas);
  const temBusca = busca.trim().length > 0;
  const feitasDaLista = classif.escolhas.filter((m) => feitasSet.has(m.id));
  // A legenda das duas cores só aparece quando há matéria de outro curso: antes
  // disso ela é uma regra a mais para ler logo de cara (pedido do Gabriel, 04/12)
  const mostrarLegenda = aceitaLivre && livre > 0;
  const nEscolhas = grupos.reduce((n, g) => n + g.materias.length, 0);
  const nFeitasLista = feitasDaLista.length;

  // Matéria de fora que vale por uma do currículo: guarda o código de fora, e a
  // do currículo fica cumprida por equivalência ("Equivalente (X)" em negrito).
  const marcarAchado = (r) => {
    if (r.valePela) onAlternar(r.id, "equivalente");
    else if (r.marca && idsDoCurso.has(r.marca)) onAlternar(r.marca, "lista");
    else onAdicionarLivre({ id: r.id, nome: r.nome, cred: r.cred }, "outro_curso");
    setBusca("");
  };

  return (
    <section className={s.cartao} aria-labelledby="optativas-titulo" data-cartao-optativas>
      <div className={s.topo}>
        <div className={s.linhaTitulo}>
          <h2 id="optativas-titulo" className={s.titulo}>Optativas</h2>
          <span className={s.placar}>
            <strong>{total}h</strong> de {alvo}h
          </span>
        </div>
        <div className={s.barra} role="img" aria-label={`${total} de ${alvo} horas de optativas`}>
          <div className={s.barraLista} style={{ width: `${pctRol}%` }} />
          <div className={s.barraLivre} style={{ width: `${pctLivre}%` }} />
        </div>
        {mostrarLegenda && (
          <div className={s.legenda}>
            <span>
              <i className={s.corLista} aria-hidden="true" />
              Da lista do seu curso: <strong>{rol}h</strong>
              {rolMin != null && <> · mínimo {rolMin}h</>}
            </span>
            <span>
              <i className={s.corLivre} aria-hidden="true" />
              {deFora}: <strong>{livreConta}h</strong>
              {regra.livreMax != null && <> · até {livreMax}h</>}
            </span>
          </div>
        )}
        <span className={s.falta} data-falta-optativas>
          {falta > 0
            ? `Faltam ${falta}h, umas ${Math.ceil(falta / tipica)} optativas de ${tipica}h.`
            : faltaRol > 0
            ? `As horas fecham, mas faltam ${faltaRol}h da lista do seu curso.`
            : "Optativas completas ✓"}
        </span>
        {passouLivre && (
          <p className={s.aviso}>
            Só {livreMax}h {at && at.comoLivre ? "de outros cursos e atividades complementares" : "de outros cursos"} contam. As{" "}
            {livre - livreMax}h a mais não entram na conta.
          </p>
        )}
        {at && (
          <span className={s.dica} data-dica-atividades>
            {at.comoLivre
              ? `Atividades complementares também contam, junto com as de outros cursos (até ${livreMax}h).`
              : `Até ${at.max}h de atividades complementares contam aqui.`}{" "}
            Marque em “Outros requisitos”, mais abaixo.
            {contagem.atividades > 0 && ` Você já tem ${contagem.atividades}h.`}
          </span>
        )}
      </div>

      <div className={s.bloco}>
        <label htmlFor="busca-optativa" className={s.rotulo}>
          Marcar uma optativa que já fiz
        </label>
        <span id="busca-optativa-dica" className={s.dicaBusca} data-dica-busca>
          {dicaDaBusca(regra)}
        </span>
        <input
          id="busca-optativa"
          type="text"
          className={s.campo}
          aria-describedby="busca-optativa-dica"
          value={busca}
          onChange={(e) => {
            setBusca(e.target.value);
            setManual(null);
          }}
          placeholder="Digite o nome ou o código"
          autoComplete="off"
          data-busca-optativa
        />
        {temBusca && (
          <div className={s.resultados}>
            <h4 className={s.secaoLista}>Da lista do seu curso</h4>
            {achados.daLista.map((r) => (
              <div key={r.id} className={s.achado} data-achado-lista>
                <span className={s.textoMateria}>
                  <strong>
                    {r.id} · {horas(r)}h
                  </strong>
                  <span>{r.nome}</span>
                  {r.valePela && (
                    <span className={s.vale}>
                      ↔ Vale pela {r.valePela.id} ({r.valePela.nome}
                      {r.valePela.obrigatoria ? `, obrigatória da ${r.valePela.fase}ª fase` : ""})
                    </span>
                  )}
                </span>
                <button type="button" className={s.jaFiz} onClick={() => marcarAchado(r)}>
                  Já fiz
                </button>
              </div>
            ))}
            {achados.daLista.length === 0 && <span className={s.vazio}>Nenhuma da lista com “{busca.trim()}”.</span>}

            {aceitaLivre ? (
              <>
                <h4 className={s.secaoOutros}>
                  De outros cursos
                  <span className={s.secaoDetalhe}>
                    {regra.livre === "nao_informado"
                      ? " · o seu currículo não diz se contam"
                      : regra.livreMax != null
                      ? ` · contam até ${regra.livreMax}h`
                      : " · contam como optativa"}
                  </span>
                </h4>
                {regra.livre === "nao_informado" && (
                  <p className={s.aviso}>O PDF do seu currículo não diz se matéria de outro curso conta. Confirme com a coordenação.</p>
                )}
                {regra.confirmar && (
                  <p className={s.aviso}>{regra.aviso || "O PDF do seu currículo deixa dúvida."} Confirme com a coordenação.</p>
                )}
                {achados.outros.map((r) => (
                  <div key={r.id} className={`${s.achado} ${s.achadoOutro}`} data-achado-outro>
                    <span className={s.textoMateria}>
                      <strong>
                        {r.id} · {horas(r)}h
                      </strong>
                      <span>{r.nome}</span>
                    </span>
                    <button type="button" className={s.jaFizContorno} onClick={() => marcarAchado(r)}>
                      Já fiz
                    </button>
                  </div>
                ))}
                {ufsc.status === "carregando" && <span className={s.vazio}>Procurando nas matérias da UFSC…</span>}
                {ufsc.status !== "carregando" && achados.outros.length === 0 && (
                  <span className={s.vazio}>Nenhuma matéria de outro curso com “{busca.trim()}”.</span>
                )}
                {ufsc.status === "erro" && (
                  <span className={s.vazio}>Não deu para carregar a lista da UFSC agora; aparecem só as do CTC.</span>
                )}
                {!manual && (
                  <button type="button" className={s.link} onClick={() => setManual({ nome: busca.trim(), horas: "54" })}>
                    Não achou? Informar nome e horas
                  </button>
                )}
              </>
            ) : (
              <p className={s.nota}>No seu currículo, matéria de outro curso não conta como optativa.</p>
            )}
          </div>
        )}
        {manual && (
          <form
            className={s.manual}
            onSubmit={(e) => {
              e.preventDefault();
              onAdicionarLivre(livreManual(manual.nome, manual.horas), "manual");
              setManual(null);
              setBusca("");
            }}
            data-form-manual
          >
            <label className={s.campoRotulo}>
              Nome da matéria
              <input
                type="text"
                className={s.campo}
                value={manual.nome}
                onChange={(e) => setManual({ ...manual, nome: e.target.value })}
                required
              />
            </label>
            <label className={s.campoRotulo}>
              Horas
              <select className={s.campo} value={manual.horas} onChange={(e) => setManual({ ...manual, horas: e.target.value })}>
                <option value="36">36h (2 créditos)</option>
                <option value="54">54h (3 créditos)</option>
                <option value="72">72h (4 créditos)</option>
                <option value="90">90h (5 créditos)</option>
                <option value="108">108h (6 créditos)</option>
              </select>
            </label>
            <div className={s.acoesManual}>
              <button type="submit" className={s.jaFiz}>
                Adicionar
              </button>
              <button type="button" className={s.tirar} onClick={() => setManual(null)}>
                Cancelar
              </button>
            </div>
          </form>
        )}
      </div>

      {(feitasDaLista.length > 0 || livres.length > 0) && (
      <div className={s.bloco}>
        <h3 className={s.rotulo}>Já fiz</h3>
        {feitasDaLista.map((m) => (
          <div key={m.id} className={s.feita}>
            <span className={s.textoMateria}>
              <strong>
                {m.id} · {horas(m)}h
              </strong>
              <span>{m.nome}</span>
              <EtiquetaEquivalente rotulo={rotulo(m.id)} />
              {consumidaPor[m.id] && <span className={s.vale}>Conta pela {consumidaPor[m.id]} (obrigatória), não como optativa</span>}
            </span>
            <button type="button" className={s.tirar} onClick={() => onAlternar(m.id)} aria-label={`Desmarcar ${m.nome}`}>
              Tirar
            </button>
          </div>
        ))}
        {livres.map((m) => (
          <div key={m.id} className={s.feita}>
            <span className={s.textoMateria}>
              <strong>
                {m.manual ? "Sem código" : m.id} · {horas(m)}h <span className={s.etiquetaLivre}>· de outro curso</span>
              </strong>
              <span>{m.nome}</span>
            </span>
            <button type="button" className={s.tirar} onClick={() => onTirarLivre(m.id)} aria-label={`Desmarcar ${m.nome}`}>
              Tirar
            </button>
          </div>
        ))}
      </div>
      )}

      {(grupos.length > 0 || classif.contadores.length > 0) && (
        <div className={s.grupo}>
          <button
            type="button"
            className={s.grupoBotao}
            aria-expanded={listaAberta}
            onClick={() => setListaAberta(!listaAberta)}
            data-lista-curriculo
          >
            <span>
              <strong>Ver a lista do seu currículo</strong>{" "}
              {nEscolhas > 0 && (
                <span className={s.grupoConta}>
                  · {nEscolhas} {nEscolhas === 1 ? "optativa" : "optativas"}
                  {nFeitasLista > 0 && `, ${nFeitasLista} ${nFeitasLista === 1 ? "feita" : "feitas"}`}
                </span>
              )}
            </span>
            <span aria-hidden="true">{listaAberta ? "▲" : "▼"}</span>
          </button>
          {listaAberta && (
            <div className={s.areas}>
              {grupos.map((g) => (
                <div key={g.nome} className={s.area}>
                  <h4 className={s.areaTitulo}>
                    {g.nome} <span className={s.grupoConta}>· {g.materias.length}</span>
                  </h4>
                  <div className={s.grupoLista}>
                    {g.materias.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        aria-pressed={feitasSet.has(m.id)}
                        className={feitasSet.has(m.id) ? s.itemFeito : s.item}
                        onClick={() => onAlternar(m.id, "lista")}
                      >
                        <strong>
                          {m.id} · {horas(m)}h
                        </strong>
                        <span>{m.nome}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              {classif.contadores.map((c) => {
                const marcados = c.ids.filter((id) => feitasSet.has(id));
                const proximo = c.ids.find((id) => !feitasSet.has(id));
                return (
                  <div key={c.chave} className={s.contador} data-contador-pos>
                    <span className={s.textoMateria}>
                      <strong>{c.nome}</strong>
                      <span className={s.grupoConta}>
                        Vale qualquer uma · {c.cred * HORAS_POR_CREDITO}h cada · quantas você fez?
                      </span>
                    </span>
                    <button
                      type="button"
                      className={s.passo}
                      aria-label="Uma a menos"
                      disabled={marcados.length === 0}
                      onClick={() => onAlternar(marcados[marcados.length - 1], "pos")}
                    >
                      −
                    </button>
                    <strong className={s.contagem}>{marcados.length}</strong>
                    <button
                      type="button"
                      className={s.passo}
                      aria-label="Uma a mais"
                      disabled={!proximo}
                      onClick={() => onAlternar(proximo, "pos")}
                    >
                      +
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

// Fechado por padrão (pedido do Gabriel, 04/12: a gaveta mostrava coisa demais
// de cara); o painel "Falta" abre a gaveta já com ele aberto (abertoInicial).
// db: o currículo das contas (o estágio de caminhos é um item só, ID_ESTAGIO);
// analise/cumpridas (equivalencias.js) desenham a caixa "1 longo ou 2 curtos".
export function OutrosRequisitos({ db, classif, feitas, analise, cumpridas, onAlternar, abertoInicial = false, regra = null }) {
  const contaComoOptativa = new Set((regra && regra.atividades && regra.atividades.ids) || []);
  const feitasSet = useMemo(() => new Set(feitas), [feitas]);
  const req = useMemo(() => requisitosDoCurso(db, classif), [db, classif]);
  const [aberto, setAberto] = useState(abertoInicial);
  if (req.estagio.length === 0 && req.tcc.length === 0 && req.atividades.length === 0) return null;
  const partes = [
    req.estagio.length > 0 && "estágio",
    req.tcc.length > 0 && "TCC",
    ...req.atividades.map((g) => g.nome.toLowerCase()),
  ].filter(Boolean);
  const resumo = (partes.length > 1 ? `${partes.slice(0, -1).join(", ")} e ${partes[partes.length - 1]}` : partes[0])
    .replace(/^./, (c) => c.toUpperCase());
  const linhaDaFase = (m) => (
    <div key={m.id} className={s.reqLinha}>
      <span className={s.textoMateria}>
        <strong>{m.id}</strong>
        <span>
          {m.nome} · {m.fase}ª fase
        </span>
      </span>
      <span className={feitasSet.has(m.id) ? s.reqFeito : s.reqPendente}>{feitasSet.has(m.id) ? "feito ✓" : "ainda não"}</span>
    </div>
  );
  return (
    <section className={s.cartaoReq} aria-labelledby="requisitos-titulo" data-cartao-requisitos>
      <h2 id="requisitos-titulo" className={s.tituloReq}>
        <button type="button" className={s.reqBotao} aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
          <span className={s.textoMateria}>
            <span>Outros requisitos para se formar</span>
            <span className={s.grupoConta}>{resumo}</span>
          </span>
          <span aria-hidden="true">{aberto ? "▲" : "▼"}</span>
        </button>
      </h2>
      {aberto && req.estagio.length > 0 && (
        <div className={s.bloco}>
          <h3 className={s.rotulo}>Estágio</h3>
          {req.estagio.map((m) =>
            m.id === ID_ESTAGIO && analise && cumpridas ? (
              <GrupoEstagio
                key={m.id}
                compacto
                analise={analise}
                cumpridas={cumpridas}
                renderItem={(id) => {
                  const d = analise.porId[id];
                  const nao = cumpridas.naoPrecisa[id];
                  const feito = cumpridas.ok.has(id);
                  // Na 9ª fase (Elétrica) marca-se na fase; na seção de optativas (Eletrônica), aqui
                  if (m.fase > 0)
                    return (
                      <div key={id} className={s.reqLinha}>
                        <span className={s.textoMateria}>
                          <strong>{id}</strong>
                          <span>
                            {d.nome} · {d.fase}ª fase
                          </span>
                        </span>
                        <span className={feito ? s.reqFeito : s.reqPendente}>
                          {feito ? "feito ✓" : nao ? "não precisa" : "ainda não"}
                        </span>
                      </div>
                    );
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={feito}
                      className={feito ? s.itemFeito : s.item}
                      onClick={() => onAlternar(id, "atividade")}
                      data-atividade
                    >
                      <strong>
                        {id} · {horas(d)}h
                      </strong>
                      <span>{d.nome}</span>
                      {nao && <span className={s.vale}>↔ Não precisa: fez {nao}</span>}
                    </button>
                  );
                }}
              />
            ) : (
              linhaDaFase(m)
            )
          )}
        </div>
      )}
      {aberto && req.tcc.length > 0 && (
        <div className={s.bloco}>
          <h3 className={s.rotulo}>TCC</h3>
          {req.tcc.map(linhaDaFase)}
        </div>
      )}
      {aberto && (req.estagio.some((m) => m.fase > 0) || req.tcc.length > 0) && (
        <span className={s.dica}>Estágio e TCC você marca na própria fase.</span>
      )}
      {aberto && req.atividades.map((g) => (
        <div key={g.nome} className={s.bloco}>
          <h3 className={s.rotulo}>{g.nome}</h3>
          {g.materias.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={feitasSet.has(m.id)}
              className={feitasSet.has(m.id) ? s.itemFeito : s.item}
              onClick={() => onAlternar(m.id, "atividade")}
              data-atividade
            >
              <strong>
                {m.id}
                {m.cred > 0 && ` · ${horas(m)}h`}
              </strong>
              <span>{m.nome}</span>
              {contaComoOptativa.has(m.id) && (
                <span className={s.vale} data-conta-optativa>
                  Conta como optativa, até {regra.atividades.max}h
                </span>
              )}
            </button>
          ))}
        </div>
      ))}
    </section>
  );
}

// Quadro "Optativas" no topo da aba Histórico (opção C do rascunho, 04/12): ao
// lado da instrução e da importação no PC, logo abaixo da instrução no celular.
// Tocar abre a gaveta. (A opção A, uma alça presa na borda da tela, ficou
// escondida demais e o texto em pé estranho, segundo o Gabriel.)
// No Planejar (06/12) o mesmo quadro mostra também as horas no plano (rosa),
// outra ação e, quando há, quantas optativas a sugestão escolheu.
export function QuadroOptativas({ contagem, onAbrir, noPlano = 0, acao = "Marcar as que já fiz", nota = null }) {
  const { total, alvo } = contagem;
  const pct = alvo > 0 ? Math.min(100, (total / alvo) * 100) : 0;
  const pctPlano = alvo > 0 ? Math.min(100 - pct, (noPlano / alvo) * 100) : 0;
  return (
    <button
      type="button"
      className={s.quadro}
      onClick={onAbrir}
      aria-haspopup="dialog"
      aria-label={`Optativas: ${total} de ${alvo} horas${noPlano > 0 ? `, mais ${noPlano} no plano` : ""}. ${acao}`}
      data-abrir-optativas
    >
      <span className={s.quadroLinha}>
        <strong className={s.quadroTitulo}>Optativas</strong>
        <span>
          <strong>{total}h</strong> de {alvo}h
          {noPlano > 0 && <span className={s.quadroPlano}> · +{noPlano}h no plano</span>}
        </span>
      </span>
      <span className={s.quadroBarra} aria-hidden="true">
        <span style={{ width: `${pct}%` }} />
        {noPlano > 0 && <span className={s.quadroBarraPlano} style={{ width: `${pctPlano}%` }} />}
      </span>
      {nota && <span className={s.quadroNota}>{nota}</span>}
      <span className={s.quadroAcao}>
        {acao} <span aria-hidden="true">›</span>
      </span>
    </button>
  );
}

// Gaveta das optativas e outros requisitos (aba Histórico). Aberta pelo quadro
// do topo ou pelo painel "Falta". No PC vem da direita; no celular sobe de
// baixo. Vai para o <body> (portal), como a folha do "Falta", para ficar acima
// do cabeçalho fixo e da legenda.
// foco: "optativas" | "requisitos" (o painel "Falta" abre direto no cartão certo).
export function GavetaOptativas({ mobile, aberta, foco, onFechar, children, rotulo = "Optativas e outros requisitos" }) {
  const painel = useRef(null);
  const voltar = useRef(null);
  // Em ref: o pai recria a função a cada render, e o efeito abaixo não pode
  // rodar de novo por isso (roubaria o foco do campo de busca a cada marcação)
  const fechar = useRef(onFechar);
  fechar.current = onFechar;

  useEffect(() => {
    if (!aberta) return;
    // Quem abriu (o quadro ou o painel "Falta") recebe o foco de volta ao fechar;
    // se sumiu da tela, vai para o quadro
    voltar.current = document.activeElement;
    const el = painel.current;
    if (el) {
      const alvo = foco === "requisitos" ? el.querySelector("[data-cartao-requisitos]") : null;
      if (alvo && alvo.scrollIntoView) alvo.scrollIntoView({ block: "start" });
      el.focus();
    }
    const tecla = (e) => e.key === "Escape" && fechar.current();
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("keydown", tecla);
      const antes = voltar.current;
      const destino = antes && document.body.contains(antes) && antes !== document.body ? antes : document.querySelector("[data-abrir-optativas]");
      if (destino && destino.focus) destino.focus();
    };
  }, [aberta, foco]);

  if (!aberta) return null;
  return createPortal(
    <>
      <div className={s.fundoGaveta} onClick={onFechar} aria-hidden="true" />
      <section
        ref={painel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={rotulo}
        className={mobile ? s.gavetaCel : s.gavetaPc}
        data-gaveta-optativas
      >
        <div className={s.gavetaTopo}>
          {mobile && <span className={s.gavetaAlca} aria-hidden="true" />}
          <button type="button" className={s.gavetaFechar} onClick={onFechar} aria-label="Fechar as optativas">
            ×
          </button>
        </div>
        <div className={s.gavetaConteudo}>{children}</div>
      </section>
    </>,
    document.body
  );
}
