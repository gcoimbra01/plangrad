// Lê os pedaços de texto (com posição) de um PDF, no próprio navegador: o
// arquivo do aluno não sai do aparelho. O pdf.js (~0,5 MB + o worker) só é
// baixado quando alguém usa a importação, para não pesar o site para os outros.
// A interpretação do histórico fica em src/historico.js (lógica pura).
import { itensDoPdfjs } from "./historico";

export async function lerItensDoPdf(arquivo) {
  // Gancho para os testes jsdom, que não rodam o pdf.js
  if (typeof window !== "undefined" && typeof window.__plangradLerPdfTeste === "function") {
    return window.__plangradLerPdfTeste(arquivo);
  }
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
    import.meta.url
  ).toString();
  const dados = new Uint8Array(await arquivo.arrayBuffer());
  const tarefa = pdfjs.getDocument({ data: dados });
  const doc = await tarefa.promise;
  const itens = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const pagina = await doc.getPage(p);
    const { height } = pagina.getViewport({ scale: 1 });
    const conteudo = await pagina.getTextContent();
    itens.push(...itensDoPdfjs(conteudo.items, height, p));
  }
  await tarefa.destroy();
  return itens;
}
