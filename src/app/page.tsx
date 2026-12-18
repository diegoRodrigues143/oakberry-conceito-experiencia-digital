import Link from "next/link";
import { PRODUTOS } from "@/dados/cardapio";
import { Hero } from "@/components/home/hero";
import { Manifesto, Tamanhos, Origem, Selos, Oakers, ChamadaMonte } from "@/components/home/secoes";
import { Faixa, Serra } from "@/components/serra";
import { CartaoProduto } from "@/components/cartao-produto";
import { Cair, Titulo } from "@/components/movimento";
import { IconeSeta } from "@/components/marca";

// Grade assimétrica das receitas em destaque: cada cartão com proporção e deslocamento próprios
const FORMAS = [
  { col: "md:col-span-5", asp: "aspect-[4/5]", desl: "" },
  { col: "md:col-span-4 md:mt-28", asp: "aspect-[3/4]", desl: "" },
  { col: "md:col-span-3 md:mt-56", asp: "aspect-[4/5]", desl: "" },
  { col: "md:col-span-4 md:col-start-2", asp: "aspect-[1/1]", desl: "" },
  { col: "md:col-span-5 md:mt-20", asp: "aspect-[5/4]", desl: "" },
];

export default function Inicio() {
  const destaques = PRODUTOS.filter((p) => p.destaque).slice(0, 5);
  return (
    <>
      <Hero />
      <div className="bg-sol py-5 text-noite">
        <Faixa itens={["#RespectTheOAK", "Orgânico", "Sem xarope", "Batido na hora", "OAKERS"]} />
      </div>
      <Serra cor="#F7B733" inverter />
      <Manifesto />
      <Tamanhos />
      <Origem />

      <section className="pagina py-28 md:py-40">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Titulo texto={"Receitas\nda casa."} className="titulo text-[clamp(2.8rem,7vw,6.4rem)] text-uva" />
          <Link href="/cardapio" className="botao botao-linha text-uva">Cardápio completo <IconeSeta /></Link>
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-14 [overflow-x:clip] [overflow-clip-margin:2rem] md:grid-cols-12">
          {destaques.map((p, i) => (
            <Cair key={p.id} className={FORMAS[i].col} atraso={(i % 3) * 0.08} giro={i % 2 ? 6 : -6}>
              <CartaoProduto p={p} proporcao={FORMAS[i].asp} />
            </Cair>
          ))}
        </div>
      </section>

      <Serra cor="#4A1F60" />
      <Selos />
      <Serra cor="#4A1F60" inverter />
      <Oakers />
      <ChamadaMonte />
    </>
  );
}
