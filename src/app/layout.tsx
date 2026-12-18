import type { Metadata, Viewport } from "next";
import { Bitter, DM_Sans } from "next/font/google";
import { ViewTransition, type ReactNode } from "react";
import "./globals.css";
import { Provedores } from "@/components/base";
import { Abertura, SCRIPT_ABERTURA } from "@/components/abertura";
import { Cabecalho } from "@/components/cabecalho";
import { Rodape } from "@/components/rodape";
import { GavetaCarrinho, VooAoCarrinho } from "@/components/carrinho";

const slab = Bitter({ subsets: ["latin"], weight: ["700", "800", "900"], style: ["normal", "italic"], variable: "--fonte-slab", display: "swap" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--fonte-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: "OAKBERRY · conceito de experiência digital (não oficial)", template: "%s · OAKBERRY conceito" },
  description: "Conceito independente de e-commerce e experiência de marca para a OAKBERRY, criado para portfólio. Não é o site oficial.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#4A1F60" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${slab.variable} ${sans.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: SCRIPT_ABERTURA }} /></head>
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-sol focus:px-5 focus:py-3 focus:font-bold">Pular para o conteúdo</a>
        <Provedores>
          <Abertura />
          <Cabecalho />
          <main id="conteudo" className="min-h-[70vh]"><ViewTransition>{children}</ViewTransition></main>
          <Rodape />
          <GavetaCarrinho />
          <VooAoCarrinho />
        </Provedores>
      </body>
    </html>
  );
}
