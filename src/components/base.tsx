"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import { useCarrinho } from "@/store/carrinho";

export function Provedores({ children }: { children: ReactNode }) {
  useEffect(() => {
    void useCarrinho.persist.rehydrate();
    const f = (e: StorageEvent) => { if (e.key === "oak-conceito") void useCarrinho.persist.rehydrate(); };
    window.addEventListener("storage", f);
    return () => window.removeEventListener("storage", f);
  }, []);

  // Rolagem suave (só quando a pessoa não pediu movimento reduzido); pausa com gaveta aberta.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.11, wheelMultiplier: 0.95 });
    const obs = new MutationObserver(() => (document.querySelector("dialog[open]") ? lenis.stop() : lenis.start()));
    obs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    return () => { obs.disconnect(); lenis.destroy(); };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** <dialog> nativo: prende o foco, fecha com Esc e com clique fora. Animações no globals.css. */
export function Gaveta({ aberta, fechar, tipo, rotulo, children, className = "" }: { aberta: boolean; fechar: () => void; tipo: "gaveta" | "tela"; rotulo: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (aberta && !d.open) d.showModal();
    if (!aberta && d.open) d.close();
  }, [aberta]);
  return (
    <dialog ref={ref} className={`${tipo} ${className}`} aria-label={rotulo} onClose={fechar} onClick={(e) => { if (e.target === e.currentTarget) fechar(); }} data-lenis-prevent>
      {children}
    </dialog>
  );
}
