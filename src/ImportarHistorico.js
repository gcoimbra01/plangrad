// Importar o histórico pelo PDF do CAGR (Histórico Síntese). É um ATALHO
// OPCIONAL: na tela, uma área pontilhada compacta marcada "Opcional"; marcar à
// mão continua sendo o caminho principal.
//
// - useImportacao: os estados (parado → lendo → conferir | erro).
// - ZonaImportar: a área pontilhada "Opcional", com o seletor de arquivo
//   escondido (e, no PC, o PDF arrastado).
// - PainelImportacao: "lendo", os erros e a conferência antes de marcar.
// A regra de o que marcar fica em src/importacao.js (lógica pura).
import { useRef, useState } from "react";
import s from "./ImportarHistorico.module.css";
import { CURSOS } from "./database";
import { lerItensDoPdf } from "./lerPdf";
import { prepararImportacao, idsParaMarcar } from "./importacao";
import { lerLivres } from "./optativas";
import { mailtoCurriculo, itemDaChave, EMAIL_CONTATO, LINK_CAGR } from "./cursos";
import { EVENTOS, rastreio } from "./rastreio";
import { useIsTouch } from "./useMedia";

// Onde o aluno baixa o Histórico Síntese (link pedido pelo Gabriel em 12/12/2026)
export const LINK_HISTORICO_CAGR = "https://cagr.sistemas.ufsc.br/modules/aluno/historicoEscolar/";

const ehPdf = (arquivo) => /pdf/i.test(arquivo.type || "") || /\.pdf$/i.test(arquivo.name || "");

export function useImportacao({ cursoAtual = null, feitasDe = () => [], livresDe = (key) => lerLivres(key), onAplicar }) {
  const [estado, setEstado] = useState({ fase: "parado" });

  const falhar = (erro, extra = {}) => {
    setEstado({ fase: "erro", erro, ...extra });
    rastreio.registrar(EVENTOS.HISTORICO_IMPORTACAO_ERRO, { erro });
  };

  const ler = async (arquivo) => {
    if (!arquivo) return;
    if (!ehPdf(arquivo)) return falhar("nao_e_pdf");
    setEstado({ fase: "lendo" });
    let itens;
    try {
      itens = await lerItensDoPdf(arquivo);
    } catch (e) {
      return falhar("falha_leitura");
    }
    const prep = prepararImportacao(itens, CURSOS, { cursoAtual, feitasDe, livresDe });
    if (prep.erro) return falhar(prep.erro, { nomeCurso: prep.nomeCurso });
    setEstado({ fase: "conferir", prep, escolhidas: [] });
  };

  const alternar = (codigo) =>
    setEstado((e) => ({
      ...e,
      escolhidas: e.escolhidas.includes(codigo) ? e.escolhidas.filter((c) => c !== codigo) : [...e.escolhidas, codigo],
    }));

  const aplicar = () => {
    const { prep, escolhidas } = estado;
    const marcar = idsParaMarcar(prep, escolhidas);
    // Só contagens: nunca os códigos das matérias
    rastreio.registrar(EVENTOS.HISTORICO_IMPORTADO, {
      curso: prep.escolha.key,
      situacao: prep.escolha.situacao,
      marcadas: marcar.length,
      equivalencias: prep.porEquivalencia.length,
      conferir: prep.conferir.length,
      conferir_marcadas: escolhidas.length,
      fora: prep.foraDoCurriculo.length,
      horas_batem: prep.bate,
      horas_explicadas: prep.horasExplicadas,
      livres: (prep.livresNovas || []).length,
      trocou_curso: !!prep.cursoAtual && !prep.mesmoCurso,
    });
    setEstado({ fase: "parado" });
    onAplicar({ escolha: prep.escolha, marcar, livres: prep.livresNovas || [] });
  };

  const cancelar = () => setEstado({ fase: "parado" });

  return { ...estado, ler, alternar, aplicar, cancelar };
}

// Botão com cara de link que abre o seletor de arquivo (só PDF)
function EscolherPdf({ onArquivo, className, children }) {
  const entrada = useRef(null);
  return (
    <>
      <button type="button" className={className} onClick={() => entrada.current && entrada.current.click()}>
        {children}
      </button>
      <input
        ref={entrada}
        type="file"
        accept="application/pdf,.pdf"
        className={s.escondido}
        aria-hidden="true"
        tabIndex={-1}
        data-importar-historico=""
        onChange={(e) => {
          const arquivo = e.target.files && e.target.files[0];
          e.target.value = ""; // permite escolher o mesmo arquivo de novo
          onArquivo(arquivo);
        }}
      />
    </>
  );
}

// Área pontilhada, compacta e marcada "Opcional": dá para ver que existe sem
// parecer etapa obrigatória (pedido do Gabriel, 02/12: a linha só de texto
// ficou escondida demais; o quadro grande parecia obrigatório).
// variante "historico" (embaixo do texto da aba) ou "inicio" (no cartão do
// curso). No PC, também aceita o PDF arrastado para dentro dela.
export function ZonaImportar({ variante = "historico", lado = false, onArquivo }) {
  const toque = useIsTouch();
  const [arrastando, setArrastando] = useState(false);
  const arrastoComArquivo = (e) => e.dataTransfer && Array.from(e.dataTransfer.types || []).includes("Files");
  const soltar = (e) => {
    e.preventDefault();
    setArrastando(false);
    const arquivo = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (arquivo) onArquivo(arquivo);
  };
  return (
    <section
      className={`${s.zona} ${variante === "inicio" ? s.zonaInicio : ""} ${lado ? s.zonaLado : ""} ${arrastando ? s.zonaArrastando : ""}`}
      aria-label="Importar o histórico do CAGR (opcional)"
      onDragOver={(e) => {
        if (!arrastoComArquivo(e)) return;
        e.preventDefault();
        setArrastando(true);
      }}
      onDragLeave={() => setArrastando(false)}
      onDrop={soltar}
    >
      <svg className={s.zonaIcone} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5" />
        <path d="M12 18v-6" />
        <path d="M9 15l3 3 3-3" />
      </svg>
      <div className={s.zonaTexto}>
        <span className={s.zonaTitulo}>
          <span className={s.opcional}>Opcional</span> Já fez algum semestre?
        </span>
        <span>
          Importe o PDF do{" "}
          <a className={s.linkHistorico} href={LINK_HISTORICO_CAGR} target="_blank" rel="noreferrer" data-link-historico>
            Histórico Síntese
          </a>{" "}
          {variante === "inicio"
            ? "do CAGR: o site descobre o seu curso e marca o que você já passou."
            : "do CAGR e o site marca tudo de uma vez."}
        </span>
        <span className={s.zonaAcoes}>
          <EscolherPdf onArquivo={onArquivo} className={s.zonaBotao}>
            Escolher o PDF
          </EscolherPdf>
          {!toque && <span className={s.zonaArraste}>ou arraste o arquivo para cá</span>}
        </span>
      </div>
    </section>
  );
}

const MENSAGEM_ERRO = {
  nao_e_pdf: ["Esse arquivo não é um PDF", "Escolha o PDF do Histórico Síntese, baixado no CAGR."],
  nao_e_historico: [
    "Esse PDF não é o Histórico Síntese",
    "Parece outro documento. No CAGR, abra o Histórico Síntese (não o Currículo do Curso nem o Atestado de Matrícula) e salve em PDF.",
  ],
  sem_texto: [
    "Não deu para ler o texto desse PDF",
    "Ele parece ser uma foto ou um documento escaneado. Baixe o histórico direto do CAGR, sem tirar foto da tela.",
  ],
  sem_materias: ["Esse histórico ainda não tem matérias", "Quando você terminar o primeiro semestre, dá para importar."],
  falha_leitura: [
    "Não deu para abrir esse PDF",
    "Confira a internet e tente de novo. Se continuar, baixe o histórico de novo no CAGR.",
  ],
};

function Erro({ imp, extra = "" }) {
  const fora = imp.erro === "curso_fora";
  const [titulo, texto] = fora
    ? [
        "Seu curso ainda não está no site",
        `O histórico é de ${imp.nomeCurso || "um curso"} que o PlanGrad ainda não tem. Por enquanto, o site tem os cursos do Centro Tecnológico.`,
      ]
    : MENSAGEM_ERRO[imp.erro] || MENSAGEM_ERRO.falha_leitura;
  return (
    <section role="alert" className={`${s.painel} ${fora ? s.painelAviso : s.painelErro} ${extra}`}>
      <strong className={fora ? s.tituloAviso : s.tituloErro}>{titulo}</strong>
      <span className={s.texto}>
        {texto}
        {imp.erro === "nao_e_historico" && (
          <>
            {" "}
            <a href={LINK_CAGR} target="_blank" rel="noreferrer">
              Abrir o CAGR
            </a>
          </>
        )}
      </span>
      <div className={s.botoes}>
        {!fora && (
          <EscolherPdf onArquivo={imp.ler} className={s.principal}>
            Escolher outro PDF
          </EscolherPdf>
        )}
        <button type="button" className={s.secundario} onClick={imp.cancelar}>
          Fechar
        </button>
      </div>
    </section>
  );
}

// "Detalhes da leitura" (15/12/2026, feedback dos amigos do Gabriel): o que não
// pede ação fica recolhido. Antes, "fora do seu currículo", "reprovada" e o aviso
// das horas apareciam abertos e assustavam.
function linhasDosDetalhes(prep) {
  const linhas = [];
  const lista = (ms) =>
    ms
      .slice(0, 4)
      .map((m) => `${m.codigo || m.id}${m.nome ? " " + m.nome : ""}`)
      .join(", ") + (ms.length > 4 ? ` e mais ${ms.length - 4}` : "");
  const livres = prep.livres || [];
  if (livres.length > 0) {
    const r = prep.regraLivre || {};
    const regra = r.livreMax != null ? ` Contam até ${r.livreMax}h.` : r.confirmar ? " Confirme com a coordenação se elas contam." : "";
    linhas.push({
      chave: "livres",
      titulo: `Entram como optativas de outros cursos (${livres.length}):`,
      texto: `${lista(livres)}.${regra}`,
    });
  }
  const fora = prep.foraDoCurriculo.filter((m) => !m.livre);
  if (fora.length > 0)
    linhas.push({
      chave: "fora",
      titulo: `Ficaram de fora porque não estão no seu currículo (${fora.length}):`,
      texto: `${lista(fora)}. ${fora.length === 1 ? "Continua" : "Continuam"} no seu histórico do CAGR.${
        prep.regraLivre && prep.regraLivre.livre === "proibido" ? " Seu currículo não aceita optativa de outro curso." : ""
      }`,
    });
  if (prep.reprovadas > 0)
    linhas.push({
      chave: "reprovadas",
      titulo: `${prep.reprovadas === 1 ? "1 reprovada" : `${prep.reprovadas} reprovadas`}:`,
      texto: prep.reprovadas === 1 ? "não marcada, você ainda vai cursar." : "não marcadas, você ainda vai cursar.",
    });
  if (prep.pendentes > 0)
    linhas.push({
      chave: "pendentes",
      titulo: `${prep.pendentes === 1 ? "1 incompleta" : `${prep.pendentes} incompletas`} no CAGR:`,
      texto: "ainda sem nota final.",
    });
  if (prep.bate === true) linhas.push({ chave: "horas", ok: true, texto: "As horas aprovadas batem com o total que o CAGR imprime no histórico." });
  else if (prep.bate === false)
    linhas.push({
      chave: "horas",
      titulo: "Horas:",
      texto: `o site somou ${prep.horasAprovadas} h, e o CAGR imprime ${prep.horasDocumento} h.${
        prep.horasExplicadas ? " A diferença são as matérias em “Confira”." : ""
      }`,
    });
  return linhas;
}

function Conferir({ imp, nomeCursoAtual, extra = "" }) {
  const [verLista, setVerLista] = useState(false);
  const [verDetalhes, setVerDetalhes] = useState(false);
  const { prep, escolhidas } = imp;
  // Matérias do currículo que ficam cumpridas (o que é salvo pode ser o código
  // de fora que vale por elas, e duas de fora podem valer por uma só)
  const total = new Set([...prep.marcar, ...prep.conferir.filter((m) => escolhidas.includes(m.codigo)).flatMap((m) => m.ids)]).size;
  const novas = total - prep.jaMarcadas;
  const trocar = prep.cursoAtual && !prep.mesmoCurso;
  const exEq = prep.porEquivalencia[0];
  const itemCurso = itemDaChave(prep.escolha.key);
  const curriculoTexto = `${prep.nomeCurso} · currículo ${prep.curriculoUsado}`;
  const detalhes = linhasDosDetalhes(prep);
  const nLivres = (prep.livresNovas || []).length;

  return (
    <section className={`${s.painel} ${extra}`} aria-labelledby="importar-titulo">
      <div className={s.cabeca}>
        <span className={s.kicker}>Histórico lido</span>
        <h2 id="importar-titulo" className={s.titulo}>
          Confira antes de marcar
        </h2>
      </div>

      {trocar ? (
        <div className={s.caixaInfo}>
          <strong>Este histórico é de {curriculoTexto}.</strong> Você estava em {nomeCursoAtual}. Ao marcar, o site troca
          para ele (o que você marcou antes fica guardado).
        </div>
      ) : (
        <div className={s.caixaOk}>
          {curriculoTexto}
          {prep.cursoAtual && <span className={s.bloco}>É o mesmo curso que você escolheu.</span>}
        </div>
      )}

      {prep.escolha.situacao === "falta" && (
        <div className={s.caixaAviso}>
          <strong>
            Infelizmente, ainda não temos o currículo {prep.curriculoAluno} de {prep.nomeCurso}
          </strong>
          <span>
            Mas não se preocupe: dá para usar o {prep.curriculoUsado}. As matérias com o mesmo código vão ser marcadas;
            algumas podem não bater com o seu.
          </span>
          <span>
            Se quiser ajudar, baixe o PDF do seu currículo no{" "}
            <a href={LINK_CAGR} target="_blank" rel="noreferrer">
              CAGR
            </a>
            , em <strong>Currículo do Curso</strong>, e mande para{" "}
            <a
              href={mailtoCurriculo(itemCurso, { desc: prep.escolha.faixa })}
              onClick={() => rastreio.registrar(EVENTOS.CURRICULO_PEDIDO, { curso: itemCurso && itemCurso.id, faixa: prep.escolha.faixa })}
            >
              {EMAIL_CONTATO}
            </a>
            .
          </span>
        </div>
      )}
      {prep.escolha.situacao === "incompleto" && (
        <div className={s.caixaAviso}>
          <strong>O currículo {prep.curriculoAluno} ainda está incompleto no CAGR</strong>
          <span>Por enquanto, o site usa o {prep.curriculoUsado}. Algumas matérias podem não bater com o seu.</span>
        </div>
      )}

      {novas <= 0 && !trocar && total > 0 ? (
        <div className={s.numero}>
          <span className={s.numeroGrande}>Nada novo</span>
          <span>
            {total === 1 ? "A matéria deste histórico já está marcada." : `As ${total} matérias deste histórico já estão marcadas.`}
          </span>
        </div>
      ) : (
        <div className={s.numero}>
          <span className={s.numeroGrande}>
            {total} {total === 1 ? "matéria" : "matérias"}
          </span>
          <span>{total === 1 ? "vai ficar marcada como feita" : "vão ficar marcadas como feitas"}</span>
        </div>
      )}

      {total > 0 && (
        <>
          <ul className={s.itens}>
            {prep.direto > 0 && <li>{prep.direto} aprovadas, com o mesmo código do seu currículo</li>}
            {prep.porEquivalencia.length > 0 && (
              <li>
                {prep.porEquivalencia.length} por equivalência (ex.: <strong>{exEq.por.join(" e ")}</strong>{" "}
                {exEq.por.length > 1 ? "valem" : "vale"} pela {exEq.id})
              </li>
            )}
            {prep.jaMarcadas > 0 && <li>{prep.jaMarcadas} você já tinha marcado</li>}
            {nLivres > 0 && (
              <li data-item-livres>
                + {nLivres} de outros cursos, que {nLivres === 1 ? "entra" : "entram"} como optativa
              </li>
            )}
          </ul>
          <button type="button" className={s.linkSolto} aria-expanded={verLista} onClick={() => setVerLista(!verLista)}>
            {verLista ? "Esconder a lista" : "Ver quais são"}
          </button>
          {verLista && (
            <ul className={s.lista}>
              {prep.materias.map((m) => (
                <li key={m.id}>
                  <strong>{m.id}</strong> {m.nome}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {prep.conferir.length > 0 && (
        <div className={s.caixaAviso}>
          <strong>{prep.conferir.length === 1 ? "Confira esta" : "Confira estas"}</strong>
          {prep.conferir.map((m) => (
            <label key={m.codigo} className={s.opcao}>
              <input type="checkbox" checked={escolhidas.includes(m.codigo)} onChange={() => imp.alternar(m.codigo)} />
              <span>
                <strong>{m.codigo}</strong> {m.nome}. O CAGR marca como {m.marca ? `"${m.marca}"` : "sem nota"} (
                {m.significado}). Marque se ela já conta para você.
              </span>
            </label>
          ))}
        </div>
      )}

      {prep.bate === false && !prep.horasExplicadas && (
        <div className={s.caixaAviso} data-aviso-horas>
          <strong>Pode ter faltado alguma matéria</strong>
          <span>Depois de marcar, passe pelo Histórico: se alguma que você já fez estiver desmarcada, é só marcar à mão.</span>
          <a href={`mailto:${EMAIL_CONTATO}?subject=${encodeURIComponent("PlanGrad - importação do histórico")}`}>Avisar o PlanGrad sobre isso</a>
        </div>
      )}

      {detalhes.length > 0 && (
        <div className={s.detalhes}>
          <button type="button" className={s.linkDetalhes} aria-expanded={verDetalhes} onClick={() => setVerDetalhes(!verDetalhes)} data-detalhes-leitura>
            <span className={`${s.seta} ${verDetalhes ? s.setaAberta : ""}`} aria-hidden="true">
              ›
            </span>
            Detalhes da leitura
          </button>
          {verDetalhes && (
            <div className={s.caixaDetalhes}>
              {detalhes.map((l) =>
                l.ok ? (
                  <p key={l.chave} className={s.confere}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                    <span>{l.texto}</span>
                  </p>
                ) : (
                  <p key={l.chave} className={s.linhaDetalhe} data-detalhe={l.chave}>
                    <strong>{l.titulo}</strong> {l.texto}
                  </p>
                )
              )}
            </div>
          )}
        </div>
      )}

      <p className={s.nota}>Nada do que você já marcou é desmarcado. O PDF é lido só no seu aparelho.</p>

      <div className={s.botoes}>
        <button type="button" className={s.principal} disabled={novas <= 0 && !trocar && nLivres === 0} onClick={imp.aplicar}>
          {novas <= 0 && !trocar && nLivres === 0
            ? "Tudo já está marcado"
            : novas <= 0 && !trocar
            ? `Marcar ${nLivres === 1 ? "a optativa de outro curso" : `as ${nLivres} optativas de outros cursos`}`
            : trocar
            ? total > 0
              ? `Trocar de curso e marcar ${total}`
              : "Trocar de curso"
            : `Marcar ${total} ${total === 1 ? "matéria" : "matérias"}`}
        </button>
        <button type="button" className={s.secundario} onClick={imp.cancelar}>
          Cancelar
        </button>
      </div>
    </section>
  );
}

// Lendo, erro ou conferência. Nada quando parado. `embutido`: dentro de outro
// cartão (página inicial), sem a sombra e a margem de cartão próprio.
export function PainelImportacao({ imp, nomeCursoAtual, embutido = false }) {
  const extra = embutido ? s.embutido : "";
  if (imp.fase === "lendo")
    return (
      <section role="status" className={`${s.painel} ${extra}`}>
        <span className={s.texto}>Lendo o seu histórico…</span>
      </section>
    );
  if (imp.fase === "erro") return <Erro imp={imp} extra={extra} />;
  if (imp.fase === "conferir") return <Conferir imp={imp} nomeCursoAtual={nomeCursoAtual} extra={extra} />;
  return null;
}
