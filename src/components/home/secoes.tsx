"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { TAMANHOS } from "@/dados/cardapio";
import { ArteTopping, Copo } from "../arte";
import { CURVA, MOLA, Paralaxe, Titulo, Cair, useReducedMotion } from "../movimento";
import { IconeSeta } from "../marca";

/* ───────── Manifesto: as palavras acendem conforme a rolagem ───────── */
const MANIFESTO = "Não é sobremesa, nem moda passageira. É açaí orgânico da Amazônia, batido na hora, servido em camadas e coberto do seu jeito. Em mais de cinquenta países, o mesmo ritual: base gelada, toppings por cima, energia para o resto do dia.";

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const palavras = MANIFESTO.split(" ");
  return (
    <section className="pagina py-28 md:py-40">
      <p className="rotulo mb-8 text-ameixa">Manifesto</p>
      <p ref={ref} className="titulo max-w-[22ch] text-[clamp(2rem,4.6vw,4.4rem)] text-uva md:max-w-[26ch]" aria-label={MANIFESTO}>
        {palavras.map((p, i) => <Palavra key={i} texto={p} progresso={scrollYProgress} ini={i / palavras.length} fim={(i + 1) / palavras.length} />)}
      </p>
      <Numeros />
    </section>
  );
}

function Palavra({ texto, progresso, ini, fim }: { texto: string; progresso: MotionValue<number>; ini: number; fim: number }) {
  const reduzir = useReducedMotion();
  const opacity = useTransform(progresso, [ini, fim], [0.14, 1]);
  const destaque = /amazônia|camadas|energia/i.test(texto);
  return <motion.span aria-hidden style={reduzir ? undefined : { opacity }} className={`inline ${destaque ? "text-ameixa" : ""}`}>{texto} </motion.span>;
}

function Numeros() {
  const itens = [
    { valor: 2016, rotulo: "primeira loja, em São Paulo", sufixo: "" },
    { valor: 1100, rotulo: "lojas no mundo", sufixo: "+" },
    { valor: 50, rotulo: "países", sufixo: "+" },
  ];
  return (
    <div className="mt-20 grid gap-10 border-t-2 border-uva/15 pt-10 sm:grid-cols-3">
      {itens.map((n, i) => (
        <div key={n.rotulo}>
          <Contador para={n.valor} sufixo={n.sufixo} atraso={i * 0.12} ano={n.valor === 2016} />
          <p className="mt-2 text-noite/70">{n.rotulo}</p>
        </div>
      ))}
      <p className="text-xs text-noite/55 sm:col-span-3">Números de reportagens públicas de 2025–2026 (InvestNews, Forbes Brasil); a rede cresce rápido, então tratamos como referência.</p>
    </div>
  );
}

function Contador({ para, sufixo, atraso, ano }: { para: number; sufixo: string; atraso: number; ano: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useInView(ref, { once: true });
  const reduzir = useReducedMotion();
  const de = ano ? para - 40 : 0;
  const [v, setV] = useState(de);
  useEffect(() => {
    if (!visto) return;
    if (reduzir) { const id = requestAnimationFrame(() => setV(para)); return () => cancelAnimationFrame(id); }
    const c = animate(de, para, { duration: 1.4, delay: atraso, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [visto, reduzir, de, para, atraso]);
  const fmt = ano ? String(v) : v.toLocaleString("pt-BR");
  return <span ref={ref} className="titulo text-[clamp(3rem,6vw,5.5rem)] text-uva tabular-nums">{fmt}{sufixo}</span>;
}

/* ───────── Tamanhos: os quatro copos crescem em escala conforme a rolagem ───────── */
export function Tamanhos() {
  const ref = useRef<HTMLElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const max = TAMANHOS[TAMANHOS.length - 1].ml;
  return (
    <section ref={ref} className={`relative bg-sol text-noite ${reduzir ? "" : "h-[260vh]"}`}>
      <div className={`${reduzir ? "" : "sticky top-0 h-svh"} flex flex-col justify-center overflow-hidden py-24`}>
        <div className="pagina">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Titulo texto={"Um copo para\ncada momento."} className="titulo text-[clamp(2.6rem,6.5vw,6rem)]" />
            <p className="max-w-sm text-lg">Os quatro tamanhos da casa, do intervalo ao pós-treino. Toque em um para começar a montar.</p>
          </div>
          <div className="mt-12 grid grid-cols-4 items-end gap-3 md:mt-16 md:gap-8">
            {TAMANHOS.map((t, i) => (
              <CopoTamanho key={t.id} t={t} i={i} escala={t.ml / max} progresso={scrollYProgress} reduzir={!!reduzir} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CopoTamanho({ t, i, escala, progresso, reduzir }: { t: (typeof TAMANHOS)[number]; i: number; escala: number; progresso: MotionValue<number>; reduzir: boolean }) {
  const ini = 0.08 + i * 0.17;
  const y = useTransform(progresso, [ini, ini + 0.16], ["70%", "0%"]);
  const opacity = useTransform(progresso, [ini, ini + 0.1], [0, 1]);
  const ml = useTransform(progresso, [ini, ini + 0.16], [0, t.ml]);
  const [n, setN] = useState(reduzir ? t.ml : 0);
  useMotionValueEvent(ml, "change", (v) => setN(Math.round(v)));
  return (
    <Link href={`/monte-seu-oak?tamanho=${t.id}`} className="group flex flex-col items-center text-center" aria-label={`${t.nome}, ${t.ml} ml, montar com este tamanho`}>
      <motion.div style={reduzir ? undefined : { y, opacity }} className="flex w-full flex-col items-center">
        <div className="relative flex w-full items-end justify-center" style={{ height: "clamp(5.5rem, min(30vh, 24vw), 18rem)" }}>
          <motion.div className="h-full origin-bottom" style={{ scale: escala }} whileHover={{ rotate: -6, y: -10 }} transition={MOLA}>
            <Copo className="h-full w-auto drop-shadow-[0_18px_18px_rgb(36_9_49/0.25)]" faixa="#F5EEE0" />
          </motion.div>
        </div>
        <p className="titulo mt-5 text-[clamp(1rem,2.4vw,2rem)]">{t.nome}</p>
        <p className="font-bold tabular-nums">{reduzir ? t.ml : n} ml</p>
        <p className="mt-1 hidden text-sm text-noite/75 md:block">{t.frase}</p>
        <span className="mt-3 hidden h-0.5 w-0 bg-noite transition-all duration-300 group-hover:w-10 md:block" />
      </motion.div>
    </Link>
  );
}

/* ───────── Da palmeira ao copo: história fixada em quatro atos ───────── */
const ATOS = [
  { titulo: "A floresta", texto: "O açaizeiro cresce nas várzeas da Amazônia. A colheita é extrativista: a palmeira fica de pé, e a floresta também.", imagem: "/editorial/floresta.jpg", alt: "Rio na Amazônia ao nascer do sol, com palmeiras de açaí nas margens", de: "inset(100% 0 0 0)" },
  { titulo: "O fruto", texto: "Cachos de frutinhas roxas, colhidos à mão por famílias ribeirinhas e levados rápido para a polpa, para não perder nada.", imagem: "/editorial/colheita.jpg", alt: "Mãos segurando um cesto de palha cheio de açaí", de: "inset(0 0 0 100%)" },
  { titulo: "A polpa", texto: "Orgânica, sem xarope, sem corante e sem conservante. Só o fruto, congelado no ponto, com a cor que ele já tem.", imagem: "/editorial/polpa.jpg", alt: "Polpa de açaí cremosa e brilhante", de: "inset(0 0 100% 0)" },
  { titulo: "O seu OAK", texto: "Batido na hora, servido no copo e coberto do jeito que você escolher. A última camada é sempre sua.", imagem: "/produtos/vermelhas-1.jpg", alt: "Bowl de açaí com frutas vermelhas no copo roxo", de: "inset(0 100% 0 0)" },
];

export function Origem() {
  const ref = useRef<HTMLElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [ato, setAto] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setAto(Math.min(ATOS.length - 1, Math.floor(v * ATOS.length * 0.999))));
  const fundo = useTransform(scrollYProgress, [0, 0.42, 0.56, 0.9], ["#1F4D33", "#1F4D33", "#3A1650", "#4A1F60"]);

  if (reduzir) {
    return (
      <section id="origem" className="bg-folha py-24 text-creme">
        <div className="pagina space-y-16">
          <h2 className="titulo text-5xl">Da palmeira ao copo.</h2>
          {ATOS.map((a) => (
            <div key={a.titulo} className="grid items-center gap-8 md:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"><Image src={a.imagem} alt={a.alt} fill sizes="50vw" className="object-cover" /></div>
              <div><p className="titulo text-4xl">{a.titulo}</p><p className="mt-3 text-lg text-creme/85">{a.texto}</p></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <motion.section ref={ref} id="origem" className="relative h-[420vh] text-creme" style={{ backgroundColor: fundo }}>
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <div className="pagina flex flex-1 flex-col justify-center gap-8 py-20 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="rotulo text-sol">Da palmeira ao copo · {String(ato + 1).padStart(2, "0")}/04</p>
            <div className="relative mt-4 min-h-[13rem] md:min-h-[16rem]">
              <AnimatePresence mode="wait">
                <motion.div key={ato} initial={{ opacity: 0, y: 40, skewX: -10 }} animate={{ opacity: 1, y: 0, skewX: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.55, ease: CURVA }}>
                  <h2 className="titulo text-[clamp(2.8rem,6.5vw,6rem)]">{ATOS[ato].titulo}.</h2>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-creme/85">{ATOS[ato].texto}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-8 flex gap-2" aria-hidden>
              {ATOS.map((a, i) => <Trilha key={a.titulo} i={i} progresso={scrollYProgress} />)}
            </div>
          </div>
          <div className="relative order-1 mx-auto aspect-[4/5] w-full max-w-[26rem] lg:order-2 lg:max-w-[34rem] max-lg:h-[40svh] max-lg:w-auto max-lg:max-w-full">
            {ATOS.map((a, i) => <Camada key={a.titulo} a={a} i={i} progresso={scrollYProgress} />)}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function Trilha({ i, progresso }: { i: number; progresso: MotionValue<number> }) {
  const scaleX = useTransform(progresso, [i / 4, (i + 1) / 4], [0, 1]);
  return <span className="h-1 flex-1 overflow-hidden rounded-full bg-creme/20"><motion.span className="block h-full origin-left bg-sol" style={{ scaleX }} /></span>;
}

function Camada({ a, i, progresso }: { a: (typeof ATOS)[number]; i: number; progresso: MotionValue<number> }) {
  const ini = i === 0 ? -0.01 : i / 4 - 0.08;
  const clipPath = useTransform(progresso, [ini, ini + 0.12], [a.de, "inset(0% 0% 0% 0%)"]);
  const scale = useTransform(progresso, [ini, ini + 0.25], [1.25, 1]);
  const rotate = useTransform(progresso, [ini, ini + 0.2], [i % 2 ? 4 : -4, i % 2 ? 2 : -2]);
  return (
    <motion.div className="absolute inset-0 overflow-hidden rounded-[2.2rem] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]" style={{ clipPath: i === 0 ? undefined : clipPath, rotate, zIndex: i }}>
      <motion.div className="absolute inset-0" style={{ scale }}>
        <Image src={a.imagem} alt={a.alt} fill sizes="(min-width: 1024px) 34rem, 80vw" className="object-cover" />
      </motion.div>
    </motion.div>
  );
}

/* ───────── Selos: cada linha entra de um lado conforme a rolagem ───────── */
const SELOS = [
  { t: "Sem xarope", i: "mel" }, { t: "Sem corante", i: "morango" }, { t: "Sem conservante", i: "kiwi" },
  { t: "Vegano", i: "folha" }, { t: "Antioxidante", i: "mirtilo" },
];

export function Selos() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <section ref={ref} id="selos" className="overflow-hidden bg-uva py-28 text-creme md:py-36">
      <div className="pagina mb-10 flex flex-wrap items-end justify-between gap-6">
        <p className="rotulo text-sol">O que não vai no copo</p>
        <p className="max-w-sm text-creme/80">A lista que a marca faz questão de repetir, e que a gente transformou em tipografia.</p>
      </div>
      <ul>
        {SELOS.map((s, i) => <LinhaSelo key={s.t} {...s} n={i} progresso={scrollYProgress} />)}
      </ul>
    </section>
  );
}

function LinhaSelo({ t, i, n, progresso }: { t: string; i: string; n: number; progresso: MotionValue<number> }) {
  const reduzir = useReducedMotion();
  const lado = n % 2 ? 1 : -1;
  const x = useTransform(progresso, [0, 0.55], [`${lado * 22}%`, "0%"]);
  return (
    <motion.li style={reduzir ? undefined : { x }} className={`flex items-center gap-[0.3em] border-t border-creme/15 px-5 py-2 md:px-10 text-[clamp(2.6rem,9vw,8.5rem)] ${n % 2 ? "justify-end" : ""}`}>
      <span className="titulo leading-[1.05] transition-colors duration-300 hover:text-sol">{t}</span>
      <ArteTopping id={i} tamanho={64} className="h-[0.6em] w-[0.6em] shrink-0" />
    </motion.li>
  );
}

/* ───────── OAKERS: colagem de estilo de vida com profundidades diferentes ───────── */
export function Oakers() {
  return (
    <section className="pagina relative py-28 md:py-40">
      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5 md:pt-24">
          <p className="rotulo text-ameixa">#RespectTheOAK</p>
          <Titulo texto={"Feito para\nquem se mexe."} className="titulo mt-4 text-[clamp(2.8rem,6vw,5.6rem)] text-uva" />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-noite/80">Quadra, praia, corrida no parque. A marca cresceu perto do esporte, e os OAKERS levam o copo para onde forem.</p>
          <Paralaxe fator={0.3} className="relative mt-12 hidden aspect-[4/5] w-3/4 overflow-hidden rounded-[2rem] md:block">
            <Image src="/editorial/tenis.jpg" alt="Tenista descansando no banco com um smoothie roxo" fill sizes="30vw" className="object-cover" />
          </Paralaxe>
        </div>
        <div className="relative grid grid-cols-2 gap-4 md:col-span-7 md:gap-6">
          <Paralaxe fator={-0.12} className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[2rem]">
            <Image src="/editorial/surf.jpg" alt="Surfista saindo do mar no fim da tarde" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
          </Paralaxe>
          <Paralaxe fator={0.18} className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src="/editorial/praia.jpg" alt="Mulher rindo enquanto come açaí no calçadão da praia" fill sizes="(min-width: 768px) 28vw, 50vw" className="object-cover" />
          </Paralaxe>
          <Paralaxe fator={0.05} className="relative mt-16 aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src="/editorial/corrida.jpg" alt="Amigos depois da corrida com bowls de açaí" fill sizes="(min-width: 768px) 28vw, 50vw" className="object-cover" />
          </Paralaxe>
        </div>
      </div>
    </section>
  );
}

/* ───────── Chamada final: toppings caem no copo quando a seção aparece ───────── */
export function ChamadaMonte() {
  const ref = useRef<HTMLDivElement>(null);
  const visto = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const queda = ["morango", "banana", "granola", "kiwi", "mirtilo", "mel"];
  return (
    <section className="pagina">
      <div ref={ref} className="relative grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-lilas/45 px-6 py-16 md:grid-cols-2 md:px-16 md:py-20">
        <div>
          <Titulo texto={"A última camada\né sempre sua."} className="titulo text-[clamp(2.4rem,5vw,4.6rem)] text-uva" />
          <p className="mt-5 max-w-md text-lg text-noite/80">Escolha o copo, jogue os toppings e veja o seu OAK nascer na tela, camada por camada.</p>
          <Link href="/monte-seu-oak" className="botao botao-roxo mt-8">Começar a montar <IconeSeta /></Link>
        </div>
        <div className="relative mx-auto h-72 w-60 md:h-96 md:w-72">
          <Copo className="absolute bottom-0 left-1/2 h-[78%] -translate-x-1/2" />
          {queda.map((t, i) => (
            <motion.div key={t} className="absolute left-1/2 top-[8%]" style={{ marginLeft: `${(i % 3) * 34 - 52}px` }}
              initial={{ y: -260, opacity: 0, rotate: -40 }} animate={visto ? { y: (i < 3 ? 26 : 4), opacity: 1, rotate: (i * 47) % 50 - 25 } : undefined}
              transition={{ ...MOLA, delay: 0.3 + i * 0.16 }}>
              <ArteTopping id={t} tamanho={50} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export { Cair };
