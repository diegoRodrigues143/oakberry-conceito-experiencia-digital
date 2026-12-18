"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArteTopping } from "../arte";
import { Titulo, MOLA, useReducedMotion } from "../movimento";
import { Serra } from "../serra";
import { IconeSeta } from "../marca";

// Toppings que "explodem" do copo: posição final (% do palco), profundidade (paralaxe) e giro.
const PECAS = [
  { id: "morango", x: -38, y: -30, p: 1.2, r: -18, t: 72 },
  { id: "banana", x: 36, y: -34, p: 0.8, r: 22, t: 64 },
  { id: "kiwi", x: 44, y: 10, p: 1.4, r: 12, t: 70 },
  { id: "mirtilo", x: -46, y: 14, p: 0.6, r: 0, t: 46 },
  { id: "granola", x: -26, y: 38, p: 1, r: -10, t: 60 },
  { id: "manga", x: 30, y: 40, p: 0.7, r: 28, t: 52 },
  { id: "acai", x: -8, y: -46, p: 1.6, r: 0, t: 40 },
  { id: "folha", x: 14, y: -50, p: 0.9, r: -24, t: 56 },
  { id: "coco", x: 50, y: -14, p: 0.5, r: 10, t: 44 },
  { id: "acai", x: -50, y: -8, p: 1.8, r: 0, t: 30 },
  { id: "pistache", x: -40, y: 44, p: 1.3, r: 30, t: 42 },
  { id: "mel", x: 20, y: 52, p: 1.1, r: -8, t: 40 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduzir = useReducedMotion();
  const [atraso, setAtraso] = useState<number | null>(null);
  // Espera a abertura terminar (só na primeira visita da sessão)
  useEffect(() => {
    const id = setTimeout(() => setAtraso(document.documentElement.classList.contains("ja-abriu") ? 0.1 : 2.05), 0);
    return () => clearTimeout(id);
  }, []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const espalhar = useTransform(scrollYProgress, [0, 1], [1, 1.7]);
  const copoY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const fundoY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  const mover = (e: React.PointerEvent) => {
    if (reduzir || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const pronto = atraso !== null;

  return (
    <section ref={ref} onPointerMove={mover} className="relative isolate -mt-px overflow-hidden text-creme" style={{ background: "radial-gradient(120% 90% at 62% 45%, #75499b 0%, #5d3480 45%, #4A1F60 80%)" }}>
      {/* Fundo: frases gigantes em contorno, correndo em sentidos opostos */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 -z-10 flex flex-col justify-center gap-[2vh] opacity-[0.14]" style={reduzir ? undefined : { y: fundoY }}>
        {["RESPECT THE OAK", "ORGÂNICO · SEM XAROPE", "RESPECT THE OAK"].map((t, i) => (
          <motion.p key={i} className="titulo whitespace-nowrap text-[17vw] text-transparent [-webkit-text-stroke:2px_#F5EEE0]"
            initial={{ x: i % 2 ? "-30%" : "0%" }} animate={pronto && !reduzir ? { x: i % 2 ? "0%" : "-30%" } : undefined}
            transition={{ duration: 40, ease: "linear", repeat: Infinity, repeatType: "mirror" }}>{t}</motion.p>
        ))}
      </motion.div>

      <div className="pagina grid min-h-[max(100svh,44rem)] items-center gap-6 pb-24 pt-32 md:pt-36 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10 order-2 lg:order-1">
          {pronto && (
            <motion.p className="rotulo mb-5 inline-flex items-center gap-2 rounded-full bg-creme/10 px-4 py-2 text-sol" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: atraso }}>
              <span className="size-2 animate-pulse rounded-full bg-sol" /> Açaí orgânico · batido na hora
            </motion.p>
          )}
          {pronto ? (
            <Titulo como="h1" imediato atraso={atraso + 0.1} texto={"Energia que\nvem da floresta."} className="titulo text-[clamp(3.1rem,6.6vw,7rem)] text-creme" />
          ) : (
            <h1 className="titulo text-[clamp(3.1rem,6.6vw,7rem)] opacity-0">Energia que vem da floresta.</h1>
          )}
          {pronto && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: atraso + 0.75 }}>
              <p className="mt-7 max-w-[32rem] text-lg leading-relaxed text-creme/85">
                Uma releitura digital da OAKBERRY: açaí em camadas, toppings que caem do céu e um copo para cada momento do dia.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/monte-seu-oak" className="botao">Monte seu OAK <IconeSeta /></Link>
                <Link href="/cardapio" className="botao botao-linha text-creme">Ver cardápio</Link>
              </div>
            </motion.div>
          )}
        </div>

        {/* Palco: copo + toppings */}
        <div className="relative order-1 mx-auto aspect-square w-[min(88vw,36rem)] [--palco:min(88vw,36rem)] lg:order-2 lg:w-full lg:[--palco:min(44vw,40rem)]">
          {pronto && (
            <motion.div className="absolute inset-[6%]" style={reduzir ? undefined : { y: copoY }}
              initial={{ y: 160, scale: 0.8, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} transition={{ ...MOLA, stiffness: 140, damping: 16, delay: atraso }}>
              <Inclinar sx={sx} sy={sy} fator={10}>
                <Image src="/editorial/hero.jpg" alt="Bowl de açaí no copo roxo com banana, morango, granola e mel" fill preload sizes="(min-width: 1024px) 40vw, 88vw"
                  className="object-cover [mask-image:radial-gradient(closest-side,#000_72%,transparent_100%)]" />
              </Inclinar>
            </motion.div>
          )}
          {pronto && PECAS.map((p, i) => (
            <Peca key={i} {...p} i={i} atraso={atraso} sx={sx} sy={sy} espalhar={espalhar} reduzir={!!reduzir} />
          ))}
        </div>
      </div>
      <Serra cor="#F7B733" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}

function Inclinar({ children, sx, sy, fator }: { children: React.ReactNode; sx: MotionValue<number>; sy: MotionValue<number>; fator: number }) {
  const rotateY = useTransform(sx, [-0.5, 0.5], [-fator, fator]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [fator * 0.6, -fator * 0.6]);
  return <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX, rotateY, transformPerspective: 900 }}>{children}</motion.div>;
}

function Peca({ id, x, y, p, r, t, i, atraso, sx, sy, espalhar, reduzir }: (typeof PECAS)[number] & { i: number; atraso: number; sx: MotionValue<number>; sy: MotionValue<number>; espalhar: MotionValue<number>; reduzir: boolean }) {
  // posição fixa no palco; a rolagem espalha (em fração do palco) e o mouse desloca pela profundidade
  const dx = useTransform(() => `calc(var(--palco) * ${x / 100} * ${espalhar.get() - 1} + ${sx.get() * p * -60}px)`);
  const dy = useTransform(() => `calc(var(--palco) * ${y / 100} * ${espalhar.get() - 1} + ${sy.get() * p * -60}px)`);
  return (
    <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + x}%`, top: `${50 + y}%` }}>
      <motion.div style={reduzir ? undefined : { x: dx, y: dy }}>
      <motion.div initial={{ x: -x * 4, y: -y * 4 + 40, scale: 0, rotate: r - 90 }} animate={{ x: 0, y: 0, scale: 1, rotate: r }}
        transition={{ type: "spring", stiffness: 160, damping: 13, delay: atraso + 0.25 + i * 0.045 }}>
        <div className="[animation:flutuar_var(--d)_ease-in-out_infinite_alternate]" style={{ ["--d" as string]: `${3 + (i % 4) * 0.7}s`, filter: `drop-shadow(0 ${8 * p}px ${10 * p}px rgb(36 9 49 / 0.35))` }}>
          <ArteTopping id={id} tamanho={t} />
        </div>
      </motion.div>
      </motion.div>
    </div>
  );
}
