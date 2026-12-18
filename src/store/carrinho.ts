"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useSyncExternalStore } from "react";
import { produtoDe, tamanhoDe, toppingDe, precoDe } from "@/dados/cardapio";

export const MONTE = "monte-seu-oak";

/** Um item do carrinho: produto do cardápio ou um OAK montado (produtoId = MONTE). */
export interface Item {
  produtoId: string;
  tamanho: string | null;
  toppings: string[]; // só no Monte seu OAK
  quantidade: number;
}

export interface Pedido {
  numero: string;
  data: string;
  itens: (Item & { preco: number })[];
  subtotal: number;
  entrega: number;
  total: number;
  nome: string;
  email: string;
  modo: "entrega" | "retirada";
  endereco: string;
  pagamento: string;
  janela: string;
}

export const MAX_POR_ITEM = 9;
export const chave = (i: Pick<Item, "produtoId" | "tamanho" | "toppings">) =>
  `${i.produtoId}|${i.tamanho ?? ""}|${[...i.toppings].sort().join(".")}`;

export const precoItem = (i: Item) =>
  i.produtoId === MONTE ? precoDe(undefined, i.tamanho ?? "", i.toppings) : precoDe(produtoDe(i.produtoId), i.tamanho ?? undefined);

const valido = (i: Item) =>
  i.produtoId === MONTE
    ? !!tamanhoDe(i.tamanho ?? "") && i.toppings.every((t) => toppingDe(t))
    : !!produtoDe(i.produtoId);

interface Estado {
  itens: Item[];
  pedidos: Pedido[];
  adicionar: (i: Item) => void;
  quantidade: (k: string, q: number) => void;
  remover: (k: string) => void;
  concluir: (p: Pedido) => void;
}

/** Carrinho e pedidos ficam só no navegador (localStorage). */
export const useCarrinho = create<Estado>()(
  persist(
    (set) => ({
      itens: [],
      pedidos: [],
      adicionar: (n) => set((s) => {
        const i = s.itens.findIndex((x) => chave(x) === chave(n));
        if (i < 0) return { itens: [{ ...n, quantidade: Math.min(MAX_POR_ITEM, n.quantidade) }, ...s.itens] };
        const itens = [...s.itens];
        itens[i] = { ...itens[i], quantidade: Math.min(MAX_POR_ITEM, itens[i].quantidade + n.quantidade) };
        return { itens };
      }),
      quantidade: (k, q) => set((s) => ({ itens: s.itens.map((i) => (chave(i) === k ? { ...i, quantidade: Math.max(1, Math.min(MAX_POR_ITEM, q)) } : i)) })),
      remover: (k) => set((s) => ({ itens: s.itens.filter((i) => chave(i) !== k) })),
      concluir: (p) => set((s) => ({ pedidos: [p, ...s.pedidos].slice(0, 10), itens: [] })),
    }),
    {
      name: "oak-conceito",
      version: 1,
      skipHydration: true,
      partialize: ({ itens, pedidos }) => ({ itens, pedidos }),
      merge: (salvo, atual) => {
        const s = (salvo ?? {}) as Partial<Estado>;
        return { ...atual, ...s, itens: (s.itens ?? []).filter(valido) };
      },
    },
  ),
);

export const usePronto = () =>
  useSyncExternalStore((f) => useCarrinho.persist.onFinishHydration(f), () => useCarrinho.persist.hasHydrated(), () => false);

export function useTotais() {
  const itens = useCarrinho((s) => s.itens);
  const subtotal = itens.reduce((t, i) => t + precoItem(i) * i.quantidade, 0);
  const unidades = itens.reduce((t, i) => t + i.quantidade, 0);
  return { itens, subtotal, unidades };
}

type Painel = "carrinho" | "menu" | null;
/** Painéis abertos e o "voo" do item até o ícone do carrinho. */
export const useUI = create<{
  painel: Painel;
  voo: { src: string; de: DOMRect; id: number } | null;
  abrir: (p: Painel) => void;
  fechar: () => void;
  voar: (src: string, de: DOMRect) => void;
  pousou: () => void;
}>()((set) => ({
  painel: null,
  voo: null,
  abrir: (painel) => set({ painel }),
  fechar: () => set({ painel: null }),
  voar: (src, de) => set({ voo: { src, de, id: Date.now() } }),
  pousou: () => set({ voo: null }),
}));
