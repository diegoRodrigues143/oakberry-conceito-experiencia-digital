import type { Metadata } from "next";
import { FormContato, Perguntas } from "@/components/contato";
import { Titulo, Revelar } from "@/components/movimento";
import { Copo } from "@/components/arte";

export const metadata: Metadata = { title: "Contato", description: "Fale com a gente (formulário de demonstração) e perguntas frequentes." };

export default function Contato() {
  return (
    <div className="abaixo pagina">
      <Titulo como="h1" imediato texto={"Fala,\nOAKER."} className="titulo text-[clamp(3.6rem,12vw,11rem)] text-uva" />
      <div className="mt-12 grid gap-14 *:min-w-0 lg:grid-cols-[1.3fr_1fr]">
        <Revelar><FormContato /></Revelar>
        <Revelar atraso={0.1}>
          <div className="relative overflow-hidden rounded-[2rem] bg-sol p-8">
            <p className="titulo text-3xl text-noite">Quer falar com a marca de verdade?</p>
            <p className="mt-3 text-noite/80">Este site é um conceito. Para pedidos, franquias ou imprensa, use os canais oficiais da OAKBERRY no site da marca.</p>
            <a href="https://www.oakberry.com" target="_blank" rel="noopener noreferrer" className="botao botao-roxo mt-6">oakberry.com <span className="sr-only">(abre em nova aba)</span></a>
            <Copo className="absolute -bottom-6 -right-4 h-36 rotate-12 opacity-90" faixa="#F5EEE0" />
          </div>
          <div className="mt-6 rounded-[2rem] bg-areia p-8">
            <p className="rotulo text-ameixa">Atendimento do conceito</p>
            <p className="mt-3 font-semibold text-uva">contato@oak-conceito.demo</p>
            <p className="text-sm text-noite/65">Endereço fictício, sem caixa de entrada.</p>
          </div>
        </Revelar>
      </div>
      <section id="perguntas" className="mt-28 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Titulo texto={"Perguntas\nfrequentes."} className="titulo text-[clamp(2.6rem,5vw,4.6rem)] text-uva" />
        <Perguntas />
      </section>
    </div>
  );
}
