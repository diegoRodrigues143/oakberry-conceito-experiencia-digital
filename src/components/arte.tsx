// Ilustrações originais do conceito: toppings, copo e selo. Formas chapadas, sem contorno, em viewBox 40×40.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { tamanho?: number };
const base = (t = 40) => ({ width: t, height: t, viewBox: "0 0 40 40", "aria-hidden": true as const });

const DESENHOS: Record<string, React.ReactNode> = {
  banana: (<g><circle cx="20" cy="20" r="15" fill="#F6D66B" /><circle cx="20" cy="20" r="11.5" fill="#FBEBAE" /><g fill="#B88A2E">{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={20 + 4.2 * Math.cos((a * Math.PI) / 180)} cy={20 + 4.2 * Math.sin((a * Math.PI) / 180)} r="1.1" />)}</g></g>),
  morango: (<g><path d="M20 35C11 30 7 22 8.5 16c1.3-5 6-6.6 11.5-4 5.5-2.6 10.2-1 11.5 4C33 22 29 30 20 35Z" fill="#E2475B" /><path d="M13 11c2-3 5-2 7 0 2-2 5-3 7 0-2 2-4.5 2.6-7 2-2.5.6-5 0-7-2Z" fill="#4E9A43" /><g fill="#FBE3A0">{[[15, 19], [21, 18], [26, 20], [17, 25], [23, 25], [20, 30]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="0.8" ry="1.2" />)}</g></g>),
  granola: (<g><path d="M7 22c0-6 5-9 9-7 2-5 9-5 11 0 5-1 8 4 6 8 2 5-3 9-8 7-3 4-10 3-11-1-5 1-8-3-7-7Z" fill="#C98B45" /><g fill="#E8B878">{[[13, 21], [20, 17], [26, 22], [18, 27], [27, 28], [11, 26]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.6" />)}</g><g fill="#8E5A26"><circle cx="23" cy="24" r="1.2" /><circle cx="15" cy="17" r="1" /></g></g>),
  mel: (<g><path d="M20 5c5 8 10 13 10 19a10 10 0 0 1-20 0c0-6 5-11 10-19Z" fill="#F0A42B" /><path d="M15 24a5 5 0 0 0 4 5" stroke="#FCD98A" strokeWidth="2.4" strokeLinecap="round" fill="none" /></g>),
  "leite-po": (<g><path d="M6 30c3-9 8-14 14-14s11 5 14 14Z" fill="#FBF6EC" /><g fill="#E6DCC8">{[[14, 26], [20, 22], [26, 27], [18, 28], [23, 24]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1" />)}</g></g>),
  pacoca: (<g><rect x="9" y="11" width="22" height="18" rx="5" fill="#D9A86C" transform="rotate(-8 20 20)" /><g fill="#B07A3E">{[[15, 17], [22, 15], [25, 22], [17, 24], [20, 20]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.3" />)}</g><circle cx="32" cy="30" r="2" fill="#D9A86C" /><circle cx="8" cy="31" r="1.4" fill="#D9A86C" /></g>),
  coco: (<g fill="#FFFFFF" stroke="#E8DDCB" strokeWidth="0.8"><path d="M8 24c5-6 12-7 16-3-5-1-10 0-16 3Z" /><path d="M16 14c6-3 12-1 15 4-5-3-10-4-15-4Z" /><path d="M14 31c5-2 11-2 16 1-6 0-11-1-16-1Z" /></g>),
  chia: (<g fill="#3B3540">{[[12, 14], [18, 11], [25, 13], [29, 19], [9, 21], [15, 20], [22, 19], [26, 25], [12, 27], [19, 26], [23, 31], [16, 32]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="1.6" ry="1.1" transform={`rotate(${i * 37} ${x} ${y})`} />)}</g>),
  mirtilo: (<g><circle cx="20" cy="21" r="14" fill="#4C5FA8" /><circle cx="15" cy="16" r="3.5" fill="#7486C7" opacity="0.7" /><path d="M17 8l3 3 3-3 1 4-4 1-4-1Z" fill="#2E3B73" /></g>),
  kiwi: (<g><circle cx="20" cy="20" r="15" fill="#6B8F35" /><circle cx="20" cy="20" r="13" fill="#8CC152" /><circle cx="20" cy="20" r="4.5" fill="#EAF3C9" /><g fill="#2D2A20">{Array.from({ length: 12 }, (_, i) => { const a = (i * 30 * Math.PI) / 180; return <ellipse key={i} cx={20 + 7.5 * Math.cos(a)} cy={20 + 7.5 * Math.sin(a)} rx="1.3" ry="0.7" transform={`rotate(${i * 30} ${20 + 7.5 * Math.cos(a)} ${20 + 7.5 * Math.sin(a)})`} />; })}</g></g>),
  manga: (<g><path d="M20 6l13 7v14l-13 7-13-7V13Z" fill="#F59E2E" /><path d="M20 6l13 7-13 7-13-7Z" fill="#FBC15E" /><path d="M20 20v14l13-7V13Z" fill="#E07F12" /></g>),
  amendoim: (<g><path d="M8 29c0-5 4-7 7-7-1-5 3-9 7-8 1-4 6-5 8-2-2 1-3 3-2 5 4 1 6 5 4 9 1 3-1 6-5 6H12c-3 0-4-1-4-3Z" fill="#B5733A" /><path d="M14 27c3-2 7-2 10 0" stroke="#D9995E" strokeWidth="2" strokeLinecap="round" fill="none" /></g>),
  whey: (<g><path d="M7 26h26l-3 7H10Z" fill="#6B3A86" /><path d="M9 26c1-7 6-11 11-11s10 4 11 11Z" fill="#EDE3D1" /><g fill="#D6C8AE"><circle cx="16" cy="22" r="1.1" /><circle cx="22" cy="19" r="1.1" /><circle cx="25" cy="23" r="1" /></g></g>),
  pistache: (<g><path d="M20 6c8 0 12 7 12 14s-5 14-12 14S8 27 8 20 12 6 20 6Z" fill="#E8D9B5" /><path d="M20 10c5 0 8 5 8 10s-3 10-8 10-8-5-8-10 3-10 8-10Z" fill="#9BBF5E" /><path d="M17 15c2-2 6-1 6 2" stroke="#C6DE92" strokeWidth="2" strokeLinecap="round" fill="none" /></g>),
  nibs: (<g fill="#5A3626"><path d="M8 18l7-5 4 7-6 4Z" /><path d="M21 11l8 1-2 8-7-3Z" /><path d="M23 23l9 2-4 7-6-4Z" /><path d="M10 28l6-1 1 6-6 1Z" fill="#7A4B36" /></g>),
  acai: (<g><circle cx="20" cy="20" r="12" fill="#2A0E38" /><circle cx="16" cy="16" r="3.5" fill="#5B2A73" /><circle cx="20" cy="9" r="1.6" fill="#1A0624" /></g>),
  folha: (<g><path d="M8 32C8 16 18 7 33 7c0 15-9 25-25 25Z" fill="#4E9A43" /><path d="M9 31C15 22 21 16 30 10" stroke="#8CC152" strokeWidth="1.8" fill="none" strokeLinecap="round" /></g>),
};

export function ArteTopping({ id, tamanho = 40, ...r }: P & { id: string }) {
  return <svg {...base(tamanho)} {...r}>{DESENHOS[id] ?? DESENHOS.acai}</svg>;
}

/** Copo do conceito (sem mascote nem marca real): cúpula de açaí + faixa em serra. */
export function Copo({ cor = "#4A1F60", faixa = "#F7B733", className, cheio = true }: { cor?: string; faixa?: string; className?: string; cheio?: boolean }) {
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden>
      {cheio && <path d="M14 40c0-22 20-34 46-34s46 12 46 34Z" fill="#2A0E38" />}
      {cheio && <path d="M30 26c6-8 18-12 30-12" stroke="#5B2A73" strokeWidth="5" strokeLinecap="round" fill="none" />}
      <path d="M10 40h100l-10 104a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6Z" fill={cor} />
      <path d="M13 72l9-8 9 8 9-8 9 8 9-8 9 8 9-8 9 8 9-8 9 8 9-8 1 12-9 8-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8Z" fill={faixa} />
      <path d="M8 38h104v6H8Z" fill="#ffffff" opacity="0.18" />
    </svg>
  );
}

/** Selo circular girando devagar: "#RESPECTTHEOAK · CONCEITO" */
export function Selo({ texto = "#RESPECTTHEOAK · CONCEITO NÃO OFICIAL · ", className }: { texto?: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs><path id="circulo-selo" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
      <circle cx="100" cy="100" r="98" fill="currentColor" opacity="0.08" />
      <text fontSize="15.5" fontWeight="800" letterSpacing="3.2" fill="currentColor" style={{ fontFamily: "var(--fonte-sans)" }}>
        <textPath href="#circulo-selo">{texto}{texto}</textPath>
      </text>
      <g transform="translate(70 70) scale(1.5)"><path d="M8 32C8 16 18 7 33 7c0 15-9 25-25 25Z" fill="currentColor" /></g>
    </svg>
  );
}
