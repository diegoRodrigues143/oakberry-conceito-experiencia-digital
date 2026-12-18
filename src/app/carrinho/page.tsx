"use client";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import { chave, useTotais, usePronto } from "@/store/carrinho";
import { LinhaCarrinho, CarrinhoVazio } from "@/components/carrinho";
import { Preco, Titulo } from "@/components/movimento";
import { IconeSeta } from "@/components/marca";

export default function Carrinho() {
  const pronto = usePronto();
  const { itens, subtotal, unidades } = useTotais();
  return (
    <div className="abaixo pagina pb-10">
      <Titulo como="h1" imediato texto="Carrinho." className="titulo text-[clamp(3.4rem,10vw,9rem)] text-uva" />
      {!pronto ? <div className="h-64" /> : itens.length === 0 ? <CarrinhoVazio /> : (
        <div className="mt-10 grid gap-12 *:min-w-0 lg:grid-cols-[1.4fr_1fr]">
          <ul className="divide-y-2 divide-uva/10 border-y-2 border-uva/10">
            <AnimatePresence initial={false}>{itens.map((i) => <LinhaCarrinho key={chave(i)} item={i} grande />)}</AnimatePresence>
          </ul>
          <aside className="h-fit rounded-[2rem] bg-uva p-7 text-creme lg:sticky lg:top-28">
            <p className="titulo text-3xl">Resumo</p>
            <dl className="mt-6 space-y-3">
              <div className="flex justify-between"><dt className="text-lilas">Itens</dt><dd className="tabular-nums">{unidades}</dd></div>
              <div className="flex justify-between"><dt className="text-lilas">Subtotal</dt><dd><Preco valor={subtotal} /></dd></div>
              <div className="flex justify-between"><dt className="text-lilas">Entrega</dt><dd className="text-sm">no checkout</dd></div>
            </dl>
            <div className="mt-6 flex items-baseline justify-between border-t border-creme/15 pt-5">
              <span>Total parcial</span><Preco valor={subtotal} className="titulo text-4xl text-sol" />
            </div>
            <Link href="/checkout" className="botao mt-7 w-full">Ir para o checkout <IconeSeta /></Link>
            <Link href="/cardapio" className="mt-4 block text-center text-sm font-semibold text-creme/80 underline underline-offset-2 hover:text-creme">Continuar escolhendo</Link>
            <p className="mt-6 text-xs leading-relaxed text-lilas">Conceito demonstrativo: nenhum pedido é enviado a uma loja e nada é cobrado.</p>
          </aside>
        </div>
      )}
    </div>
  );
}
