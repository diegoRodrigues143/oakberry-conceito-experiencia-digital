import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUTOS, produtoDe } from "@/dados/cardapio";
import { DetalheProduto } from "@/components/detalhe-produto";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUTOS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = produtoDe(id);
  return p ? { title: p.nome, description: p.resumo, openGraph: { images: [p.imagens[0]] } } : {};
}

export default async function Produto({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = produtoDe(id);
  if (!p) notFound();
  return <DetalheProduto key={p.id} p={p} />;
}
