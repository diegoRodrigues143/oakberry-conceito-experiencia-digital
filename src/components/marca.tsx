// Wordmark tipografado para o conceito (não é o arquivo de logo da marca) e ícones de interface.
import type { SVGProps } from "react";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.18em] font-slab font-black uppercase leading-none tracking-[-0.01em] ${className}`}>
      <span>OAKBERRY</span>
      <svg viewBox="0 0 40 40" className="h-[0.8em] w-[0.8em] -translate-y-[0.32em]" aria-hidden>
        <path d="M8 32C8 16 18 7 33 7c0 15-9 25-25 25Z" fill="currentColor" />
      </svg>
    </span>
  );
}

type I = SVGProps<SVGSVGElement>;
const ic = (p: I) => ({ width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const, ...p });

export const IconeCopo = (p: I) => <svg {...ic(p)}><path d="M4 8h16l-1.6 12.2a2 2 0 0 1-2 1.8H7.6a2 2 0 0 1-2-1.8Z" /><path d="M6 8a6 4 0 0 1 12 0" /></svg>;
export const IconeMenu = (p: I) => <svg {...ic(p)}><path d="M3 8h18M3 16h12" /></svg>;
export const IconeFechar = (p: I) => <svg {...ic(p)}><path d="M6 6l12 12M18 6 6 18" /></svg>;
export const IconeSeta = (p: I) => <svg {...ic(p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const IconeMais = (p: I) => <svg {...ic(p)}><path d="M12 5v14M5 12h14" /></svg>;
export const IconeMenos = (p: I) => <svg {...ic(p)}><path d="M5 12h14" /></svg>;
export const IconeLixo = (p: I) => <svg {...ic(p)}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></svg>;
export const IconeCheck = (p: I) => <svg {...ic(p)}><path d="M4 12.5 9.5 18 20 6" /></svg>;
export const IconeInsta = (p: I) => <svg {...ic(p)}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>;
export const IconeTiktok = (p: I) => <svg {...ic(p)}><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 3 2.5 5 6 5" /></svg>;
export const IconeSpotify = (p: I) => <svg {...ic(p)}><circle cx="12" cy="12" r="9" /><path d="M7.5 9.5c3-1 6.5-.8 9 .8M8 12.6c2.6-.8 5.4-.5 7.5.8M8.6 15.5c2-.6 4-.4 5.6.5" /></svg>;
