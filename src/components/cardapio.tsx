"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { CATEGORIAS, PRODUTOS, precoDe, type CategoriaId } from "@/dados/cardapio";
import { CartaoProduto } from "./cartao-produto";
import { ArteTopping, Copo } from "./arte";
import { IconeSeta } from "./marca";
import { CURVA } from "./movimento";

/** Abas de categoria: a pílula amarela desliza entre elas (o layout do cardápio fica montado entre as páginas). */
export function AbasCardapio() {
  const caminho = usePathname();
  const abas = [{ href: "/cardapio", nome: "Tudo" }, ...CATEGORIAS.map((c) => ({ href: `/cardapio/${c.id}`, nome: c.nome }))];
  return (
    <LayoutGroup id="abas">
      <nav aria-label="Categorias" className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0">
        <ul className="flex w-max gap-2 rounded-full bg-uva/8 p-1.5">
          {abas.map((a) => {
            const ativa = caminho === a.href;
            return (
              <li key={a.href} className="relative">
                {ativa && <motion.span layoutId="aba-ativa" className="absolute inset-0 rounded-full bg-sol" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                <Link href={a.href} scroll={false} aria-current={ativa ? "page" : undefined}
                  className={`relative block rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${ativa ? "text-noite" : "text-uva hover:bg-uva/10"}`}>{a.nome}</Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </LayoutGroup>
  );
}

const ORDENS = { destaque: "Destaques", menor: "Menor preço", maior: "Maior preço" } as const;
type Ordem = keyof typeof ORDENS;

/** Grade do cardápio com ordenação e filtro de receitas; os cartões se reorganizam com animação de layout. */
export function GradeCardapio({ categoria }: { categoria?: CategoriaId }) {
  const [ordem, setOrdem] = useState<Ordem>("destaque");
  const [vegano, setVegano] = useState(false);
  const lista = useMemo(() => {
    let l = PRODUTOS.filter((p) => !categoria || p.categoria === categoria);
    if (vegano) l = l.filter((p) => p.selos.includes("Vegano"));
    if (ordem === "menor") l = [...l].sort((a, b) => precoDe(a) - precoDe(b));
    if (ordem === "maior") l = [...l].sort((a, b) => precoDe(b) - precoDe(a));
    if (ordem === "destaque") l = [...l].sort((a, b) => Number(!!b.destaque) - Number(!!a.destaque));
    return l;
  }, [categoria, ordem, vegano]);
  const mostrarMonte = !categoria || categoria === "bowls";

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-uva/10 pb-5">
        <p className="text-noite/70" aria-live="polite"><strong className="text-uva">{lista.length}</strong> {lista.length === 1 ? "item" : "itens"}</p>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex cursor-pointer items-center gap-2.5 rounded-full bg-uva/8 py-2 pl-2 pr-4 text-sm font-semibold text-uva">
            <input type="checkbox" checked={vegano} onChange={(e) => setVegano(e.target.checked)} className="peer sr-only" />
            <span className="relative h-6 w-10 rounded-full bg-uva/25 transition-colors peer-checked:bg-uva peer-focus-visible:outline-3 peer-focus-visible:outline-sol">
              <motion.span className="absolute top-1 left-1 size-4 rounded-full bg-creme" animate={{ x: vegano ? 16 : 0 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
            </span>
            Só veganos
          </label>
          <label className="sr-only" htmlFor="ordem">Ordenar por</label>
          <select id="ordem" value={ordem} onChange={(e) => setOrdem(e.target.value as Ordem)} className="campo min-h-11 w-auto rounded-full py-2 pr-10 text-sm font-semibold">
            {Object.entries(ORDENS).map(([v, n]) => <option key={v} value={v}>{n}</option>)}
          </select>
        </div>
      </div>
      <motion.ul layout className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {mostrarMonte && !vegano && (
          <motion.li layout key="monte" initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: CURVA }}>
            <CartaoMonte />
          </motion.li>
        )}
        <AnimatePresence mode="popLayout">
          {lista.map((p, i) => (
            <motion.li layout key={p.id} initial={{ opacity: 0, y: -50, rotate: i % 2 ? 4 : -4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
              transition={{ type: "spring", stiffness: 260, damping: 24, delay: Math.min(i, 8) * 0.04 }}>
              <CartaoProduto p={p} prioridade={i < 3} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {lista.length === 0 && <p className="py-20 text-center text-noite/70">Nenhum item com esse filtro.</p>}
    </div>
  );
}

function CartaoMonte() {
  return (
    <Link href="/monte-seu-oak" className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[2rem] bg-uva p-8 text-creme">
      <div>
        <p className="rotulo text-sol">Do zero</p>
        <p className="titulo mt-3 text-[2.6rem]">Monte seu OAK.</p>
        <p className="mt-3 max-w-[16rem] text-creme/80">Escolha o copo e até seis toppings. A partir de R$ 26,90.</p>
      </div>
      <div className="relative mx-auto h-[45%]">
        <Copo className="h-full transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
        {["morango", "banana", "kiwi"].map((t, i) => (
          <span key={t} className="absolute top-0 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-4" style={{ left: `${10 + i * 28}%`, transitionDelay: `${i * 60}ms` }}>
            <ArteTopping id={t} tamanho={36} />
          </span>
        ))}
      </div>
      <span className="botao self-start">Começar <IconeSeta /></span>
    </Link>
  );
}
