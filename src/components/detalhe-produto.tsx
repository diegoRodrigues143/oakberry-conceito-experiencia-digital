"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PRODUTOS, TAMANHOS, categoriaDe, precoDe, toppingDe, tamanhoDe, type Produto } from "@/dados/cardapio";
import { useCarrinho, useUI } from "@/store/carrinho";
import { ArteTopping, Copo } from "./arte";
import { IconeCheck, IconeMais, IconeMenos } from "./marca";
import { CURVA, MOLA, Preco, Titulo, useReducedMotion } from "./movimento";

export function DetalheProduto({ p }: { p: Produto }) {
  const [tamanho, setTamanho] = useState(p.tamanhos?.[0] ?? null);
  const [foto, setFoto] = useState(0);
  const [qtd, setQtd] = useState(1);
  const [adicionado, setAdicionado] = useState(0);
  const fotoRef = useRef<HTMLDivElement>(null);
  const adicionar = useCarrinho((s) => s.adicionar);
  const { voar, abrir } = useUI();
  const reduzir = useReducedMotion();
  const preco = precoDe(p, tamanho ?? undefined);
  const cat = categoriaDe(p.categoria)!;
  const irmaos = PRODUTOS.filter((x) => x.categoria === p.categoria && x.id !== p.id);

  const noCarrinho = () => {
    adicionar({ produtoId: p.id, tamanho, toppings: [], quantidade: qtd });
    const r = fotoRef.current?.getBoundingClientRect();
    if (r) voar(p.imagens[0], r);
    setAdicionado((n) => n + 1);
    setTimeout(() => setAdicionado(0), 2200);
  };

  return (
    <div className="relative">
      {/* Cor da receita se espalha a partir da foto ao chegar na página */}
      <motion.div aria-hidden className="absolute inset-x-0 -top-40 -z-10 h-[min(100svh,64rem)]" style={{ background: `linear-gradient(180deg, color-mix(in oklab, ${p.cor} 50%, #F5EEE0) 0%, color-mix(in oklab, ${p.cor} 28%, #F5EEE0) 60%, #F5EEE0 100%)` }}
        initial={reduzir ? false : { clipPath: "circle(0% at 30% 45%)" }} animate={{ clipPath: "circle(150% at 30% 45%)" }} transition={{ duration: 1.1, ease: CURVA }} />

      <div className="abaixo pagina grid gap-10 pb-16 *:min-w-0 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Galeria */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div ref={fotoRef} className="relative aspect-[4/5] overflow-hidden rounded-[2.2rem] bg-areia shadow-[0_40px_80px_-40px_rgb(36_9_49/0.55)]">
            <AnimatePresence initial={false}>
              <motion.div key={foto} className="absolute inset-0"
                initial={{ clipPath: "polygon(0% 100%, 100% 100%, 100% 112%, 90% 106%, 80% 112%, 70% 106%, 60% 112%, 50% 106%, 40% 112%, 30% 106%, 20% 112%, 10% 106%, 0% 112%)" }}
                animate={{ clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 90% -6%, 80% 0%, 70% -6%, 60% 0%, 50% -6%, 40% 0%, 30% -6%, 20% 0%, 10% -6%, 0% 0%)" }}
                transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}>
                <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.1, ease: CURVA }}>
                  <Image src={p.imagens[foto]} alt={foto === 0 ? `${p.nome}: ${p.resumo}` : `${p.nome} visto de cima`} fill preload={foto === 0} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
            {p.conceito && <span className="rotulo absolute left-5 top-5 rounded-full bg-creme/90 px-3 py-1.5 text-[0.64rem] text-uva">Receita conceito</span>}
          </div>
          <div className="mt-4 flex gap-3" role="group" aria-label="Fotos">
            {p.imagens.map((src, i) => (
              <button key={src} type="button" onClick={() => setFoto(i)} aria-pressed={foto === i} aria-label={i === 0 ? "Foto do produto" : "Foto vista de cima"}
                className={`relative size-20 overflow-hidden rounded-2xl transition-all ${foto === i ? "ring-4 ring-uva" : "opacity-70 hover:opacity-100"}`}>
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Informações */}
        <div>
          <nav aria-label="Trilha" className="text-sm font-semibold text-noite/70">
            <Link href="/cardapio" className="hover:text-uva">Cardápio</Link> <span aria-hidden>/</span> <Link href={`/cardapio/${cat.id}`} className="hover:text-uva">{cat.nome}</Link>
          </nav>
          <Titulo como="h1" imediato texto={p.nome} className="titulo mt-4 text-[clamp(3rem,6.5vw,5.8rem)] text-uva" />
          <p className="mt-4 text-xl text-noite/85">{p.resumo}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.selos.map((s) => <span key={s} className="rounded-full bg-creme/80 px-3 py-1.5 text-xs font-bold text-uva">{s}</span>)}
          </div>

          <Preco valor={preco * qtd} className="titulo mt-8 block text-5xl text-uva" />
          {qtd > 1 && <p className="text-sm text-noite/65">{qtd} × {preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>}

          {p.tamanhos && (
            <fieldset className="mt-8">
              <legend className="rotulo text-uva">Tamanho</legend>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                {p.tamanhos.map((id) => {
                  const t = tamanhoDe(id)!;
                  const ativo = tamanho === id;
                  const escala = t.ml / 720;
                  return (
                    <label key={id} className={`relative flex cursor-pointer flex-col sm:w-28 items-center rounded-3xl border-2 px-3 pb-3 pt-4 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-sol ${ativo ? "border-uva bg-creme" : "border-uva/15 bg-creme/50 hover:border-uva/40"}`}>
                      <input type="radio" name="tamanho" value={id} checked={ativo} onChange={() => setTamanho(id)} className="sr-only" />
                      <span className="flex h-16 items-end">
                        <motion.span className="block h-16 origin-bottom" animate={{ scale: ativo ? escala * 1.12 + 0.12 : escala * 0.9 + 0.1, rotate: ativo ? -6 : 0 }} transition={MOLA}>
                          <Copo className="h-full" faixa={ativo ? "#F7B733" : "#B89BCB"} />
                        </motion.span>
                      </span>
                      <span className="titulo mt-2 text-lg text-uva">{t.nome}</span>
                      <span className="text-xs font-semibold text-noite/65">{t.ml} ml</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}
          {p.medida && <p className="mt-8 font-semibold text-uva">{p.medida}</p>}

          {p.toppings.length > 0 && (
            <div className="mt-8">
              <p className="rotulo text-uva">{p.categoria === "smoothies" ? "Batido com" : "Vai por cima"}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.toppings.map((id, i) => (
                  <motion.li key={id} initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ...MOLA, delay: 0.4 + i * 0.07 }}
                    className="flex items-center gap-2 rounded-full bg-creme py-1.5 pl-1.5 pr-4 text-sm font-semibold">
                    <ArteTopping id={id} tamanho={28} /> {toppingDe(id)?.nome}
                  </motion.li>
                ))}
              </ul>
              {p.categoria === "bowls" && <p className="mt-3 text-sm text-noite/65">Receitas da casa têm toppings fixos. Quer trocar? <Link href="/monte-seu-oak" className="font-semibold text-uva underline underline-offset-2">Monte o seu</Link>.</p>}
            </div>
          )}

          <div className="sticky bottom-3 z-20 mt-10 flex gap-3 rounded-full bg-creme/90 p-2 shadow-[0_10px_40px_-10px_rgb(36_9_49/0.35)] backdrop-blur md:static md:bg-transparent md:p-0 md:shadow-none">
            <div className="flex items-center rounded-full bg-uva/10 p-1" role="group" aria-label="Quantidade">
              <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-uva/10 disabled:opacity-30" onClick={() => setQtd((q) => Math.max(1, q - 1))} disabled={qtd <= 1} aria-label="Diminuir quantidade"><IconeMenos /></button>
              <span className="w-8 text-center text-lg font-bold tabular-nums" aria-live="polite">{qtd}</span>
              <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-uva/10 disabled:opacity-30" onClick={() => setQtd((q) => Math.min(9, q + 1))} disabled={qtd >= 9} aria-label="Aumentar quantidade"><IconeMais /></button>
            </div>
            <BotaoAdicionar adicionado={adicionado > 0} onClick={noCarrinho} toppings={p.toppings.length ? p.toppings : ["acai", "folha", "acai"]} />
          </div>
          <AnimatePresence>
            {adicionado > 0 && (
              <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 text-sm font-semibold text-uva" role="status">
                Adicionado ao carrinho. <button type="button" onClick={() => abrir("carrinho")} className="underline underline-offset-2">Ver carrinho</button>
              </motion.p>
            )}
          </AnimatePresence>

          <div className="mt-12 divide-y-2 divide-uva/10 border-y-2 border-uva/10">
            <Sanfona titulo="Sobre" aberta><p>{p.descricao}</p></Sanfona>
            <Sanfona titulo="Base e selos"><p>Base de açaí orgânico, sem xarope de guaraná, sem corante e sem conservante. {p.selos.join(", ")}. Pode conter traços de amendoim, leite e castanhas.</p></Sanfona>
            <Sanfona titulo="Tamanhos e preços">
              <p>Valores de referência deste conceito, baseados em preços públicos de 2026 que variam por loja: {TAMANHOS.map((t) => `${t.nome} ${t.ml} ml`).join(" · ")}. Nenhum pedido é processado.</p>
            </Sanfona>
          </div>
        </div>
      </div>

      {irmaos.length > 0 && (
        <section className="pagina pt-10">
          <h2 className="titulo text-4xl text-uva md:text-5xl">Troque a receita.</h2>
          <ul className="mt-8 flex gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
            {irmaos.map((x, i) => (
              <motion.li key={x.id} initial={{ opacity: 0, y: -40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ ...MOLA, delay: i * 0.06 }} className="shrink-0">
                <Link href={`/produto/${x.id}`} className="group flex w-56 items-center gap-3 rounded-full p-2 pr-5 transition-colors hover:text-noite" style={{ background: `color-mix(in oklab, ${x.cor} 30%, #F5EEE0)` }}>
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-full"><Image src={x.imagens[0]} alt="" fill sizes="64px" className="object-cover transition-transform duration-500 group-hover:scale-110" /></span>
                  <span><span className="titulo block text-lg leading-tight text-uva">{x.nome}</span><span className="text-sm text-noite/70">{x.resumo}</span></span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function BotaoAdicionar({ adicionado, onClick, toppings }: { adicionado: boolean; onClick: () => void; toppings: string[] }) {
  return (
    <motion.button type="button" onClick={onClick} className="botao relative flex-1 overflow-visible" whileTap={{ scale: 0.95 }}>
      <AnimatePresence mode="wait" initial={false}>
        {adicionado ? (
          <motion.span key="ok" className="flex items-center gap-2" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}><IconeCheck /> Adicionado</motion.span>
        ) : (
          <motion.span key="add" className="flex items-center gap-2" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>Adicionar ao carrinho</motion.span>
        )}
      </AnimatePresence>
      {/* toppings saltam do botão */}
      <AnimatePresence>
        {adicionado && toppings.slice(0, 4).map((t, i) => (
          <motion.span key={`${t}${i}`} aria-hidden className="pointer-events-none absolute left-1/2 top-1/2" initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
            animate={{ x: (i - 1.5) * 46, y: [-10, -70, -40], scale: 1, opacity: [1, 1, 0], rotate: (i - 1.5) * 30 }} transition={{ duration: 0.9, ease: "easeOut" }}>
            <ArteTopping id={t} tamanho={30} />
          </motion.span>
        ))}
      </AnimatePresence>
    </motion.button>
  );
}

function Sanfona({ titulo, children, aberta = false }: { titulo: string; children: React.ReactNode; aberta?: boolean }) {
  const [a, setA] = useState(aberta);
  return (
    <div>
      <button type="button" onClick={() => setA(!a)} aria-expanded={a} className="flex w-full items-center justify-between py-5 text-left font-bold text-uva">
        {titulo}
        <motion.span animate={{ rotate: a ? 45 : 0 }} transition={MOLA}><IconeMais /></motion.span>
      </button>
      <AnimatePresence initial={false}>
        {a && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: CURVA }} className="overflow-hidden">
            <div className="pb-6 leading-relaxed text-noite/80">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { Sanfona };
