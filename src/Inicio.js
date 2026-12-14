// --- ARQUIVO: src/Inicio.js ---
// Aba 0: escolher o curso é a primeira coisa da tela. O currículo sai de uma
// pergunta que todo aluno sabe responder ("quando você entrou?"), em botões
// com só as faixas que mudam algo (catálogo e regras em src/cursos.js).
import React, { useState } from "react";
import { CURSOS } from "./database";
import {
  CATALOGO,
  LINK_CAGR,
  EMAIL_CONTATO,
  faixasDoCurso,
  formatarCurriculo,
  itemDoCatalogo,
  itemDaChave,
  mailtoCurriculo,
} from "./cursos";
import { EVENTOS, rastreio } from "./rastreio";
import Cabecalho from "./Cabecalho";
import { useImportacao, ZonaImportar, PainelImportacao } from "./ImportarHistorico";
import { Folha } from "./FolhaGrade";
import { useIsMobile } from "./useMedia";
import { linhasDoResumo } from "./recomecar";
import s from "./Inicio.module.css";

const PASSOS = [
  ["Histórico", "marque as matérias que você já passou.", "#374151"],
  ["Planejar", "veja o que já pode cursar e monte o semestre.", "#db2777"],
  ["Grade", "encaixe os horários com as turmas reais.", "#059669"],
  ["Relatório", "baixe em PDF para levar na matrícula.", "#1e3a8a"],
];

// Como mandar um currículo que falta: o PDF do curso (não o histórico, que tem
// dados pessoais) para o e-mail do Gabriel. O endereço fica à vista porque o
// link mailto só funciona com um programa de e-mail configurado.
function PedidoCurriculo({ item, faixaDesc }) {
  return (
    <span>
      Se quiser ajudar, baixe o PDF do seu currículo no{" "}
      <a href={LINK_CAGR} target="_blank" rel="noreferrer">
        CAGR
      </a>
      , em <strong>Currículo do Curso</strong> (não é o seu histórico), e mande para{" "}
      <a
        href={mailtoCurriculo(item, { desc: faixaDesc })}
        onClick={() => rastreio.registrar(EVENTOS.CURRICULO_PEDIDO, { curso: item && item.id, faixa: faixaDesc })}
      >
        {EMAIL_CONTATO}
      </a>
      . Assim ele entra no site.
    </span>
  );
}

function Escolher({ cursoKey, onConfirmar, onCancelar, importar }) {
  const [selId, setSelId] = useState(() => {
    const item = cursoKey && itemDaChave(cursoKey);
    return item ? item.id : "";
  });
  const [faixaId, setFaixaId] = useState("");

  const item = itemDoCatalogo(selId);
  const faixas = faixasDoCurso(item, CURSOS);
  const perguntar = faixas.length > 1;
  const faixa = perguntar ? faixas.find((f) => f.id === faixaId) : faixas[0];
  const tipo = faixa ? faixa.tipo : "";
  const pronto = !!faixa && tipo !== "outros_cursos";
  const usarMesmo = tipo === "falta" || tipo === "incompleto";

  const escolherCurso = (id) => {
    setSelId(id);
    setFaixaId("");
  };

  const confirmar = () => {
    if (!pronto) return;
    onConfirmar({ key: faixa.key, situacao: tipo, faixa: perguntar ? faixa.desc : null });
  };

  return (
    <>
      <div className={s.campo}>
        <label htmlFor="inicio-curso" className={s.rotulo}>
          Qual é o seu curso?
        </label>
        <select
          id="inicio-curso"
          className={s.select}
          value={selId}
          onChange={(e) => escolherCurso(e.target.value)}
        >
          <option value="">Escolha o seu curso</option>
          {CATALOGO.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>
      </div>

      {perguntar && (
        <div className={s.campo} role="group" aria-labelledby="inicio-entrada">
          <div id="inicio-entrada" className={s.rotulo}>
            Quando você entrou no curso?
          </div>
          <div className={s.faixas}>
            {faixas.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={f.id === faixaId}
                className={f.id === faixaId ? `${s.faixa} ${s.faixaMarcada}` : s.faixa}
                onClick={() => setFaixaId(f.id)}
              >
                {f.rotulo}
              </button>
            ))}
          </div>
          <span className={s.ajuda}>
            Na dúvida, veja no{" "}
            <a href={LINK_CAGR} target="_blank" rel="noreferrer">
              CAGR
            </a>
            , em <strong>Currículo do Curso</strong>.
          </span>
        </div>
      )}

      {tipo === "ok" && (
        <div className={`${s.caixa} ${s.caixaOk}`} role="status">
          <strong>
            Seu currículo: {item.nome} · {formatarCurriculo(faixa.curriculo)}
          </strong>
          {perguntar && <span>É o de quem entrou {faixa.desc}.</span>}
        </div>
      )}

      {usarMesmo && (
        <div className={`${s.caixa} ${s.caixaAviso}`} role="status">
          {tipo === "falta" ? (
            <>
              <strong>Infelizmente, ainda não temos o currículo de quem entrou {faixa.desc}</strong>
              <span>
                Mas não se preocupe: dá para usar o {formatarCurriculo(faixa.curriculo)}. Só fique de olho,
                porque algumas matérias podem não bater com o seu.
              </span>
              <PedidoCurriculo item={item} faixaDesc={faixa.desc} />
            </>
          ) : (
            <>
              <strong>O currículo {formatarCurriculo(faixa.curriculoNovo)} ainda está incompleto no CAGR</strong>
              <span>
                Ele entra no site assim que o CAGR publicar completo. Por enquanto, dá para usar o{" "}
                {formatarCurriculo(faixa.curriculo)}.
              </span>
            </>
          )}
        </div>
      )}

      {tipo === "outros_cursos" && (
        <div className={`${s.caixa} ${s.caixaInfo}`} role="status">
          <strong>
            Antes de {formatarCurriculo(faixas[1] && faixas[1].curriculo)}, {item.nome} era{" "}
            {faixa.cursos.length} cursos. Qual é o seu?
          </strong>
          {faixa.cursos.map((id) => (
            <button key={id} type="button" className={s.alternativa} onClick={() => escolherCurso(id)}>
              {(itemDoCatalogo(id) || {}).nome}
            </button>
          ))}
        </div>
      )}

      <button type="button" className={s.principal} disabled={!pronto} onClick={confirmar}>
        {usarMesmo ? `Usar o ${formatarCurriculo(faixa.curriculo)} mesmo →` : "Começar pelo histórico →"}
      </button>
      {importar}
      {onCancelar && (
        <button type="button" className={s.link} onClick={onCancelar}>
          Cancelar e voltar para {itemDaChave(cursoKey) ? itemDaChave(cursoKey).nome : "o curso atual"}
        </button>
      )}
    </>
  );
}

// "Recomeçar do zero" (revisão do celular, etapa 4, 13/12/2026): confirmação
// numa folha que sobe de baixo, listando o que vai ser apagado. Só o curso
// atual; as preferências de horário ficam (opção A do Gabriel).
function FolhaRecomecar({ nomeCurso, resumo, onApagar, onFechar }) {
  const linhas = linhasDoResumo(resumo);
  const rodape = (
    <div className={s.botoesFolha}>
      <button type="button" className={s.cancelar} onClick={onFechar}>
        Cancelar
      </button>
      <button type="button" className={s.apagar} onClick={onApagar}>
        Apagar tudo
      </button>
    </div>
  );
  return (
    <Folha idTitulo="folha-recomecar-titulo" onFechar={onFechar} rodape={rodape} data-folha-recomecar>
      <h2 id="folha-recomecar-titulo" className={s.folhaTitulo}>
        Apagar tudo e recomeçar?
      </h2>
      <p className={s.folhaTexto}>
        Isso apaga o que está salvo neste navegador para <strong>{nomeCurso}</strong>
        {linhas.length > 0 ? ":" : "."}
      </p>
      {linhas.length > 0 && (
        <ul className={s.folhaLista}>
          {linhas.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      )}
      <p className={s.folhaNota}>Suas preferências de horário continuam valendo.</p>
      <p className={s.folhaAviso}>Não dá para desfazer.</p>
    </Folha>
  );
}

function Continuar({ cursoKey, escolha, feitas, noPlano, onContinuar, onTrocar, onRecomecar }) {
  const item = itemDaChave(cursoKey);
  const curso = CURSOS[cursoKey] || {};
  const situacao = escolha && escolha.situacao;
  const faixa = escolha && escolha.faixa;
  return (
    <>
      <div className={s.etiqueta}>Continuar de onde parou</div>
      <div className={s.cursoAtual}>
        <div className={s.cursoNome}>{item ? item.nome : curso.nome}</div>
        <div className={s.cursoDetalhe}>
          Currículo {formatarCurriculo(curso.curriculo)}
          {faixa ? ` · entrou ${faixa}` : ""}
        </div>
      </div>
      {(feitas > 0 || noPlano > 0) && (
        <div className={s.fichas}>
          {feitas > 0 && (
            <span className={s.ficha}>
              {feitas} {feitas === 1 ? "matéria feita" : "matérias feitas"}
            </span>
          )}
          {noPlano > 0 && <span className={`${s.ficha} ${s.fichaPlano}`}>{noPlano} no plano</span>}
        </div>
      )}
      {situacao === "falta" && (
        <div className={`${s.caixa} ${s.caixaAviso}`}>
          <span>
            Infelizmente, o seu currículo ainda não está no site: você está usando o{" "}
            {formatarCurriculo(curso.curriculo)}.
          </span>
          <PedidoCurriculo item={item} faixaDesc={faixa} />
        </div>
      )}
      {situacao === "incompleto" && (
        <div className={`${s.caixa} ${s.caixaAviso}`}>
          <span>
            O currículo novo ainda está incompleto no CAGR: você está usando o {formatarCurriculo(curso.curriculo)} por
            enquanto.
          </span>
        </div>
      )}
      <button type="button" className={s.principal} onClick={onContinuar}>
        Continuar →
      </button>
      {onRecomecar ? (
        <div className={s.lado}>
          <button type="button" className={s.secundario} onClick={onTrocar}>
            Trocar de curso
          </button>
          <button type="button" className={s.recomecar} onClick={onRecomecar} aria-haspopup="dialog">
            Recomeçar do zero
          </button>
        </div>
      ) : (
        <button type="button" className={s.secundario} onClick={onTrocar}>
          Trocar de curso
        </button>
      )}
    </>
  );
}

// cursoKey: curso em uso (null na primeira visita). escolha: o que foi salvo
// ({ situacao, faixa }). feitas/noPlano: contagens para o cartão "Continuar".
export default function Inicio({
  cursoKey,
  escolha,
  feitas = 0,
  noPlano = 0,
  onConfirmar,
  onContinuar,
  onImportar,
  feitasDe,
  lerResumo,
  onRecomecar,
}) {
  const [trocando, setTrocando] = useState(false);
  // Celular: "Recomeçar do zero" no cartão "Continuar" (o PC fica como está)
  const isMobile = useIsMobile();
  const [recomecar, setRecomecar] = useState(null); // resumo do que será apagado | null
  const escolhendo = !cursoKey || trocando;
  // Atalho opcional: importar o histórico do CAGR escolhe o curso sozinho
  const importacao = useImportacao({
    cursoAtual: cursoKey,
    feitasDe,
    onAplicar: (r) => {
      setTrocando(false);
      if (onImportar) onImportar(r);
    },
  });
  const importando = importacao.fase !== "parado";

  return (
    <div className={s.inicio}>
      <div className={s.hero}>
        <h2 className={s.heroTitulo}>Planeje sua matrícula na UFSC</h2>
        <p className={s.heroTexto}>
          Marque o que já cursou, veja o que pode pegar agora e monte a grade com as turmas reais do semestre.
        </p>
      </div>

      <section className={s.cartao} aria-label={escolhendo ? "Escolha o seu curso" : "Seu curso"}>
        {importando ? (
          <PainelImportacao imp={importacao} embutido nomeCursoAtual={cursoKey && itemDaChave(cursoKey) ? itemDaChave(cursoKey).nome : ""} />
        ) : escolhendo ? (
          <Escolher
            cursoKey={cursoKey}
            onConfirmar={(nova) => {
              setTrocando(false);
              onConfirmar(nova);
            }}
            onCancelar={cursoKey ? () => setTrocando(false) : null}
            importar={onImportar ? <ZonaImportar variante="inicio" onArquivo={importacao.ler} /> : null}
          />
        ) : (
          <Continuar
            cursoKey={cursoKey}
            escolha={escolha}
            feitas={feitas}
            noPlano={noPlano}
            onContinuar={onContinuar}
            onTrocar={() => setTrocando(true)}
            onRecomecar={isMobile && onRecomecar && lerResumo ? () => setRecomecar(lerResumo()) : null}
          />
        )}
      </section>
      {recomecar && (
        <FolhaRecomecar
          nomeCurso={itemDaChave(cursoKey) ? itemDaChave(cursoKey).nome : (CURSOS[cursoKey] || {}).nome}
          resumo={recomecar}
          onApagar={() => {
            setRecomecar(null);
            onRecomecar();
          }}
          onFechar={() => setRecomecar(null)}
        />
      )}

      <section className={s.passos}>
        <h3 className={s.passosTitulo}>Como funciona</h3>
        <ol className={s.lista}>
          {PASSOS.map(([titulo, texto, cor], i) => (
            <li key={titulo} className={s.passo} style={{ "--cor-passo": cor }}>
              <span className={s.numero} aria-hidden="true">
                {i + 1}
              </span>
              <span>
                <strong>{titulo}:</strong> {texto}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <footer className={s.rodape}>
        <p>
          Currículos do{" "}
          <a href="https://cagr.sistemas.ufsc.br/" target="_blank" rel="noreferrer">
            CAGR
          </a>{" "}
          e turmas do{" "}
          <a href="https://matrufsc.caravela.club/" target="_blank" rel="noreferrer">
            MatrUFSC
          </a>
          , atualizados em dez/2026. Sem vínculo oficial com a UFSC: na dúvida, confira no CAGR.
        </p>
        <p>Seus dados ficam só neste navegador.</p>
        <p>
          Feito por Gabriel Coimbra, estudante de Engenharia de Produção ·{" "}
          <a href="https://www.linkedin.com/in/gabrielcmbarreto/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>{" "}
          · <a href={`mailto:${EMAIL_CONTATO}`}>{EMAIL_CONTATO}</a>
        </p>
      </footer>
    </div>
  );
}

// Primeira visita: ainda não há curso, então não há Planejador. Mesma página,
// com as abas travadas até a escolha.
export function PaginaSemCurso({ onConfirmar, onImportar, feitasDe }) {
  return (
    <div className={s.pagina}>
      <div className={s.topo}>
        <Cabecalho titulo="PlanGrad" mode="detalhes" onAba={() => {}} habilitado={false} />
      </div>
      <Inicio cursoKey={null} onConfirmar={onConfirmar} onImportar={onImportar} feitasDe={feitasDe} />
    </div>
  );
}
