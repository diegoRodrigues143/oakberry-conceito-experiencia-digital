"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { MOLA } from "./movimento";
import { ArteTopping } from "./arte";

const MARCOS = [
  { ano: "2016", titulo: "Primeira loja", texto: "Georgios Frangulis abre a primeira OAKBERRY em um shopping de São Paulo, com a marca já pensada para ser global.", i: "acai" },
  { ano: "2017", titulo: "Franquias", texto: "Começa o modelo de franquias no Brasil, que vira o motor do crescimento.", i: "folha" },
  { ano: "2019", titulo: "Europa", texto: "As primeiras lojas fora das Américas abrem na Europa.", i: "morango" },
  { ano: "2023", titulo: "600 lojas", texto: "Reportagens contam mais de 600 lojas em cerca de 40 países.", i: "banana" },
  { ano: "2026", titulo: "1.100+ lojas", texto: "A rede passa de 1.100 unidades em mais de 50 países, com planos para Índia, China e Japão.", i: "kiwi" },
];

/** Linha do tempo: o traço se desenha com a rolagem e cada marco cai no lugar. */
export function Linha() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <ol ref={ref} className="relative space-y-14 pl-14">
      <span className="absolute bottom-2 left-[1.15rem] top-2 w-1 rounded-full bg-uva/10" aria-hidden>
        <motion.span className="block h-full origin-top rounded-full bg-sol" style={{ scaleY }} />
      </span>
      {MARCOS.map((m, i) => (
        <motion.li key={m.ano} className="relative" initial={{ opacity: 0, y: -40, rotate: -3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: "0px 0px -20% 0px" }} transition={{ ...MOLA, delay: 0.05 * i }}>
          <span className="absolute -left-14 top-1 grid size-10 place-items-center rounded-full bg-creme ring-4 ring-creme"><ArteTopping id={m.i} tamanho={34} /></span>
          <p className="titulo text-[clamp(3rem,6vw,5rem)] leading-none text-ameixa/35">{m.ano}</p>
          <p className="titulo mt-1 text-3xl text-uva">{m.titulo}</p>
          <p className="mt-2 max-w-lg text-lg text-noite/75">{m.texto}</p>
        </motion.li>
      ))}
    </ol>
  );
}
