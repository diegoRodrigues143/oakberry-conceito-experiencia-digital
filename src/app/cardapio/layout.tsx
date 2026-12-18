import type { ReactNode } from "react";
import { AbasCardapio } from "@/components/cardapio";
import { Titulo } from "@/components/movimento";

export default function LayoutCardapio({ children }: { children: ReactNode }) {
  return (
    <div className="abaixo pagina">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 pb-10">
        <Titulo como="p" imediato texto="Cardápio." className="titulo text-[clamp(3.6rem,11vw,10rem)] text-uva" />
        <p className="max-w-sm pb-3 text-lg text-noite/75">Receitas inspiradas no cardápio da marca e outras criadas para este conceito (marcadas como &ldquo;receita conceito&rdquo;).</p>
      </div>
      <AbasCardapio />
      <div className="mt-10">{children}</div>
    </div>
  );
}
