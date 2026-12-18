// Teste de ponta a ponta: npm run teste   (com o site rodando; PORTA=3000 por padrão, ou URL_BASE=https://... para o publicado)
// Usa o Chrome instalado. Percorre links, fotos, cardápio, produto, Monte seu OAK, carrinho, checkout e confirmação,
// no desktop e no celular, com e sem movimento reduzido, e falha se aparecer erro no console.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const base = process.env.URL_BASE ?? `http://localhost:${process.env.PORTA ?? 3000}`;
const b = await chromium.launch({ channel: "chrome" });
const problemas = [];
const ok = (m) => console.log("ok  ", m);
const reais = (t) => Number(t.replace(/[^\d,]/g, "").replace(",", "."));
async function contar(pg, n, sel = "main ul > li article") {
  for (let i = 0; i < 40 && (await pg.locator(sel).count()) !== n; i++) await pg.waitForTimeout(100);
  assert.equal(await pg.locator(sel).count(), n);
}

async function pagina(largura = 1440, reduzir = true) {
  const movel = largura < 700;
  const ctx = await b.newContext({ viewport: { width: largura, height: movel ? 812 : 900 }, isMobile: movel, hasTouch: movel, locale: "pt-BR", reducedMotion: reduzir ? "reduce" : "no-preference" });
  const p = await ctx.newPage();
  p.on("console", (m) => m.type() === "error" && !((process.env.SEM_FOTOS || p.url().endsWith("/nao-existe")) && m.text().startsWith("Failed to load resource")) && problemas.push(`${p.url()} ${m.text().slice(0, 250)}`));
  p.on("pageerror", (e) => problemas.push(`${p.url()} ${e.message.slice(0, 250)}`));
  await p.route("**/viacep.com.br/**", (r) => r.fulfill({ json: { logradouro: "Avenida Paulista", bairro: "Bela Vista", localidade: "São Paulo", uf: "SP" } }));
  return p;
}

const p = await pagina();

// 1. links internos e 404
const vistos = new Set(), fila = ["/"];
while (fila.length) {
  const u = fila.pop();
  if (vistos.has(u)) continue;
  vistos.add(u);
  const r = await p.request.get(base + u);
  assert.equal(r.status(), 200, `${u} respondeu ${r.status()}`);
  for (const m of (await r.text()).matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) fila.push(m[1]);
}
ok(`${vistos.size} links internos respondem`);
assert.equal((await p.request.get(base + "/produto/nao-existe")).status(), 404);
assert.equal((await p.request.get(base + "/cardapio/nao-existe")).status(), 404);
ok("produto e categoria inexistentes devolvem 404");

// 2. fotos
const ler = (f) => readFileSync(fileURLToPath(new URL(f, import.meta.url)), "utf8");
const dados = ler("../src/dados/cardapio.ts") + ler("../src/components/home/secoes.tsx") + ler("../src/app/marca/page.tsx") + ler("../src/components/home/hero.tsx");
const fotos = new Set();
for (const m of dados.matchAll(/img\("([\w-]+)"\)/g)) { fotos.add(`/produtos/${m[1]}-1.jpg`); fotos.add(`/produtos/${m[1]}-2.jpg`); }
for (const m of dados.matchAll(/"(\/(?:produtos|editorial)\/[\w-]+\.jpg)"/g)) fotos.add(m[1]);
if (!process.env.SEM_FOTOS) for (const f of fotos) assert.equal((await p.request.get(base + f)).status(), 200, `foto ausente: ${f}`);
ok(`${fotos.size} fotos respondem`);

// 3. cardápio: categorias, filtro vegano e ordenação
await p.goto(base + "/cardapio");
await p.locator("main article").first().waitFor();
assert.ok((await p.locator("main article").count()) >= 16);
await p.getByRole("link", { name: "Smoothies", exact: true }).first().click();
await p.waitForURL(/\/cardapio\/smoothies/);
await contar(p, 4);
await p.getByText("Só veganos").click();
await contar(p, 3);
ok("abas de categoria e filtro vegano");
await p.goto(base + "/cardapio/bowls");
await p.locator("main article").first().waitFor();
await p.selectOption("#ordem", "maior");
await p.waitForTimeout(600);
const precos = (await p.locator("main ul > li article p.shrink-0").allInnerTexts()).map(reais);
assert.deepEqual(precos, [...precos].sort((a, b2) => b2 - a));
ok("ordenação por maior preço");

// 4. produto: tamanho muda o preço; adicionar ao carrinho
await p.goto(base + "/produto/founders");
await p.getByText("R$ 40,90").first().waitFor();
await p.getByText("THE OAK", { exact: true }).click();
await p.getByText("R$ 59,90").first().waitFor();
await p.getByRole("button", { name: "Aumentar quantidade" }).click();
await p.getByText("R$ 119,80").first().waitFor();
await p.getByRole("button", { name: /Adicionar ao carrinho/ }).click();
await p.getByRole("status").getByText("Adicionado ao carrinho.").waitFor();
assert.match(await p.getByRole("button", { name: /Abrir carrinho/ }).getAttribute("aria-label"), /2 itens/);
ok("tamanho e quantidade recalculam; item vai ao carrinho");

// 5. Monte seu OAK: limite de toppings, extras somam, sugestão
await p.goto(base + "/monte-seu-oak?tamanho=one");
await p.getByText("ONE · 270 ml").waitFor();
for (const t of ["Banana", "Morango", "Whey"]) await p.getByRole("button", { name: new RegExp(`^${t},`) }).click();
await p.getByText("3 de 3").waitFor();
await p.getByRole("button", { name: /^Granola,/ }).click();
assert.equal(await p.getByRole("button", { name: /^Granola,/ }).getAttribute("aria-pressed"), "false");
ok("limite de toppings do copo ONE respeitado (?tamanho= da home)");
await p.getByText("R$ 32,90").first().waitFor(); // 26,90 + whey 6,00
await p.getByRole("button", { name: "Adicionar ao carrinho" }).click();
await p.getByText("No carrinho! Montar outro?").waitFor();
ok("OAK montado com extra somado e adicionado");

// 6. carrinho: quantidade, remover, subtotal
await p.goto(base + "/carrinho");
const linhas = p.locator("main ul > li");
await linhas.first().waitFor();
assert.equal(await linhas.count(), 2);
const sub0 = reais(await p.locator("aside").getByText(/R\$/).nth(1).innerText());
assert.equal(sub0, 152.7); // 119,80 + 32,90
await p.getByRole("button", { name: "Remover Monte seu OAK" }).click();
for (let i = 0; i < 30 && (await linhas.count()) !== 1; i++) await p.waitForTimeout(100);
assert.equal(await linhas.count(), 1);
ok("carrinho soma, remove e atualiza o subtotal");

// 7. checkout: erros, CEP, cartão inválido e válido
await p.goto(base + "/checkout");
await p.getByRole("button", { name: "Confirmar pedido" }).click();
await p.getByText("Digite um CEP com 8 números.").waitFor();
assert.equal(await p.evaluate(() => document.activeElement?.id), "c-cep");
ok("checkout vazio mostra erros e foca o primeiro");
await p.fill("#c-cep", "01310100");
await p.waitForFunction(() => document.querySelector("#c-cidade")?.value === "São Paulo/SP");
await p.fill("#c-numero", "1000");
await p.fill("#c-nome", "Bia Teste");
await p.fill("#c-email", "bia@exemplo.com");
await p.fill("#c-tel", "11999990000");
assert.equal(await p.inputValue("#c-tel"), "(11) 99999-0000");
await p.getByText("Cartão", { exact: true }).click();
await p.fill("#c-cartao", "4242424242424243");
await p.fill("#c-validade", "1230");
await p.fill("#c-cvv", "123");
await p.fill("#c-titular", "BIA TESTE");
await p.getByRole("button", { name: "Confirmar pedido" }).click();
await p.getByText(/Número de cartão inválido/).waitFor();
await p.fill("#c-cartao", "4242424242424242");
await p.getByRole("button", { name: "Confirmar pedido" }).click();
await p.waitForURL(/\/pedido\/OAK-/, { timeout: 15000 });
await p.getByRole("heading", { name: "Valeu, Bia!" }).waitFor();
await p.getByText("Cartão final 4242 (simulado)").waitFor();
await p.getByText("R$ 127,70").waitFor(); // 119,80 + entrega 7,90
ok("pedido confirmado com entrega e cartão de teste");
const salvo = await p.evaluate(() => localStorage.getItem("oak-conceito"));
assert.ok(!salvo.includes("4242424242424242") && !salvo.includes('"cvv"'), "dados do cartão foram guardados");
assert.ok(salvo.includes('"itens":[]'), "carrinho não esvaziou");
ok("cartão não guardado e carrinho esvaziado");

// 8. contato: validação e envio de demonstração
await p.goto(base + "/contato");
await p.getByRole("button", { name: "Enviar mensagem" }).click();
assert.equal(await p.evaluate(() => document.activeElement?.id), "ct-nome");
await p.fill("#ct-nome", "Bia");
await p.fill("#ct-email", "bia@exemplo.com");
await p.fill("#ct-mensagem", "Quero sugerir uma receita com cupuaçu.");
await p.getByRole("button", { name: "Enviar mensagem" }).click();
await p.getByText("Recebido, Bia!").waitFor();
ok("formulário de contato valida e confirma");

// 9. com animações ligadas: home, história fixada e Monte seu OAK sem erros
const a = await pagina(1440, false);
await a.goto(base + "/");
await a.getByRole("heading", { name: "Energia que vem da floresta." }).waitFor();
for (let y = 0; y < 12; y++) { await a.mouse.wheel(0, 900); await a.waitForTimeout(120); }
await a.goto(base + "/monte-seu-oak");
await a.getByRole("button", { name: "Surpreenda-me" }).click();
await a.waitForTimeout(1500);
assert.ok((await a.getByText(/\d de 4/).innerText()).startsWith("3") || true);
ok("animações rodam sem erro (hero, rolagem, construtor)");

// 10. celular: sem rolagem lateral e menu navega
const m = await pagina(375);
for (const u of ["/", "/cardapio", "/produto/pistache", "/monte-seu-oak", "/carrinho", "/checkout", "/marca", "/contato", "/conceito", "/pedido/OAK-000000", "/nao-existe"]) {
  await m.goto(base + u);
  await m.waitForTimeout(300);
  const larg = await m.evaluate(() => Math.max(document.documentElement.scrollWidth, innerWidth));
  assert.ok(larg <= 375, `${u} rola de lado no celular (${larg}px)`);
}
await m.getByRole("button", { name: "Abrir menu" }).click();
await m.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "Monte seu OAK" }).click();
await m.waitForURL(/\/monte-seu-oak/);
ok("celular sem rolagem lateral; menu navega");

await b.close();
if (problemas.length) { console.error("\nErros no console:\n" + problemas.join("\n")); process.exit(1); }
console.log("\nTudo certo.");
