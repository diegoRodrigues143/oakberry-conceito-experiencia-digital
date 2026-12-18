"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useInclinacao, useReducedMotion } from "./movimento";

const DENTES = "M0 24 L0 12 " + Array.from({ length: 41 }, (_, i) => `L${i * 30 + 15} ${i % 2 ? 12 : 0} `).join("") + "L1230 12 L1230 24 Z";

/** Borda em zigue-zague (a "serra" da marca) que desliza de lado conforme a rolagem. */
export function Serra({ cor, className = "", inverter = false }: { cor: string; className?: string; inverter?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-2%", "-14%"]);
  return (
    <div ref={ref} className={`pointer-events-none relative h-5 overflow-hidden md:h-7 ${inverter ? "rotate-180" : ""} ${className}`} aria-hidden>
      <motion.svg viewBox="0 0 1230 24" preserveAspectRatio="none" className="absolute -bottom-px left-0 h-full w-[130%]" style={reduzir ? undefined : { x }}>
        <path d={DENTES} fill={cor} />
      </motion.svg>
    </div>
  );
}

/** Faixa infinita de texto que inclina com a velocidade da rolagem. */
export function Faixa({ itens, className = "", duracao = 28 }: { itens: string[]; className?: string; duracao?: number }) {
  const skewX = useInclinacao(16);
  const linha = [...itens, ...itens, ...itens];
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div style={{ skewX }} className="flex w-max">
        <div className="faixa flex w-max items-center" style={{ ["--duracao" as string]: `${duracao}s` }} aria-hidden>
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center">
              {linha.map((t, i) => (
                <span key={`${k}-${i}`} className="titulo flex items-center whitespace-nowrap px-6 text-[clamp(2rem,5vw,4.2rem)]">
                  {t}<svg viewBox="0 0 40 40" className="ml-12 h-[0.6em] w-[0.6em]"><path d="M8 32C8 16 18 7 33 7c0 15-9 25-25 25Z" fill="currentColor" /></svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
      <p className="sr-only">{itens.join(", ")}</p>
    </div>
  );
}
