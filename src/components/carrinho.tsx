"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { produtoDe, tamanhoDe, toppingDe, reais } from "@/dados/cardapio";
import { MONTE, chave, precoItem, useCarrinho, useTotais, useUI, usePronto, type Item, MAX_POR_ITEM } from "@/store/carrinho";
import { Gaveta } from "./base";
import { ArteTopping, Copo } from "./arte";
import { IconeFechar, IconeLixo, IconeMais, IconeMenos } from "./marca";
import { Preco, CURVA, useReducedMotion } from "./movimento";

export function nomeItem(i: Item) {
  return i.produtoId === MONTE ? "Monte seu OAK" : produtoDe(i.produtoId)?.nome ?? "";
}
export function detalheItem(i: Item) {
  const t = tamanhoDe(i.tamanho ?? "");
  const p = produtoDe(i.produtoId);
  const partes = [t ? `${t.nome} ${t.ml} ml` : p?.medida];
  if (i.produtoId === MONTE) partes.push(i.toppings.map((x) => toppingDe(x)?.nome).join(", ") || "sem toppings");
  return partes.filter(Boolean).join(" · ");
}

export function Miniatura({ item, className = "" }: { item: Item; className?: string }) {
  if (item.produtoId === MONTE) {
    return (
      <div className={`relative grid place-items-center overflow-hidden bg-lilas/40 ${className}`}>
        <Copo className="h-[78%]" />
        <div className="absolute inset-x-0 top-[8%] flex justify-center -space-x-2">
          {item.toppings.slice(0, 4).map((t) => <ArteTopping key={t} id={t} tamanho={22} />)}
        </div>
      </div>
    );
  }
  const p = produtoDe(item.produtoId);
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: p?.cor }}>
      {p && <Image src={p.imagens[0]} alt="" fill sizes="96px" className="object-cover" />}
    </div>
  );
}

/** Uma linha do carrinho (gaveta e página): quantidade com mola e remoção que desliza. */
export function LinhaCarrinho({ item, grande = false }: { item: Item; grande?: boolean }) {
  const { quantidade, remover } = useCarrinho();
  const k = chave(item);
  const nome = nomeItem(item);
  return (
    <motion.li layout initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 80, transition: { duration: 0.3, ease: CURVA } }}
      transition={{ type: "spring", stiffness: 420, damping: 32 }} className="flex gap-4 py-5">
      <Miniatura item={item} className={`${grande ? "size-28" : "size-22"} shrink-0 rounded-2xl`} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="titulo text-[1.25rem] text-uva">{nome}</p>
            <p className="mt-1 text-sm text-noite/70">{detalheItem(item)}</p>
          </div>
          <Preco valor={precoItem(item) * item.quantidade} className="shrink-0 font-bold" />
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center rounded-full bg-uva/8 p-1" role="group" aria-label={`Quantidade de ${nome}`}>
            <button type="button" className="grid size-9 place-items-center rounded-full hover:bg-uva/10 disabled:opacity-30" disabled={item.quantidade <= 1} onClick={() => quantidade(k, item.quantidade - 1)} aria-label="Diminuir"><IconeMenos width={16} /></button>
            <span className="relative w-8 overflow-hidden text-center font-bold tabular-nums" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={item.quantidade} className="inline-block" initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0 }} transition={{ type: "spring", stiffness: 500, damping: 28 }}>{item.quantidade}</motion.span>
              </AnimatePresence>
            </span>
            <button type="button" className="grid size-9 place-items-center rounded-full hover:bg-uva/10 disabled:opacity-30" disabled={item.quantidade >= MAX_POR_ITEM} onClick={() => quantidade(k, item.quantidade + 1)} aria-label="Aumentar"><IconeMais width={16} /></button>
          </div>
          <button type="button" onClick={() => remover(k)} className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-noite/70 hover:bg-morango/10 hover:text-erro" aria-label={`Remover ${nome}`}>
            <IconeLixo width={16} /> Remover
          </button>
        </div>
      </div>
    </motion.li>
  );
}

export function CarrinhoVazio({ fechar }: { fechar?: () => void }) {
  return (
    <div className="flex flex-col items-center py-14 text-center">
      <motion.div initial={{ rotate: -8, y: -10 }} animate={{ rotate: [-8, 6, -8], y: [-10, 0, -10] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
        <Copo cheio={false} className="h-28" />
      </motion.div>
      <p className="titulo mt-6 text-3xl text-uva">Copo vazio.</p>
      <p className="mt-2 max-w-[18rem] text-noite/70">Ainda não tem nada aqui. Escolha uma receita ou monte o seu do zero.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/monte-seu-oak" onClick={fechar} className="botao">Monte seu OAK</Link>
        <Link href="/cardapio" onClick={fechar} className="botao botao-linha text-uva">Ver cardápio</Link>
      </div>
    </div>
  );
}

export function GavetaCarrinho() {
  const { painel, fechar } = useUI();
  const pronto = usePronto();
  const { itens, subtotal, unidades } = useTotais();
  return (
    <Gaveta aberta={painel === "carrinho"} fechar={fechar} tipo="gaveta" rotulo="Carrinho" className="bg-creme text-noite">
      <div className="flex h-full flex-col">
        <div className="relative bg-uva px-6 pb-8 pt-6 text-creme">
          <div className="flex items-center justify-between">
            <p className="titulo text-3xl">Seu pedido</p>
            <button type="button" onClick={fechar} className="grid size-11 place-items-center rounded-full bg-creme/10 hover:bg-creme/20" aria-label="Fechar carrinho"><IconeFechar /></button>
          </div>
          <p className="mt-1 text-sm text-lilas">{pronto ? `${unidades} ${unidades === 1 ? "item" : "itens"}` : "\u00a0"}</p>
          <svg className="absolute inset-x-0 -bottom-px h-4 w-full text-creme" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden><path d="M0 8V4l5-4 5 4 5-4 5 4 5-4 5 4 5-4 5 4 5-4 5 4 5-4 5 4 5-4 5 4 5-4 5 4 5-4 5 4 5-4 5 4v4Z" fill="currentColor" /></svg>
        </div>
        <div className="flex-1 overflow-y-auto px-6" data-lenis-prevent>
          {pronto && itens.length === 0 ? <CarrinhoVazio fechar={fechar} /> : (
            <ul className="divide-y divide-uva/10"><AnimatePresence initial={false}>{itens.map((i) => <LinhaCarrinho key={chave(i)} item={i} />)}</AnimatePresence></ul>
          )}
        </div>
        {itens.length > 0 && (
          <div className="border-t border-uva/10 px-6 pb-6 pt-5">
            <div className="flex items-baseline justify-between"><span className="text-noite/70">Subtotal</span><Preco valor={subtotal} className="titulo text-3xl text-uva" /></div>
            <p className="mt-1 text-xs text-noite/60">Entrega calculada no checkout. Pedido demonstrativo, nada é cobrado.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link href="/carrinho" onClick={fechar} className="botao botao-linha text-uva">Ver carrinho</Link>
              <Link href="/checkout" onClick={fechar} className="botao">Finalizar</Link>
            </div>
          </div>
        )}
      </div>
    </Gaveta>
  );
}

/** A foto do item voa em arco até o botão do carrinho. */
export function VooAoCarrinho() {
  const { voo, pousou } = useUI();
  const reduzir = useReducedMotion();
  if (!voo || reduzir) return null;
  const alvo = document.getElementById("alvo-carrinho")?.getBoundingClientRect();
  if (!alvo) return null;
  const t = 84;
  const x0 = voo.de.left + voo.de.width / 2 - t / 2;
  const y0 = voo.de.top + voo.de.height / 2 - t / 2;
  const dx = alvo.left + alvo.width / 2 - t / 2 - x0;
  // se o cabeçalho estiver escondido (rolando para baixo), mira onde o botão vai reaparecer
  const recuo = Math.min(0, document.querySelector("header")?.getBoundingClientRect().top ?? 0);
  const dy = alvo.top - recuo + alvo.height / 2 - t / 2 - y0;
  return (
    <motion.div key={voo.id} className="pointer-events-none fixed z-[70] overflow-hidden rounded-full shadow-2xl ring-4 ring-sol" style={{ left: x0, top: y0, width: t, height: t }}
      initial={{ x: 0, y: 0, scale: 1.4, opacity: 0 }}
      animate={{ x: [0, dx * 0.35, dx], y: [0, Math.min(0, dy) - 140, dy], scale: [1.4, 1, 0.3], opacity: [0, 1, 0.9] }}
      transition={{ duration: 0.85, ease: [0.5, 0, 0.3, 1], times: [0, 0.45, 1] }}
      onAnimationComplete={pousou}>
      {voo.src.startsWith("/") ? <Image src={voo.src} alt="" fill sizes="84px" className="object-cover" /> : <div className="grid size-full place-items-center bg-lilas"><Copo className="h-[80%]" /></div>}
    </motion.div>
  );
}

export { reais };
