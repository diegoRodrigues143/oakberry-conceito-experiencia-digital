"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { TAMANHOS, TOPPINGS, tamanhoDe, toppingDe, precoDe, reais, type TamanhoId, type ToppingId } from "@/dados/cardapio";
import { MONTE, useCarrinho, useUI } from "@/store/carrinho";
import { ArteTopping, Copo } from "./arte";
import { IconeCheck } from "./marca";
import { MOLA, Preco, Titulo, useReducedMotion } from "./movimento";

const SUGESTOES: { nome: string; toppings: ToppingId[] }[] = [
  { nome: "Clássico", toppings: ["banana", "granola", "mel"] },
  { nome: "Proteico", toppings: ["whey", "amendoim", "banana", "granola"] },
  { nome: "Tropical", toppings: ["manga", "kiwi", "coco"] },
  { nome: "Vermelho", toppings: ["morango", "mirtilo", "granola", "leite-po"] },
];

// pseudoaleatório estável por texto (mesma posição a cada render, no servidor e no navegador)
function semente(t: string) { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }

/** Posições das peças: cada topping ocupa um setor do copo (vista de cima). */
function arranjo(sel: ToppingId[]) {
  const n = sel.length;
  return sel.flatMap((id, i) => {
    const r = semente(id);
    const copias = ["mirtilo", "chia", "nibs", "coco", "leite-po"].includes(id) ? 8 : ["mel", "amendoim", "pistache", "whey"].includes(id) ? 3 : 5;
    const centro = -90 + ((i + 0.5) * 360) / n;
    const abertura = Math.min(360 / n, 120) * 0.62;
    return Array.from({ length: copias }, (_, k) => {
      const ang = ((centro + (r() - 0.5) * abertura) * Math.PI) / 180;
      const raio = n === 1 ? 0.12 + r() * 0.5 : 0.3 + r() * 0.42;
      return { chave: `${id}-${k}`, id, x: Math.cos(ang) * raio, y: Math.sin(ang) * raio, giro: r() * 120 - 60, escala: 0.8 + r() * 0.45, ordem: k };
    });
  });
}

function useLargura<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [l, setL] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setL(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, l] as const;
}

export function MonteSeuOak() {
  const [tamanho, setTamanho] = useState<TamanhoId>("classic");
  const [sel, setSel] = useState<ToppingId[]>([]);
  const [feito, setFeito] = useState(false);
  const contador = useAnimationControls();
  const copoRef = useRef<HTMLDivElement>(null);
  const adicionar = useCarrinho((s) => s.adicionar);
  const { voar, abrir } = useUI();
  const t = tamanhoDe(tamanho)!;
  const preco = precoDe(undefined, tamanho, sel);

  // ?tamanho=works vindo da home
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("tamanho");
    if (q && tamanhoDe(q)) queueMicrotask(() => setTamanho(q as TamanhoId));
  }, []);

  const recusar = () => void contador.start({ x: [0, -10, 10, -6, 6, 0], transition: { duration: 0.45 } });
  const alternar = (id: ToppingId) => {
    setFeito(false);
    if (sel.includes(id)) return setSel(sel.filter((x) => x !== id));
    if (sel.length >= t.toppings) return recusar();
    setSel([...sel, id]);
  };
  const trocarTamanho = (id: TamanhoId) => {
    setTamanho(id);
    const lim = tamanhoDe(id)!.toppings;
    if (sel.length > lim) setSel(sel.slice(0, lim));
  };
  const surpresa = () => {
    const todos = [...TOPPINGS].sort(() => Math.random() - 0.5).slice(0, Math.max(2, t.toppings - 1)).map((x) => x.id);
    setSel([]);
    todos.forEach((id, i) => setTimeout(() => setSel((s) => (s.includes(id) || s.length >= t.toppings ? s : [...s, id])), 160 * (i + 1)));
  };
  const finalizar = () => {
    adicionar({ produtoId: MONTE, tamanho, toppings: sel, quantidade: 1 });
    const r = copoRef.current?.getBoundingClientRect();
    if (r) voar("copo", r);
    setFeito(true);
  };

  return (
    <div className="abaixo pagina pb-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Titulo como="h1" imediato texto={"Monte\nseu OAK."} className="titulo text-[clamp(3.4rem,10vw,9rem)] text-uva" />
        <p className="max-w-sm pb-3 text-lg text-noite/75">Escolha o copo, depois os toppings. Cada um cai no copo na hora em que você escolhe.</p>
      </div>

      <div className="mt-12 grid gap-10 *:min-w-0 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        {/* Copo visto de cima */}
        <div className="sticky top-14 z-20 -mx-5 flex items-center gap-4 bg-creme/90 px-5 py-3 backdrop-blur-md md:-mx-10 md:px-10 lg:top-28 lg:mx-0 lg:block lg:self-start lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <div ref={copoRef} className="w-36 shrink-0 sm:w-44 lg:w-auto"><CopoDeCima sel={sel} /></div>
          <div className="text-left lg:mt-6 lg:text-center">
            <p className="titulo text-xl text-uva lg:text-2xl">{t.nome} · {t.ml} ml</p>
            <p className="mt-1 text-sm text-noite/70 lg:text-base">{sel.length ? sel.map((id) => toppingDe(id)?.nome).join(" · ") : "Só açaí, por enquanto."}</p>
          </div>
        </div>

        <div className="space-y-12">
          <fieldset>
            <legend className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-uva text-sm font-bold text-creme">1</span><span className="titulo text-3xl text-uva">O copo</span></legend>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {TAMANHOS.map((x) => {
                const ativo = tamanho === x.id;
                return (
                  <label key={x.id} className={`relative flex cursor-pointer flex-col items-center rounded-3xl border-2 p-4 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-sol ${ativo ? "border-uva bg-sol/25" : "border-uva/15 hover:border-uva/40"}`}>
                    <input type="radio" name="tamanho" value={x.id} checked={ativo} onChange={() => trocarTamanho(x.id)} className="sr-only" />
                    <span className="flex h-20 items-end">
                      <motion.span className="block h-20 origin-bottom" animate={{ scale: (x.ml / 720) * 0.75 + 0.25, rotate: ativo ? -6 : 0, y: ativo ? -4 : 0 }} transition={MOLA}>
                        <Copo className="h-full" faixa={ativo ? "#F7B733" : "#B89BCB"} />
                      </motion.span>
                    </span>
                    <span className="titulo mt-3 text-xl text-uva">{x.nome}</span>
                    <span className="text-sm font-semibold text-noite/70">{x.ml} ml · {reais(x.preco)}</span>
                    <span className="text-xs text-noite/60">até {x.toppings} toppings</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div role="group" aria-labelledby="titulo-toppings">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-uva text-sm font-bold text-creme">2</span><span id="titulo-toppings" className="titulo text-3xl text-uva">Os toppings</span></p>
              <motion.p animate={contador} className="flex items-center gap-2 font-semibold text-uva" aria-live="polite">
                <span className="flex gap-1" aria-hidden>{Array.from({ length: t.toppings }, (_, i) => (
                  <motion.span key={i} className="size-2.5 rounded-full" animate={{ backgroundColor: i < sel.length ? "#4A1F60" : "rgba(74,31,96,0.18)", scale: i === sel.length - 1 ? [1, 1.6, 1] : 1 }} />
                ))}</span>
                {sel.length} de {t.toppings}
              </motion.p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="self-center text-sm text-noite/65">Sugestões:</span>
              {SUGESTOES.map((s) => (
                <button key={s.nome} type="button" onClick={() => { setFeito(false); setSel(s.toppings.slice(0, t.toppings)); }} className="rounded-full border-2 border-uva/20 px-4 py-1.5 text-sm font-semibold text-uva transition-colors hover:border-uva hover:bg-uva hover:text-creme">{s.nome}</button>
              ))}
              <button type="button" onClick={surpresa} className="rounded-full bg-sol px-4 py-1.5 text-sm font-bold text-noite transition-transform hover:-rotate-2 active:scale-95">Surpreenda-me</button>
              {sel.length > 0 && <button type="button" onClick={() => { setSel([]); setFeito(false); }} className="px-3 py-1.5 text-sm font-semibold text-noite/65 underline underline-offset-2 hover:text-erro">Limpar</button>}
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {TOPPINGS.map((x) => {
                const ativo = sel.includes(x.id);
                const cheio = !ativo && sel.length >= t.toppings;
                return (
                  <li key={x.id}>
                    <motion.button type="button" onClick={() => alternar(x.id)} aria-pressed={ativo} whileTap={{ scale: 0.94 }}
                      className={`group flex w-full items-center gap-3 rounded-2xl border-2 p-2.5 pr-3 text-left transition-colors ${ativo ? "border-uva bg-uva text-creme" : "border-uva/12 bg-white/60 hover:border-uva/40"} ${cheio ? "opacity-45" : ""}`}
                      aria-label={`${x.nome}${x.preco ? `, mais ${reais(x.preco)}` : ", incluso"}${cheio ? ", limite do copo atingido" : ""}`}>
                      <motion.span className="grid size-11 shrink-0 place-items-center rounded-xl" style={{ background: ativo ? "rgba(245,238,224,0.14)" : `color-mix(in oklab, ${x.cor} 22%, white)` }}
                        animate={{ rotate: ativo ? [0, -14, 10, 0] : 0 }} transition={{ duration: 0.5 }}>
                        <ArteTopping id={x.id} tamanho={32} />
                      </motion.span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold">{x.nome}</span>
                        <span className={`text-xs ${ativo ? "text-creme/75" : "text-noite/60"}`}>{x.preco ? `+ ${reais(x.preco)}` : "incluso"}</span>
                      </span>
                      <AnimatePresence>{ativo && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={MOLA}><IconeCheck width={18} /></motion.span>}</AnimatePresence>
                    </motion.button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-[2rem] bg-uva p-6 text-creme md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-sol text-sm font-bold text-noite">3</span><span className="titulo text-3xl">Seu OAK</span></p>
                <p className="mt-3 text-sm text-lilas">{t.nome} {t.ml} ml {reais(t.preco)}{sel.filter((id) => toppingDe(id)!.preco).map((id) => ` · ${toppingDe(id)!.nome} + ${reais(toppingDe(id)!.preco)}`).join("")}</p>
              </div>
              <Preco valor={preco} className="titulo shrink-0 text-4xl text-sol" />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={finalizar} className="botao flex-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={feito ? "ok" : "add"} className="flex items-center gap-2" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }}>
                    {feito ? <><IconeCheck /> No carrinho! Montar outro?</> : "Adicionar ao carrinho"}
                  </motion.span>
                </AnimatePresence>
              </button>
              {feito && <button type="button" onClick={() => abrir("carrinho")} className="botao botao-linha text-creme">Ver carrinho</button>}
            </div>
            {sel.length === 0 && <p className="mt-3 text-sm text-lilas">Dá para pedir só o açaí, mas a graça está nos toppings.</p>}
          </div>
          <p className="text-sm text-noite/60">Limites de toppings por copo seguem o que aparece nos apps de delivery das lojas (varia por unidade). <Link href="/cardapio/bowls" className="font-semibold text-uva underline underline-offset-2">Prefere uma receita pronta?</Link></p>
        </div>
      </div>
    </div>
  );
}

/** O copo visto de cima: superfície de açaí com brilho; toppings caem do alto e ocupam setores. */
function CopoDeCima({ sel }: { sel: ToppingId[] }) {
  const [ref, largura] = useLargura<HTMLDivElement>();
  const reduzir = useReducedMotion();
  const pecas = useMemo(() => arranjo(sel), [sel]);
  const R = largura * 0.36; // raio útil da superfície
  const peca = Math.round(largura * 0.12);
  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[30rem]" role="img" aria-label={`Copo visto de cima com ${sel.length ? sel.map((id) => toppingDe(id)?.nome).join(", ") : "só açaí"}`}>
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <radialGradient id="acai-sup" cx="42%" cy="38%" r="70%"><stop offset="0" stopColor="#5B2A73" /><stop offset="0.55" stopColor="#3A1650" /><stop offset="1" stopColor="#240931" /></radialGradient>
        </defs>
        <circle cx="200" cy="208" r="196" fill="#240931" opacity="0.12" />
        <circle cx="200" cy="200" r="192" fill="#4A1F60" />
        <path d="M200 8a192 192 0 0 1 0 384" fill="none" stroke="#F7B733" strokeWidth="10" strokeDasharray="22 14" opacity="0.9" />
        <circle cx="200" cy="200" r="172" fill="#F5EEE0" />
        <circle cx="200" cy="200" r="164" fill="url(#acai-sup)" />
        <path d="M200 200c0-14 20-18 30-6 14 16 2 44-24 46-34 2-56-30-46-62 12-40 62-56 98-32 40 26 44 86 8 118" stroke="#6B3A86" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.5" />
      </svg>
      {largura > 0 && (
        <AnimatePresence>
          {pecas.map((p) => (
            <motion.div key={p.chave} className="absolute left-1/2 top-1/2" style={{ marginLeft: -peca / 2, marginTop: -peca / 2 }}
              initial={reduzir ? false : { x: p.x * R, y: p.y * R - largura * 0.7, scale: 1.8, opacity: 0, rotate: p.giro - 90 }}
              animate={{ x: p.x * R, y: p.y * R, scale: p.escala, opacity: 1, rotate: p.giro }}
              exit={{ scale: 0, opacity: 0, transition: { duration: 0.25 } }}
              transition={{ type: "spring", stiffness: 300, damping: 17, delay: p.ordem * 0.05 }}>
              <div style={{ filter: "drop-shadow(0 6px 5px rgb(20 4 30 / 0.45))" }}><ArteTopping id={p.id} tamanho={peca} /></div>
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}
