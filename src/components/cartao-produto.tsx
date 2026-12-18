"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { precoDe, reais, type Produto } from "@/dados/cardapio";
import { ArteTopping } from "./arte";

/** Cartão: no hover a cor da receita sobe em serra, a foto inclina e os toppings da receita caem em fila. */
export function CartaoProduto({ p, proporcao = "aspect-[4/5]", prioridade = false }: { p: Produto; proporcao?: string; prioridade?: boolean }) {
  const aPartir = p.tamanhos && p.tamanhos.length > 1;
  return (
    <motion.article initial="repouso" whileHover="foco" whileFocus="foco" className="group relative">
      <Link href={`/produto/${p.id}`} className="block rounded-[2rem] focus-visible:outline-offset-4">
        <div className={`relative ${proporcao} overflow-hidden rounded-[2rem] bg-areia`}>
          <div className="absolute inset-0 transition-[clip-path] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:polygon(0_100%,100%_100%,100%_112%,90%_106%,80%_112%,70%_106%,60%_112%,50%_106%,40%_112%,30%_106%,20%_112%,10%_106%,0_112%)] group-hover:[clip-path:polygon(0_100%,100%_100%,100%_0,90%_-6%,80%_0,70%_-6%,60%_0,50%_-6%,40%_0,30%_-6%,20%_0,10%_-6%,0_0)] group-focus-within:[clip-path:polygon(0_100%,100%_100%,100%_0,90%_-6%,80%_0,70%_-6%,60%_0,50%_-6%,40%_0,30%_-6%,20%_0,10%_-6%,0_0)]" style={{ background: p.cor }} />
          <motion.div className="absolute inset-0" variants={{ repouso: { scale: 1, rotate: 0 }, foco: { scale: 1.06, rotate: -1.5 } }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
            <Image src={p.imagens[0]} alt={`${p.nome}: ${p.resumo}`} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="object-cover" preload={prioridade} />
          </motion.div>
          {p.toppings.length > 0 && (
            <motion.div className="absolute inset-x-0 top-4 flex justify-center gap-1" variants={{ repouso: {}, foco: { transition: { staggerChildren: 0.05 } } }} aria-hidden>
              {p.toppings.slice(0, 4).map((t) => (
                <motion.span key={t} className="drop-shadow-md" variants={{ repouso: { y: -70, opacity: 0, rotate: -30 }, foco: { y: 0, opacity: 1, rotate: 0 } }} transition={{ type: "spring", stiffness: 420, damping: 17 }}>
                  <ArteTopping id={t} tamanho={38} />
                </motion.span>
              ))}
            </motion.div>
          )}
          {p.conceito && <span className="rotulo absolute bottom-4 left-4 rounded-full bg-creme/90 px-3 py-1.5 text-[0.62rem] text-uva">Receita conceito</span>}
        </div>
        <div className="mt-4 flex items-start justify-between gap-4 px-1">
          <div>
            <h3 className="titulo text-[1.6rem] text-uva">{p.nome}</h3>
            <p className="mt-1 text-sm text-noite/70">{p.resumo}</p>
          </div>
          <p className="shrink-0 text-right font-bold">
            {aPartir && <span className="block text-[0.7rem] font-semibold uppercase tracking-wider text-noite/55">a partir de</span>}
            {reais(precoDe(p))}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
