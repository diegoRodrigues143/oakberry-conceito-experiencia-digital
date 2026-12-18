import type { Metadata } from "next";
import Link from "next/link";
import { Titulo, Revelar, Cair } from "@/components/movimento";
import { ArteTopping } from "@/components/arte";

export const metadata: Metadata = { title: "Sobre este conceito", description: "O que é real, o que foi criado e como este conceito foi feito." };

const LINGUAGEM = [
  { g: "Despejar", d: "A abertura enche o nome de açaí; a barra do checkout avança como uma onda.", i: "acai" },
  { g: "Cair", d: "Toppings caem com mola curta no hero, no Monte seu OAK e quando algo entra no carrinho.", i: "morango" },
  { g: "Recortar em serra", d: "O zigue-zague da marca recorta as trocas de página, o menu, os botões e as divisões.", i: "kiwi" },
  { g: "Empilhar", d: "A história da palmeira ao copo e os tamanhos entram em camadas conforme a rolagem.", i: "banana" },
  { g: "Inclinar", d: "A tipografia itálica endireita ao entrar e inclina com a velocidade da rolagem.", i: "mirtilo" },
];

export default function Conceito() {
  return (
    <div className="abaixo pagina">
      <p className="rotulo text-ameixa">Projeto de portfólio · DR Digital Studio</p>
      <Titulo como="h1" imediato texto={"Sobre este\nconceito."} className="titulo mt-4 text-[clamp(3.4rem,10vw,9rem)] text-uva" />

      <Revelar className="mt-10 max-w-3xl space-y-4 text-xl leading-relaxed text-noite/85">
        <p><strong className="text-uva">Este não é o site oficial da OAKBERRY.</strong> É uma releitura independente, feita para mostrar como seria uma
          experiência digital de marca com e-commerce e motion design. Não há vínculo, patrocínio ou aprovação da empresa.</p>
        <p>Nenhum pedido chega a uma loja, nenhum pagamento é processado e nenhuma mensagem é enviada. O carrinho e os pedidos de teste ficam só no seu navegador.</p>
      </Revelar>

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        <div className="rounded-[2rem] bg-areia p-8">
          <p className="titulo text-3xl text-uva">O que vem da marca</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-noite/80">
            <li>O nome, o roxo, o creme e o zigue-zague (reinterpretados, sem copiar arquivos).</li>
            <li>Os tamanhos ONE, CLASSIC, WORKS e THE OAK e a ideia de toppings por copo.</li>
            <li>Receitas como o Founder&apos;s Bowl e o Bowl Pistache, e a hashtag #RespectTheOAK.</li>
            <li>Fatos da história, de reportagens públicas (fontes na página <Link href="/marca" className="font-semibold text-uva underline underline-offset-2">A marca</Link>).</li>
          </ul>
        </div>
        <div className="rounded-[2rem] bg-uva p-8 text-creme">
          <p className="titulo text-3xl">O que foi criado aqui</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-creme/85">
            <li>Layout, composição, textos e toda a linguagem de animação.</li>
            <li>O wordmark tipografado (não é o logo oficial), o copo ilustrado e os toppings em SVG.</li>
            <li>Todas as fotos, geradas por computador. Nenhuma foto da marca foi usada.</li>
            <li>Receitas marcadas como &ldquo;receita conceito&rdquo;, peças de lifestyle e preços de referência.</li>
          </ul>
        </div>
      </div>

      <section className="mt-28">
        <Titulo texto={"Uma linguagem:\ncamadas."} className="titulo text-[clamp(2.6rem,6vw,5.4rem)] text-uva" />
        <p className="mt-5 max-w-2xl text-lg text-noite/75">Um OAK é feito em camadas, e o site também. Cinco gestos guiam todo o movimento; nada se mexe sem representar comida, camada ou recorte. Com &ldquo;reduzir movimento&rdquo; ligado no sistema, tudo aparece pronto.</p>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {LINGUAGEM.map((l, i) => (
            <li key={l.g}><Cair atraso={i * 0.07} className="h-full"><div className="h-full rounded-[2rem] border-2 border-uva/15 p-6">
              <ArteTopping id={l.i} tamanho={44} />
              <p className="titulo mt-4 text-2xl text-uva">{l.g}</p>
              <p className="mt-2 text-sm text-noite/75">{l.d}</p>
            </div></Cair></li>
          ))}
        </ul>
      </section>

      <section className="mt-28 grid gap-10 md:grid-cols-2">
        <div>
          <p className="titulo text-3xl text-uva">Como foi feito</p>
          <p className="mt-3 text-noite/80">Next.js 16 e React 19, Tailwind CSS 4, Motion para animações com mola e rolagem, Lenis para rolagem suave e
            View Transitions do navegador para a troca de páginas em serra. Carrinho com Zustand salvo no navegador. Imagens otimizadas pelo Next.</p>
        </div>
        <div>
          <p className="titulo text-3xl text-uva">Acessibilidade</p>
          <p className="mt-3 text-noite/80">Navegação por teclado, foco visível, textos alternativos, formulários com mensagens de erro ligadas aos campos,
            contraste conferido e respeito à preferência de movimento reduzido (sem rolagem suave, paralaxe ou quedas).</p>
        </div>
      </section>
    </div>
  );
}
