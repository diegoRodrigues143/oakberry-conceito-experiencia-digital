// Cardápio do conceito. Tamanhos, receitas "inspiradas" e faixa de preço vêm da pesquisa pública (site e apps de
// delivery, dez/2026); o que leva `conceito: true` foi criado para este projeto. Valores são só de referência.

export type TamanhoId = "one" | "classic" | "works" | "the-oak";

export interface Tamanho {
  id: TamanhoId;
  nome: string;
  ml: number;
  preco: number;
  toppings: number; // quantos toppings cabem no Monte seu OAK
  frase: string;
}

export const TAMANHOS: Tamanho[] = [
  { id: "one", nome: "ONE", ml: 270, preco: 26.9, toppings: 3, frase: "Para o intervalo." },
  { id: "classic", nome: "CLASSIC", ml: 350, preco: 32.9, toppings: 4, frase: "O de todo dia." },
  { id: "works", nome: "WORKS", ml: 500, preco: 41.9, toppings: 5, frase: "Depois do treino." },
  { id: "the-oak", nome: "THE OAK", ml: 720, preco: 51.9, toppings: 6, frase: "Respeito total." },
];

export type ToppingId =
  | "banana" | "morango" | "granola" | "mel" | "leite-po" | "pacoca" | "coco" | "chia"
  | "mirtilo" | "kiwi" | "manga" | "amendoim" | "whey" | "pistache" | "nibs";

export interface Topping {
  id: ToppingId;
  nome: string;
  preco: number; // 0 = incluso no copo
  cor: string;
}

export const TOPPINGS: Topping[] = [
  { id: "banana", nome: "Banana", preco: 0, cor: "#F6D66B" },
  { id: "morango", nome: "Morango", preco: 0, cor: "#E2475B" },
  { id: "granola", nome: "Granola", preco: 0, cor: "#C98B45" },
  { id: "mel", nome: "Mel", preco: 0, cor: "#F0A42B" },
  { id: "leite-po", nome: "Leite em pó", preco: 0, cor: "#FBF6EC" },
  { id: "pacoca", nome: "Paçoca", preco: 0, cor: "#D9A86C" },
  { id: "coco", nome: "Coco ralado", preco: 0, cor: "#FFFFFF" },
  { id: "chia", nome: "Chia", preco: 0, cor: "#3B3540" },
  { id: "mirtilo", nome: "Mirtilo", preco: 4, cor: "#4C5FA8" },
  { id: "kiwi", nome: "Kiwi", preco: 3, cor: "#8CC152" },
  { id: "manga", nome: "Manga", preco: 3, cor: "#F59E2E" },
  { id: "amendoim", nome: "Pasta de amendoim", preco: 4, cor: "#B5733A" },
  { id: "whey", nome: "Whey", preco: 6, cor: "#EDE3D1" },
  { id: "pistache", nome: "Creme de pistache", preco: 7, cor: "#9BBF5E" },
  { id: "nibs", nome: "Nibs de cacau", preco: 3, cor: "#5A3626" },
];

export const toppingDe = (id: string) => TOPPINGS.find((t) => t.id === id);

export type CategoriaId = "bowls" | "smoothies" | "sorbet" | "para-levar" | "lifestyle";

export interface Categoria {
  id: CategoriaId;
  nome: string;
  chamada: string;
  texto: string;
  cor: string;
  imagem: string;
}

export const CATEGORIAS: Categoria[] = [
  { id: "bowls", nome: "Bowls", chamada: "O original, em camadas.", cor: "#F7B733",
    texto: "Açaí orgânico batido na hora, servido no copo e coberto pelos toppings que você quiser.", imagem: "/produtos/classico-1.jpg" },
  { id: "smoothies", nome: "Smoothies", chamada: "Açaí para levar no canudo.", cor: "#F08AA6",
    texto: "Açaí batido com fruta, cremoso o bastante para a colher e leve o bastante para o canudo.", imagem: "/produtos/smoothie-morango-1.jpg" },
  { id: "sorbet", nome: "Sorbet", chamada: "Gelado, liso, sem leite.", cor: "#B89BCB",
    texto: "A textura de sorvete com a fruta como base. Vegano, sem xarope e sem corante.", imagem: "/produtos/sorbet-acai-1.jpg" },
  { id: "para-levar", nome: "Para levar", chamada: "OAK em casa.", cor: "#9BBF5E",
    texto: "Potes para a geladeira de casa e kits para montar o seu bowl no café da manhã.", imagem: "/produtos/pote-1.jpg" },
  { id: "lifestyle", nome: "Lifestyle", chamada: "Para os OAKERS.", cor: "#F5EEE0",
    texto: "Itens para quem treina, viaja e leva o OAK junto. Peças conceituais deste projeto.", imagem: "/produtos/copo-termico-1.jpg" },
];

export const categoriaDe = (id: string) => CATEGORIAS.find((c) => c.id === id);

export interface Produto {
  id: string;
  nome: string;
  categoria: CategoriaId;
  resumo: string;
  descricao: string;
  toppings: ToppingId[];
  /** tamanhos que podem ser escolhidos; o preço é o do tamanho + `extra` */
  tamanhos?: TamanhoId[];
  preco: number; // preço de partida (sem tamanho) ou extra sobre o tamanho
  medida?: string;
  imagens: [string, string];
  cor: string; // cor de destaque da receita
  conceito: boolean;
  selos: string[];
  destaque?: boolean;
}

const img = (n: string): [string, string] => [`/produtos/${n}-1.jpg`, `/produtos/${n}-2.jpg`];
const BOWL: TamanhoId[] = ["classic", "works", "the-oak"];
const SMOOTHIE: TamanhoId[] = ["classic", "works"];
const VEG = ["Vegano", "Sem xarope", "Sem corante"];

export const PRODUTOS: Produto[] = [
  { id: "founders", nome: "Founder's Bowl", categoria: "bowls", tamanhos: BOWL, preco: 8, cor: "#F7B733", conceito: false, destaque: true,
    resumo: "Whey, pasta de amendoim, granola e banana.",
    descricao: "A receita mais pedida por quem sai do treino: açaí orgânico com proteína, a cremosidade da pasta de amendoim e a crocância da granola. Inspirada no bowl de mesmo nome do cardápio da marca.",
    toppings: ["whey", "amendoim", "granola", "banana"], imagens: img("founders"), selos: ["Proteico", "Sem xarope"] },
  { id: "pistache", nome: "Bowl Pistache", categoria: "bowls", tamanhos: BOWL, preco: 9, cor: "#9BBF5E", conceito: false, destaque: true,
    resumo: "Creme de pistache, pistache triturado e banana.",
    descricao: "O contraste do açaí gelado com o creme de pistache, salgadinho e verde. Banana para equilibrar. Inspirado no bowl de pistache do cardápio da marca.",
    toppings: ["pistache", "banana", "granola"], imagens: img("pistache"), selos: ["Sem xarope", "Sem corante"] },
  { id: "classico", nome: "Clássico Brasileiro", categoria: "bowls", tamanhos: BOWL, preco: 0, cor: "#F6D66B", conceito: false, destaque: true,
    resumo: "Banana, granola e mel.",
    descricao: "O açaí como se come em todo o Brasil: banana em rodelas, granola crocante e um fio de mel por cima. Simples, e por isso o favorito.",
    toppings: ["banana", "granola", "mel"], imagens: img("classico"), selos: VEG.slice(1) },
  { id: "tropical", nome: "Tropical", categoria: "bowls", tamanhos: BOWL, preco: 6, cor: "#F59E2E", conceito: true,
    resumo: "Manga, kiwi e coco ralado.",
    descricao: "Receita criada para este conceito: fruta ácida, fruta doce e o coco para lembrar a praia. Toda vegana.",
    toppings: ["manga", "kiwi", "coco"], imagens: img("tropical"), selos: VEG },
  { id: "vermelhas", nome: "Frutas Vermelhas", categoria: "bowls", tamanhos: BOWL, preco: 6, cor: "#E2475B", conceito: true,
    resumo: "Morango, mirtilo e granola.",
    descricao: "Receita criada para este conceito: o açaí encontra outras frutinhas escuras. Antioxidante em dobro, cor em triplo.",
    toppings: ["morango", "mirtilo", "granola"], imagens: img("vermelhas"), selos: VEG },
  { id: "cacau", nome: "Cacau & Paçoca", categoria: "bowls", tamanhos: BOWL, preco: 5, cor: "#B5733A", conceito: true,
    resumo: "Paçoca, nibs de cacau e banana.",
    descricao: "Receita criada para este conceito: o amargo do cacau, o doce da paçoca e a banana no meio do caminho. Brasileiro do começo ao fim.",
    toppings: ["pacoca", "nibs", "banana"], imagens: img("cacau"), selos: ["Sem xarope"] },

  { id: "smoothie-puro", nome: "Açaí Puro", categoria: "smoothies", tamanhos: SMOOTHIE, preco: -6, cor: "#6B3A86", conceito: false,
    resumo: "Só açaí batido. Mais nada.",
    descricao: "Para quem quer o sabor do fruto sem distração: açaí orgânico batido até ficar liso o bastante para o canudo.",
    toppings: [], imagens: img("smoothie-puro"), selos: VEG },
  { id: "smoothie-morango", nome: "Açaí & Morango", categoria: "smoothies", tamanhos: SMOOTHIE, preco: -3, cor: "#F08AA6", conceito: false, destaque: true,
    resumo: "Açaí, morango e banana batidos.",
    descricao: "O smoothie de entrada: morango e banana deixam o açaí mais doce e mais rosado.",
    toppings: ["morango", "banana"], imagens: img("smoothie-morango"), selos: VEG },
  { id: "smoothie-protein", nome: "Protein", categoria: "smoothies", tamanhos: SMOOTHIE, preco: 4, cor: "#B5733A", conceito: false,
    resumo: "Açaí, whey e pasta de amendoim.",
    descricao: "O pós-treino que cabe no canudo. Proteína, gordura boa e o açaí para dar energia.",
    toppings: ["whey", "amendoim"], imagens: img("smoothie-protein"), selos: ["Proteico", "Sem xarope"] },
  { id: "smoothie-manga", nome: "Açaí & Manga", categoria: "smoothies", tamanhos: SMOOTHIE, preco: -2, cor: "#F59E2E", conceito: true,
    resumo: "Camadas de açaí e manga.",
    descricao: "Criado para este conceito: duas camadas que se misturam no canudo, roxo embaixo e laranja em cima.",
    toppings: ["manga"], imagens: img("smoothie-manga"), selos: VEG },

  { id: "sorbet-acai", nome: "Sorbet de Açaí", categoria: "sorbet", preco: 14.9, medida: "Copo 150 ml", cor: "#6B3A86", conceito: false,
    resumo: "Liso, gelado e vegano.",
    descricao: "O açaí na textura de sorvete, sem leite e sem xarope. Uma bola generosa no copinho.",
    toppings: [], imagens: img("sorbet-acai"), selos: VEG },
  { id: "sorbet-morango", nome: "Sorbet Morango", categoria: "sorbet", preco: 14.9, medida: "Copo 150 ml", cor: "#F08AA6", conceito: true,
    resumo: "Açaí com morango, rosa e gelado.",
    descricao: "Criado para este conceito: o mesmo sorbet liso, com morango batido junto.",
    toppings: ["morango"], imagens: img("sorbet-morango"), selos: VEG },

  { id: "pote", nome: "OAK To Go 1 L", categoria: "para-levar", preco: 59.9, medida: "Pote 1 L", cor: "#9BBF5E", conceito: false, destaque: true,
    resumo: "Açaí puro para a geladeira de casa.",
    descricao: "Um litro do açaí da casa, pronto para o freezer. Monte quantos bowls quiser durante a semana.",
    toppings: [], imagens: img("pote"), selos: VEG },
  { id: "kit", nome: "Kit Café da Manhã", categoria: "para-levar", preco: 79.9, medida: "Pote 500 ml + granola + mel", cor: "#F7B733", conceito: true,
    resumo: "Açaí, granola e mel para montar em casa.",
    descricao: "Criado para este conceito: tudo o que você precisa para o primeiro bowl do dia, em porções para quatro manhãs.",
    toppings: ["granola", "mel"], imagens: img("kit"), selos: ["Sem xarope"] },

  { id: "copo-termico", nome: "Copo Térmico OAKER", categoria: "lifestyle", preco: 129.9, medida: "Inox, 600 ml", cor: "#B89BCB", conceito: true,
    resumo: "Mantém o smoothie gelado por horas.",
    descricao: "Peça conceitual: aço inox com parede dupla, tampa com canudo e acabamento fosco uva.",
    toppings: [], imagens: img("copo-termico"), selos: ["Conceito"] },
  { id: "bone", nome: "Boné Respect the OAK", categoria: "lifestyle", preco: 99.9, medida: "Algodão, ajuste traseiro", cor: "#F5EEE0", conceito: true,
    resumo: "Seis gomos, aba curva, roxo de verdade.",
    descricao: "Peça conceitual: boné de algodão em uva profundo, para o sol da corrida e da praia.",
    toppings: [], imagens: img("bone"), selos: ["Conceito"] },
];

export const produtoDe = (id: string) => PRODUTOS.find((p) => p.id === id);
export const tamanhoDe = (id: string) => TAMANHOS.find((t) => t.id === id);

/** preço de um item já com tamanho e toppings extras */
export function precoDe(p: Produto | undefined, tamanho?: string, extras: string[] = []) {
  const somaExtras = extras.reduce((s, id) => s + (toppingDe(id)?.preco ?? 0), 0);
  if (!p) {
    // Monte seu OAK
    return (tamanhoDe(tamanho ?? "")?.preco ?? 0) + somaExtras;
  }
  if (p.tamanhos) {
    const t = tamanhoDe(tamanho ?? p.tamanhos[0]) ?? tamanhoDe(p.tamanhos[0])!;
    const base = p.categoria === "smoothies" ? t.preco - 4 : t.preco;
    return base + p.preco;
  }
  return p.preco;
}

export const reais = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });
