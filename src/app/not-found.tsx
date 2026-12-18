import Link from "next/link";
import { Copo } from "@/components/arte";

export default function NaoEncontrado() {
  return (
    <div className="abaixo pagina flex flex-col items-center pb-10 text-center">
      <Copo cheio={false} className="h-40 rotate-[-24deg]" />
      <h1 className="titulo mt-8 text-[clamp(3rem,9vw,7rem)] text-uva">Copo vazio.</h1>
      <p className="mt-3 max-w-md text-lg text-noite/75">Essa página não existe (ou já foi comida). Que tal voltar para o cardápio?</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/cardapio" className="botao">Ver cardápio</Link>
        <Link href="/" className="botao botao-linha text-uva">Início</Link>
      </div>
    </div>
  );
}
