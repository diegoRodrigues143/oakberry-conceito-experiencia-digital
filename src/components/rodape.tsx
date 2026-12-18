"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CATEGORIAS } from "@/dados/cardapio";
import { emailOk } from "@/lib/validacao";
import { Wordmark, IconeInsta, IconeTiktok, IconeSpotify, IconeSeta } from "./marca";
import { Serra } from "./serra";
import { ArteTopping } from "./arte";

export function Rodape() {
  return (
    <footer className="relative mt-24 bg-uva text-creme">
      <Serra cor="#4A1F60" className="absolute inset-x-0 -top-5 md:-top-7" />
      <div className="pagina grid gap-14 pb-10 pt-20 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p className="titulo max-w-[14ch] text-[clamp(2.2rem,4vw,3.4rem)]">Energia que vem da floresta.</p>
          <Newsletter />
        </div>
        <Coluna titulo="Cardápio" links={[...CATEGORIAS.map((c) => ({ href: `/cardapio/${c.id}`, nome: c.nome })), { href: "/monte-seu-oak", nome: "Monte seu OAK" }]} />
        <Coluna titulo="A marca" links={[{ href: "/marca", nome: "Nossa história" }, { href: "/marca#origem", nome: "Da palmeira ao copo" }, { href: "/marca#selos", nome: "O que não vai no copo" }, { href: "/conceito", nome: "Sobre este conceito" }]} />
        <Coluna titulo="Ajuda" links={[{ href: "/contato", nome: "Contato" }, { href: "/contato#perguntas", nome: "Perguntas frequentes" }, { href: "/carrinho", nome: "Carrinho" }, { href: "/checkout", nome: "Checkout" }]} />
      </div>
      <div className="pagina flex flex-wrap items-center justify-between gap-6 border-t border-creme/15 py-8">
        <div className="flex gap-2">
          {[{ n: "Instagram", I: IconeInsta }, { n: "TikTok", I: IconeTiktok }, { n: "Spotify", I: IconeSpotify }].map(({ n, I }) => (
            <span key={n} className="grid size-11 place-items-center rounded-full bg-creme/10" title={`${n} (sem link: conceito)`}><I /><span className="sr-only">{n}, sem link neste conceito</span></span>
          ))}
        </div>
        <p className="max-w-2xl text-xs leading-relaxed text-lilas">
          Conceito independente criado para portfólio por DR Digital Studio. Não é o site oficial da OAKBERRY, não tem vínculo,
          patrocínio ou aprovação da marca, e nenhum pedido é processado. O nome OAKBERRY pertence aos seus donos; fotos geradas
          por computador e ilustrações originais.
        </p>
      </div>
      <div className="overflow-hidden" aria-hidden>
        <p className="translate-y-[18%] select-none text-center text-[19.5vw] leading-none text-ameixa/60"><Wordmark /></p>
      </div>
    </footer>
  );
}

function Coluna({ titulo, links }: { titulo: string; links: { href: string; nome: string }[] }) {
  return (
    <nav aria-label={titulo}>
      <p className="rotulo text-sol">{titulo}</p>
      <ul className="mt-5 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="group inline-flex items-center gap-2 text-creme/85 hover:text-creme">
            <span className="h-0.5 w-0 bg-sol transition-all duration-300 group-hover:w-4" />{l.nome}
          </Link></li>
        ))}
      </ul>
    </nav>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [estado, setEstado] = useState<"" | "erro" | "ok">("");
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    setEstado(emailOk(email) ? "ok" : "erro");
  };
  return (
    <form onSubmit={enviar} noValidate className="mt-8 max-w-md">
      <label htmlFor="news" className="text-sm text-lilas">Novidades e receitas novas (demonstração: nada é enviado)</label>
      <div className="mt-3 flex gap-2">
        <input id="news" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setEstado(""); }} placeholder="seu@email.com" className="campo flex-1" aria-invalid={estado === "erro"} aria-describedby="news-msg" autoComplete="email" />
        <button type="submit" className="botao shrink-0 px-5" aria-label="Assinar"><IconeSeta /></button>
      </div>
      <div id="news-msg" aria-live="polite" className="mt-2 min-h-6 text-sm">
        <AnimatePresence mode="wait">
          {estado === "erro" && <motion.p key="e" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-sol">Confira o e-mail.</motion.p>}
          {estado === "ok" && (
            <motion.p key="o" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
              <ArteTopping id="morango" tamanho={22} /> Feito! (Na demonstração, o e-mail não é guardado.)
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
