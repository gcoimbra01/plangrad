// Teste do ícone do site (favicon, ícone da tela inicial e manifest).
// Confere que o index.html aponta para arquivos que existem em public/,
// com os tamanhos certos, e que o ícone não depende de fonte nem de emoji.
// Sem dependências: lê os cabeçalhos do PNG e do ICO direto dos bytes.
// Uso: node scripts/teste_icones.js
const fs = require("fs");
const path = require("path");

const PUBLIC = path.join(__dirname, "..", "public");
const AZUL = "#1e3a8a";
const ROSA = "#ec4899";

let falhas = 0;
const ok = (cond, msg) => {
  console.log((cond ? "PASS" : "FAIL") + " - " + msg);
  if (!cond) falhas++;
};

const ler = (arq) => fs.readFileSync(path.join(PUBLIC, arq));
const existe = (arq) => fs.existsSync(path.join(PUBLIC, arq));
const semPublicUrl = (href) => href.replace("%PUBLIC_URL%", "").replace(/^\//, "");

// PNG: assinatura de 8 bytes, depois o bloco IHDR com largura e altura (big-endian)
function tamanhoPng(buf) {
  const assinatura = "89504e470d0a1a0a";
  if (buf.slice(0, 8).toString("hex") !== assinatura) return null;
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

// ICO: reservado (0), tipo (1), quantidade; cada entrada tem 16 bytes e a largura no 1º (0 = 256)
function tamanhosIco(buf) {
  if (buf.readUInt16LE(0) !== 0 || buf.readUInt16LE(2) !== 1) return null;
  const n = buf.readUInt16LE(4);
  const tamanhos = [];
  for (let i = 0; i < n; i++) {
    const w = buf[6 + i * 16] || 256;
    const h = buf[7 + i * 16] || 256;
    tamanhos.push(w + "x" + h);
  }
  return tamanhos;
}

// --- index.html ---
const html = ler("index.html").toString("utf8");
const links = [...html.matchAll(/<link\s+([^>]*?)>/g)].map((m) => {
  const atr = {};
  for (const a of m[1].matchAll(/([a-z-]+)="([^"]*)"/g)) atr[a[1]] = a[2];
  return atr;
});
const icones = links.filter((l) => l.rel === "icon");

ok(!html.includes("data:image/svg+xml"), "index.html: o ícone de emoji embutido saiu");
ok(icones.length === 2, "index.html: dois ícones (ICO de reserva e SVG)");
const ico = icones.find((l) => /\.ico$/.test(l.href));
const svgLink = icones.find((l) => /\.svg$/.test(l.href));
ok(ico && ico.sizes === "32x32", "index.html: ICO com sizes=\"32x32\" (assim o Chrome prefere o SVG)");
ok(svgLink && svgLink.type === "image/svg+xml", "index.html: SVG com type image/svg+xml");
const apple = links.find((l) => l.rel === "apple-touch-icon");
ok(!!apple, "index.html: ícone da tela inicial do iPhone");
const manifestLink = links.find((l) => l.rel === "manifest");
ok(!!manifestLink, "index.html: manifest ligado");
// Só os links de ícone e o manifest (o canonical aponta para o domínio oficial, não para public/)
const ehDoIcone = (l) => ["icon", "apple-touch-icon", "manifest"].includes(l.rel);
for (const l of links.filter((x) => x.href && ehDoIcone(x))) {
  ok(l.href.startsWith("%PUBLIC_URL%/"), "index.html: " + l.rel + " usa %PUBLIC_URL% (" + l.href + ")");
  ok(existe(semPublicUrl(l.href)), "index.html: " + l.rel + " aponta para arquivo que existe (" + semPublicUrl(l.href) + ")");
}

// --- favicon.svg ---
if (svgLink && existe(semPublicUrl(svgLink.href))) {
  const svg = ler(semPublicUrl(svgLink.href)).toString("utf8");
  ok(/viewBox="0 0 64 64"/.test(svg), "favicon.svg: viewBox 64×64");
  ok(svg.includes(AZUL), "favicon.svg: fundo azul-marinho do site");
  ok(svg.includes(ROSA), "favicon.svg: bloco rosa do miolo do P");
  ok(!/<text|<script|<image|font-family/i.test(svg), "favicon.svg: só formas (não depende de fonte, emoji ou imagem externa)");
  const blocos = (svg.match(/<rect /g) || []).length - 1; // menos o fundo
  ok(blocos === 12, "favicon.svg: grade 3×4 com 12 blocos (" + blocos + ")");
  ok(Buffer.byteLength(svg) < 2048, "favicon.svg: menos de 2 KB");
}

// --- favicon.ico ---
if (ico && existe(semPublicUrl(ico.href))) {
  const tamanhos = tamanhosIco(ler(semPublicUrl(ico.href)));
  ok(Array.isArray(tamanhos), "favicon.ico: cabeçalho de ICO válido");
  for (const t of ["16x16", "32x32", "48x48"]) ok(tamanhos && tamanhos.includes(t), "favicon.ico: tem " + t);
}

// --- ícone do iPhone ---
if (apple && existe(semPublicUrl(apple.href))) {
  const t = tamanhoPng(ler(semPublicUrl(apple.href)));
  ok(t && t.w === 180 && t.h === 180, "apple-touch-icon.png: PNG 180×180");
}

// --- manifest ---
if (manifestLink && existe(semPublicUrl(manifestLink.href))) {
  let m = null;
  try {
    m = JSON.parse(ler(semPublicUrl(manifestLink.href)).toString("utf8"));
  } catch (e) {
    m = null;
  }
  ok(!!m, "manifest: JSON válido");
  if (m) {
    ok(m.short_name === "PlanGrad", "manifest: nome curto PlanGrad");
    ok(m.start_url === "/", "manifest: abre na página inicial");
    ok(!("display" in m), "manifest: sem display (o site continua abrindo no navegador, não vira app)");
    const meta = (html.match(/<meta name="theme-color" content="([^"]+)"/) || [])[1];
    ok(m.theme_color === meta, "manifest: theme_color igual ao do index.html (" + meta + ")");
    const icons = m.icons || [];
    ok(icons.some((i) => i.sizes === "192x192"), "manifest: ícone 192");
    ok(icons.some((i) => i.sizes === "512x512" && !i.purpose), "manifest: ícone 512 comum");
    ok(icons.some((i) => i.purpose === "maskable"), "manifest: ícone 512 para máscara do Android");
    for (const i of icons) {
      const arq = i.src.replace(/^\//, "");
      const t = existe(arq) ? tamanhoPng(ler(arq)) : null;
      ok(!!t, "manifest: " + arq + " existe e é PNG");
      ok(t && t.w + "x" + t.h === i.sizes, "manifest: " + arq + " tem o tamanho declarado (" + i.sizes + ")");
    }
  }
}

console.log(falhas === 0 ? "\nTODOS OS TESTES PASSARAM" : "\n" + falhas + " FALHAS");
process.exit(falhas === 0 ? 0 : 1);
