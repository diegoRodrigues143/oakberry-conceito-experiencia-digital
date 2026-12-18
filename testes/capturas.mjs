// Capturas para o portfólio: node testes/capturas.mjs  (com o site rodando; PORTA=3000 por padrão)
// Salva em docs/capturas: desktop 1440×900 e celular 390×844.
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const base = process.env.URL_BASE ?? `http://localhost:${process.env.PORTA ?? 3000}`;
const pasta = fileURLToPath(new URL("../docs/capturas/", import.meta.url));
mkdirSync(pasta, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });

async function tirar(nome, url, { largura = 1440, rolar = 0, antes } = {}) {
  const movel = largura < 700;
  const ctx = await b.newContext({ viewport: { width: largura, height: movel ? 844 : 900 }, isMobile: movel, hasTouch: movel, deviceScaleFactor: movel ? 2 : 1, locale: "pt-BR" });
  await ctx.addInitScript(() => sessionStorage.setItem("oak-abertura", "1"));
  const p = await ctx.newPage();
  await p.goto(base + url, { waitUntil: "networkidle" });
  if (antes) await antes(p);
  if (rolar) { await p.evaluate((y) => window.scrollTo(0, y), rolar); }
  await p.waitForTimeout(2200);
  await p.screenshot({ path: pasta + nome + ".jpg", type: "jpeg", quality: 82 });
  await ctx.close();
  console.log("ok ", nome);
}

const montar = async (p) => {
  for (const t of ["Banana", "Morango", "Granola", "Mirtilo"]) await p.getByRole("button", { name: new RegExp(`^${t},`) }).click();
};

await tirar("01-home", "/");
await tirar("02-tamanhos", "/", { antes: (p) => p.evaluate(() => { const s = document.querySelectorAll("section")[2]; window.scrollTo(0, s.offsetTop + s.offsetHeight * 0.6); }) });
await tirar("03-origem", "/", { antes: (p) => p.evaluate(() => { const o = document.getElementById("origem"); window.scrollTo(0, o.offsetTop + o.offsetHeight * 0.4); }) });
await tirar("04-cardapio", "/cardapio", { rolar: 380 });
await tirar("05-produto", "/produto/founders");
await tirar("06-monte", "/monte-seu-oak", { rolar: 160, antes: montar });
await tirar("07-marca", "/marca");
await tirar("08-celular-home", "/", { largura: 390 });
await tirar("09-celular-monte", "/monte-seu-oak", { largura: 390, antes: async (p) => { await montar(p); await p.evaluate(() => window.scrollTo(0, 900)); } });
await b.close();
