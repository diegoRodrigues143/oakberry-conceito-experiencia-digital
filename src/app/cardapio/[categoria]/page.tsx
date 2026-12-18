import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIAS, categoriaDe, type CategoriaId } from "@/dados/cardapio";
import { GradeCardapio } from "@/components/cardapio";

export const dynamicParams = false;
export function generateStaticParams() {
  return CATEGORIAS.map((c) => ({ categoria: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ categoria: string }> }): Promise<Metadata> {
  const { categoria } = await params;
  const c = categoriaDe(categoria);
  return { title: c?.nome ?? "Cardápio", description: c?.texto };
}

export default async function Categoria({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  const c = categoriaDe(categoria);
  if (!c) notFound();
  return (
    <>
      <div className="mb-10 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <h1 className="titulo text-4xl text-uva md:text-5xl">{c.nome}</h1>
        <p className="text-lg text-noite/75"><span className="font-semibold text-uva">{c.chamada}</span> {c.texto}</p>
      </div>
      <GradeCardapio categoria={c.id as CategoriaId} />
    </>
  );
}
