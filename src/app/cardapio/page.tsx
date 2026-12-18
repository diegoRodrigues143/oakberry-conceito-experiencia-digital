import type { Metadata } from "next";
import { GradeCardapio } from "@/components/cardapio";

export const metadata: Metadata = { title: "Cardápio" };

export default function Cardapio() {
  return (
    <>
      <h1 className="sr-only">Cardápio completo</h1>
      <GradeCardapio />
    </>
  );
}
