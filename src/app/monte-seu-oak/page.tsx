import type { Metadata } from "next";
import { MonteSeuOak } from "@/components/monte";

export const metadata: Metadata = { title: "Monte seu OAK", description: "Escolha o copo e os toppings e veja o seu bowl ganhar forma." };

export default function Pagina() {
  return <MonteSeuOak />;
}
