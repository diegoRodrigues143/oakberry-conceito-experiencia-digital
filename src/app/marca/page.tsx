import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Linha } from "@/components/linha-do-tempo";
import { Cair, Paralaxe, Revelar, Titulo } from "@/components/movimento";
import { ArteTopping, Selo } from "@/components/arte";
import { Serra } from "@/components/serra";

export const metadata: Metadata = { title: "A marca", description: "A história da OAKBERRY contada a partir de fontes públicas, neste conceito independente." };

const SELOS = [
  { t: "Orgânico", d: "Açaí de cultivo orgânico certificado, segundo a marca.", i: "folha" },
  { t: "Sem xarope", d: "Nada do xarope de guaraná que costuma adoçar o açaí comum.", i: "mel" },
  { t: "Sem corante", d: "O roxo é do fruto.", i: "acai" },
  { t: "Sem conservante", d: "Congelado no ponto, sem aditivo para durar mais.", i: "kiwi" },
  { t: "Vegano", d: "A base é só fruta; os toppings você escolhe.", i: "banana" },
  { t: "Antioxidante", d: "O açaí é rico em antocianinas, o pigmento roxo.", i: "mirtilo" },
];

export default function Marca() {
  return (
    <>
      <section className="abaixo pagina">
        <p className="rotulo text-ameixa">A marca · contada por fontes públicas</p>
        <Titulo como="h1" imediato texto={"Respeite\no OAK."} className="titulo mt-4 text-[clamp(4rem,14vw,13rem)] text-uva" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <Revelar>
            <p className="text-xl leading-relaxed text-noite/85">
              A OAKBERRY nasceu em São Paulo, em 2016, com uma ideia simples: tratar o açaí como fast food saudável e levar o
              ritual brasileiro do copo com toppings para o mundo. Em menos de dez anos, virou uma das maiores redes de açaí do planeta.
            </p>
            <p className="mt-5 text-noite/70">Esta página resume o que está em reportagens e no site da marca. É um conceito independente, sem vínculo oficial.</p>
          </Revelar>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem]">
            <Paralaxe fator={0.08} className="absolute -inset-[8%]">
              <Image src="/editorial/loja.jpg" alt="Interior de uma loja de açaí com paredes roxas e balcão de madeira clara" fill preload sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </Paralaxe>
            <Selo className="absolute -bottom-6 -right-6 size-40 animate-[spin_22s_linear_infinite] text-creme md:size-48" />
          </div>
        </div>
      </section>

      <section className="pagina py-28 md:py-36">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Titulo texto={"De um shopping\npara o mundo."} className="titulo text-[clamp(2.6rem,5.5vw,5rem)] text-uva" />
            <p className="mt-5 max-w-sm text-noite/75">Os marcos principais, na ordem em que aconteceram.</p>
          </div>
          <Linha />
        </div>
      </section>

      <Serra cor="#1F4D33" />
      <section id="origem" className="bg-folha py-24 text-creme md:py-32">
        <div className="pagina grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="rotulo text-sol">Da palmeira ao copo</p>
            <Titulo texto={"A floresta\nem pé."} className="titulo mt-4 text-[clamp(2.8rem,6vw,5.6rem)]" />
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-creme/85">
              O açaí vem do açaizeiro, palmeira nativa da Amazônia. A colheita é extrativista: famílias ribeirinhas sobem na
              palmeira, cortam o cacho e a árvore continua ali. Por isso a marca fala do açaí como uma cultura que ajuda a
              manter a floresta de pé.
            </p>
            <Link href="/#origem" className="botao mt-8">Ver a história animada</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Paralaxe fator={-0.1} className="relative aspect-[4/5] overflow-hidden rounded-[2rem]"><Image src="/editorial/fruto.jpg" alt="Cachos de açaí ainda no galho" fill sizes="25vw" className="object-cover" /></Paralaxe>
            <Paralaxe fator={0.12} className="relative mt-16 aspect-[4/5] overflow-hidden rounded-[2rem]"><Image src="/editorial/colheita.jpg" alt="Mãos segurando um cesto de açaí colhido" fill sizes="25vw" className="object-cover" /></Paralaxe>
          </div>
        </div>
      </section>
      <Serra cor="#1F4D33" inverter />

      <section id="selos" className="pagina py-28 md:py-36">
        <Titulo texto="O que não vai no copo." className="titulo text-[clamp(2.6rem,6vw,5.4rem)] text-uva" />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SELOS.map((s, i) => (
            <li key={s.t}>
              <Cair atraso={(i % 3) * 0.08} giro={i % 2 ? 5 : -5} className="h-full">
                <div className="group h-full rounded-[2rem] bg-areia p-7 transition-colors hover:bg-sol">
                  <ArteTopping id={s.i} tamanho={56} className="transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
                  <p className="titulo mt-5 text-3xl text-uva">{s.t}</p>
                  <p className="mt-2 text-noite/75">{s.d}</p>
                </div>
              </Cair>
            </li>
          ))}
        </ul>
      </section>

      <section className="pagina">
        <div className="rounded-[2rem] border-2 border-uva/15 p-7 text-sm leading-relaxed text-noite/75 md:p-10">
          <p className="font-bold text-uva">Fontes consultadas (dezembro de 2026)</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>Site oficial oakberry.com: produtos, tamanhos, selos e o texto sobre o açaí.</li>
            <li>Portal do Franchising e Greek Herald: fundação em 2016, primeira loja em São Paulo, franquias desde 2017.</li>
            <li>Mercado &amp; Consumo (2019): primeiras unidades na Europa.</li>
            <li>InvestNews e Forbes Brasil (2026): mais de 1.100 lojas e presença em mais de 50 países.</li>
          </ul>
          <p className="mt-3">Os números mudam rápido; se algo estiver desatualizado, a fonte oficial é a própria marca.</p>
        </div>
      </section>
    </>
  );
}
