"use client";
// Linguagem de movimento "Camadas": textos sobem e endireitam a itálica; objetos caem com mola curta.
import { motion, useInView, useScroll, useSpring, useTransform, useVelocity, animate, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type ElementType } from "react";

const CONSULTA = "(prefers-reduced-motion: reduce)";
/** Preferência de movimento reduzido sem quebrar a hidratação: o servidor e a 1ª pintura usam false. */
export function useReducedMotion() {
  return useSyncExternalStore(
    (avisar) => { const q = matchMedia(CONSULTA); q.addEventListener("change", avisar); return () => q.removeEventListener("change", avisar); },
    () => matchMedia(CONSULTA).matches,
    () => false,
  );
}

export const CURVA = [0.22, 1, 0.36, 1] as const;
export const MOLA = { type: "spring", stiffness: 380, damping: 18, mass: 0.8 } as const;

/** Título que entra palavra por palavra, subindo de trás de uma máscara e endireitando a itálica. */
export function Titulo({ texto, como: Tag = "h2", className = "", atraso = 0, imediato = false }: { texto: string; como?: ElementType; className?: string; atraso?: number; imediato?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const visto = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const ativo = imediato || visto;
  const linhas = texto.split("\n");
  let n = 0;
  return (
    <Tag ref={ref} className={className} aria-label={texto.replace(/\n/g, " ")}>
      {linhas.map((linha, i) => (
        <span key={i} className="block" aria-hidden>
          {linha.split(" ").map((p, j) => {
            const k = n++;
            return (
              <span key={j} className="inline-block overflow-hidden pb-[0.08em] pr-[0.12em] -mb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block will-change-transform"
                  initial={{ y: "105%", skewX: -12 }}
                  animate={ativo ? { y: "0%", skewX: 0 } : undefined}
                  transition={{ duration: 0.9, ease: CURVA, delay: atraso + k * 0.06 }}
                >{p}</motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

/** Aparece ao entrar na tela (sobe um pouco). */
export function Revelar({ children, className, atraso = 0, y = 32 }: { children: ReactNode; className?: string; atraso?: number; y?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.8, ease: CURVA, delay: atraso }}>
      {children}
    </motion.div>
  );
}

/** "Cai" na tela como um topping: de cima, girando, com mola. */
export function Cair({ children, className, atraso = 0, giro = -8 }: { children: ReactNode; className?: string; atraso?: number; giro?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: -60, rotate: giro }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ ...MOLA, delay: atraso }}>
      {children}
    </motion.div>
  );
}

/** Desloca o conteúdo conforme a rolagem (profundidade). `fator` negativo sobe mais rápido. */
export function Paralaxe({ children, className, fator = 0.15 }: { children: ReactNode; className?: string; fator?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${fator * 100}%`, `${-fator * 100}%`]);
  return <motion.div ref={ref} className={className} style={reduzir ? undefined : { y }}>{children}</motion.div>;
}

/** Valor em reais que "rola" do número antigo para o novo. */
export function Preco({ valor, className }: { valor: number; className?: string }) {
  const [exibido, setExibido] = useState(valor);
  const anterior = useRef(valor);
  const reduzir = useReducedMotion();
  useEffect(() => {
    const c = animate(anterior.current, valor, { duration: reduzir ? 0 : 0.5, ease: CURVA, onUpdate: setExibido });
    anterior.current = valor;
    return () => c.stop();
  }, [valor, reduzir]);
  return (
    <span className={`tabular-nums ${className ?? ""}`}>
      <span aria-hidden>{exibido.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>
      <span className="sr-only">{valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>
    </span>
  );
}

/** Velocidade da rolagem suavizada, usada para inclinar a tipografia. */
export function useInclinacao(max = 14): MotionValue<number> {
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const suave = useSpring(vel, { stiffness: 120, damping: 30 });
  return useTransform(suave, [-2500, 0, 2500], [max, 0, -max], { clamp: true });
}

