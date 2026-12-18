"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useTotais, usePronto, useUI } from "@/store/carrinho";
import { Wordmark, IconeCopo, IconeMenu, IconeFechar } from "./marca";
import { Gaveta } from "./base";
import { ArteTopping } from "./arte";
import { CURVA } from "./movimento";

export const LINKS = [
  { href: "/cardapio", nome: "Cardápio" },
  { href: "/monte-seu-oak", nome: "Monte seu OAK" },
  { href: "/marca", nome: "A marca" },
  { href: "/contato", nome: "Contato" },
];

/** Cabeçalho fixo: some ao descer, volta ao subir; transparente sobre o hero escuro da home. */
export function Cabecalho() {
  const caminho = usePathname();
  const { scrollY } = useScroll();
  const [escondido, setEscondido] = useState(false);
  const [topo, setTopo] = useState(true);
  const abrir = useUI((s) => s.abrir);
  const voando = useUI((s) => !!s.voo);
  const pronto = usePronto();
  const { unidades } = useTotais();
  useMotionValueEvent(scrollY, "change", (y) => {
    const ant = scrollY.getPrevious() ?? 0;
    setTopo(y < 40);
    setEscondido(y > 160 && y > ant);
  });
  const escuro = caminho === "/" && topo;

  return (
    <>
      <motion.header
        style={{ viewTransitionName: "cabecalho" }}
        animate={{ y: escondido && !voando && caminho !== "/monte-seu-oak" ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease: CURVA }}
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-500 ${escuro ? "text-creme" : "bg-creme/88 text-uva shadow-[0_1px_0_rgb(74_31_96/0.1)] backdrop-blur-md"}`}
      >
        <div className={`grid bg-sol text-noite transition-[grid-template-rows] duration-500 ${topo ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <p className="overflow-hidden px-4 text-center text-[0.72rem] font-semibold leading-[1.9rem]">
            Conceito independente de portfólio, sem vínculo com a OAKBERRY. <Link href="/conceito" className="underline underline-offset-2" tabIndex={topo ? 0 : -1}>Saiba mais</Link>
          </p>
        </div>
        <div className="pagina flex h-16 items-center justify-between gap-6 md:h-20">
          <Link href="/" className="text-[1.55rem] md:text-[1.8rem]" aria-label="OAKBERRY conceito, página inicial"><Wordmark /></Link>
          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => {
              const ativo = caminho.startsWith(l.href);
              return (
                <Link key={l.href} href={l.href} className="relative rounded-full px-4 py-2 text-[0.95rem] font-semibold" aria-current={ativo ? "page" : undefined}>
                  {ativo && <motion.span layoutId="nav-ativo" className={`absolute inset-0 -z-10 rounded-full ${escuro ? "bg-creme/15" : "bg-uva/10"}`} transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  {l.nome}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <BotaoCarrinho unidades={pronto ? unidades : 0} abrir={() => abrir("carrinho")} escuro={escuro} />
            <button type="button" onClick={() => abrir("menu")} className="grid size-12 place-items-center rounded-full lg:hidden" aria-label="Abrir menu"><IconeMenu /></button>
          </div>
        </div>
      </motion.header>
      <MenuTela />
    </>
  );
}

function BotaoCarrinho({ unidades, abrir, escuro }: { unidades: number; abrir: () => void; escuro: boolean }) {
  return (
    <button type="button" id="alvo-carrinho" onClick={abrir} aria-label={`Abrir carrinho, ${unidades} ${unidades === 1 ? "item" : "itens"}`}
      className={`relative flex h-12 items-center gap-2 rounded-full pl-4 pr-5 font-semibold transition-colors ${escuro ? "bg-creme text-uva" : "bg-uva text-creme"}`}>
      <IconeCopo />
      <span className="relative inline-flex h-6 min-w-4 items-center justify-center overflow-hidden tabular-nums">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={unidades} initial={{ y: "-100%" }} animate={{ y: "0%" }} exit={{ y: "100%" }} transition={{ type: "spring", stiffness: 500, damping: 26 }}>{unidades}</motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

/** Menu de tela cheia no celular: sobe recortado em serra; links grandes caem em sequência. */
function MenuTela() {
  const { painel, fechar } = useUI();
  const caminho = usePathname();
  const aberto = painel === "menu";
  useEffect(() => { fechar(); }, [caminho, fechar]);
  return (
    <Gaveta aberta={aberto} fechar={fechar} tipo="tela" rotulo="Menu" className="bg-uva text-creme">
      <div className="pagina flex h-full flex-col">
        <div className="flex h-16 items-center justify-between">
          <span className="text-[1.55rem]"><Wordmark /></span>
          <button type="button" onClick={fechar} className="grid size-12 place-items-center rounded-full bg-creme/10" aria-label="Fechar menu"><IconeFechar /></button>
        </div>
        <nav aria-label="Menu" className="mt-10 flex flex-col gap-2">
          {[{ href: "/", nome: "Início" }, ...LINKS, { href: "/carrinho", nome: "Carrinho" }].map((l, i) => (
            <motion.div key={l.href} initial={{ opacity: 0, y: -40, rotate: -4 }} animate={aberto ? { opacity: 1, y: 0, rotate: 0 } : {}} transition={{ type: "spring", stiffness: 380, damping: 20, delay: 0.25 + i * 0.05 }}>
              <Link href={l.href} className="titulo block py-1 text-[clamp(2.6rem,12vw,4.5rem)] text-creme" aria-current={caminho === l.href ? "page" : undefined}>{l.nome}</Link>
            </motion.div>
          ))}
        </nav>
        <div className="mt-auto flex items-end justify-between pb-8">
          <p className="max-w-[16rem] text-sm text-lilas">Conceito de portfólio, sem vínculo com a marca.</p>
          <div className="flex gap-1">{["banana", "morango", "kiwi", "mirtilo"].map((t, i) => (
            <motion.span key={t} initial={{ y: -80, opacity: 0 }} animate={aberto ? { y: 0, opacity: 1 } : {}} transition={{ type: "spring", stiffness: 380, damping: 16, delay: 0.5 + i * 0.07 }}><ArteTopping id={t} tamanho={34} /></motion.span>
          ))}</div>
        </div>
      </div>
    </Gaveta>
  );
}
