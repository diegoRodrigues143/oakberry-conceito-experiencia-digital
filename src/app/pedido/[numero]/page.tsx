"use client";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { motion } from "motion/react";
import { useCarrinho, usePronto, type Pedido } from "@/store/carrinho";
import { Miniatura, nomeItem, detalheItem } from "@/components/carrinho";
import { ArteTopping, Copo } from "@/components/arte";
import { MOLA, Titulo, useReducedMotion } from "@/components/movimento";
import { reais } from "@/dados/cardapio";

export default function PedidoPagina({ params }: { params: Promise<{ numero: string }> }) {
  const { numero } = use(params);
  const pronto = usePronto();
  const pedido = useCarrinho((s) => s.pedidos.find((p) => p.numero === numero));
  if (!pronto) return <div className="abaixo h-screen" />;
  if (!pedido) {
    return (
      <div className="abaixo pagina pb-20 text-center">
        <Titulo como="h1" imediato texto="Pedido não encontrado." className="titulo text-[clamp(2.6rem,7vw,5rem)] text-uva" />
        <p className="mx-auto mt-4 max-w-md text-noite/75">Os pedidos deste conceito ficam só no navegador onde foram feitos. Este número não está aqui.</p>
        <Link href="/cardapio" className="botao mt-8">Ir ao cardápio</Link>
      </div>
    );
  }
  return <Confirmacao p={pedido} />;
}

const CHUVA = ["morango", "banana", "kiwi", "mirtilo", "granola", "manga", "acai", "folha", "coco", "mel", "pistache", "acai"];

function Confirmacao({ p }: { p: Pedido }) {
  const reduzir = useReducedMotion();
  const [etapa, setEtapa] = useState(reduzir ? 2 : 0);
  useEffect(() => {
    if (reduzir) return;
    const a = setTimeout(() => setEtapa(1), 1600);
    const b = setTimeout(() => setEtapa(2), 4200);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [reduzir]);
  const passos = ["Recebido", "Preparando", p.modo === "entrega" ? "Saiu para entrega" : "Pronto para retirar"];

  return (
    <div className="abaixo pagina pb-10">
      <section className="relative overflow-hidden rounded-[2.5rem] bg-uva px-6 pb-14 pt-16 text-center text-creme md:px-14">
        {!reduzir && CHUVA.map((t, i) => (
          <motion.span key={i} aria-hidden className="pointer-events-none absolute top-0" style={{ left: `${4 + i * 8}%` }}
            initial={{ y: -80, rotate: 0, opacity: 0 }} animate={{ y: [-80, 520], rotate: (i % 2 ? 1 : -1) * 220, opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.4 + (i % 4) * 0.35, delay: 0.2 + (i % 6) * 0.18, ease: [0.4, 0, 0.6, 1] }}>
            <ArteTopping id={t} tamanho={34 + (i % 3) * 10} />
          </motion.span>
        ))}
        <motion.div className="mx-auto w-24" initial={{ y: 60, scale: 0.6, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} transition={{ ...MOLA, stiffness: 200 }}>
          <Copo className="w-full" />
        </motion.div>
        <p className="rotulo mt-6 text-sol">Pedido demonstrativo confirmado</p>
        <Titulo como="h1" imediato atraso={0.3} texto={`Valeu, ${p.nome.split(" ")[0]}!`} className="titulo mt-3 text-[clamp(2.8rem,8vw,6.5rem)]" />
        <p className="mt-3 text-lg text-creme/85">Pedido <strong className="font-mono text-sol">{p.numero}</strong> · {p.janela}</p>

        <ol className="mx-auto mt-10 flex max-w-2xl items-start justify-between gap-2" aria-label="Andamento (simulado)">
          {passos.map((s, i) => (
            <li key={s} className="relative flex flex-1 flex-col items-center">
              {i > 0 && <span className="absolute right-1/2 top-4 h-1 w-full -translate-y-1/2 overflow-hidden rounded-full bg-creme/15"><motion.span className="block h-full origin-left bg-sol" animate={{ scaleX: etapa >= i ? 1 : 0 }} transition={{ duration: 0.8 }} /></span>}
              <motion.span className="relative z-10 grid size-8 place-items-center rounded-full text-sm font-bold" animate={{ backgroundColor: etapa >= i ? "#F7B733" : "#6B3A86", color: etapa >= i ? "#240931" : "#F5EEE0", scale: etapa === i ? [1, 1.3, 1] : 1 }} transition={{ duration: 0.5 }}>{i + 1}</motion.span>
              <span className={`mt-2 text-sm font-semibold ${etapa >= i ? "text-creme" : "text-lilas"}`} aria-current={etapa === i ? "step" : undefined}>{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-xs text-lilas">Andamento simulado: nenhuma loja recebeu este pedido.</p>
      </section>

      <div className="mt-12 grid gap-10 *:min-w-0 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="titulo text-3xl text-uva">Resumo</h2>
          <ul className="mt-6 divide-y-2 divide-uva/10 border-y-2 border-uva/10">
            {p.itens.map((i, k) => (
              <li key={k} className="flex items-center gap-4 py-4">
                <Miniatura item={i} className="size-16 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1"><p className="font-bold text-uva">{i.quantidade}× {nomeItem(i)}</p><p className="text-sm text-noite/65">{detalheItem(i)}</p></div>
                <p className="font-semibold tabular-nums">{reais(i.preco * i.quantidade)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2">
            <div className="flex justify-between text-noite/75"><dt>Subtotal</dt><dd>{reais(p.subtotal)}</dd></div>
            <div className="flex justify-between text-noite/75"><dt>{p.modo === "entrega" ? "Entrega" : "Retirada"}</dt><dd>{reais(p.entrega)}</dd></div>
            <div className="flex items-baseline justify-between pt-2"><dt className="font-bold text-uva">Total</dt><dd className="titulo text-3xl text-uva">{reais(p.total)}</dd></div>
          </dl>
        </div>
        <aside className="space-y-6">
          <div className="rounded-[2rem] bg-areia p-6">
            <p className="rotulo text-ameixa">{p.modo === "entrega" ? "Entregar em" : "Retirar em"}</p>
            <p className="mt-2 font-semibold">{p.endereco}</p>
            <p className="rotulo mt-5 text-ameixa">Pagamento</p>
            <p className="mt-2 font-semibold">{p.pagamento}</p>
            <p className="rotulo mt-5 text-ameixa">Confirmação para</p>
            <p className="mt-2 font-semibold">{p.email}</p>
            <p className="mt-1 text-xs text-noite/60">Nenhum e-mail é enviado na demonstração.</p>
          </div>
          {p.pagamento.startsWith("Pix") && <PixDemo numero={p.numero} />}
          <div className="flex flex-wrap gap-3">
            <Link href="/monte-seu-oak" className="botao">Montar outro</Link>
            <Link href="/" className="botao botao-linha text-uva">Voltar ao início</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

/** QR de mentira (padrão gerado do número do pedido), bem identificado como demonstração. */
function PixDemo({ numero }: { numero: string }) {
  const celulas = Array.from({ length: 21 * 21 }, (_, i) => (numero.charCodeAt(i % numero.length) * 31 + i * i * 7 + (i >> 3)) % 3 === 0);
  const canto = (x: number, y: number) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
  return (
    <div className="flex items-center gap-5 rounded-[2rem] border-2 border-dashed border-uva/30 p-5">
      <svg viewBox="0 0 21 21" className="size-28 shrink-0 rounded-lg bg-white p-1.5 opacity-60" aria-hidden>
        {celulas.map((c, i) => { const x = i % 21, y = Math.floor(i / 21); if (canto(x, y)) return null; return c ? <rect key={i} x={x} y={y} width="1" height="1" fill="#240931" /> : null; })}
        {[[0, 0], [14, 0], [0, 14]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width="7" height="7" fill="#240931" /><rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" /><rect x={x + 2} y={y + 2} width="3" height="3" fill="#240931" /></g>)}
      </svg>
      <div>
        <p className="font-bold text-uva">Pix de demonstração</p>
        <p className="mt-1 text-sm text-noite/70">Este código não é válido e não deve ser pago. Ele só ilustra a etapa.</p>
      </div>
    </div>
  );
}
