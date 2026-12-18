"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { chave, precoItem, useCarrinho, useTotais, usePronto, type Pedido } from "@/store/carrinho";
import { Miniatura, nomeItem, detalheItem, CarrinhoVazio } from "@/components/carrinho";
import { Copo } from "@/components/arte";
import { CURVA, Preco, Titulo } from "@/components/movimento";
import { cartaoValido, digitos, emailOk, mascara, validadeOk } from "@/lib/validacao";

type Modo = "entrega" | "retirada";
type Pagto = "pix" | "cartao";
interface Dados { nome: string; email: string; tel: string; cep: string; rua: string; numero: string; compl: string; bairro: string; cidade: string; loja: string; janela: string; cartao: string; validade: string; cvv: string; titular: string }
const VAZIO: Dados = { nome: "", email: "", tel: "", cep: "", rua: "", numero: "", compl: "", bairro: "", cidade: "", loja: "", janela: "agora", cartao: "", validade: "", cvv: "", titular: "" };
const LOJAS = ["Loja conceito Centro", "Loja conceito Parque", "Loja conceito Praia"];
const JANELAS = { agora: "Agora (30 a 40 min)", "12h": "Hoje, 12h às 12h30", "15h": "Hoje, 15h às 15h30", "18h": "Hoje, 18h às 18h30" } as const;
const TAXA = 7.9;

export default function Checkout() {
  const router = useRouter();
  const pronto = usePronto();
  const { itens, subtotal } = useTotais();
  const concluir = useCarrinho((s) => s.concluir);
  const [modo, setModo] = useState<Modo>("entrega");
  const [pagto, setPagto] = useState<Pagto>("pix");
  const [d, setD] = useState<Dados>(VAZIO);
  const [erros, setErros] = useState<Partial<Record<keyof Dados, string>>>({});
  const [cepInfo, setCepInfo] = useState("");
  const [enviando, setEnviando] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const entrega = modo === "entrega" ? TAXA : 0;
  const total = subtotal + entrega;

  const set = (k: keyof Dados, v: string) => { setD((x) => ({ ...x, [k]: v })); if (erros[k]) setErros((e) => ({ ...e, [k]: undefined })); };
  const etapas = [
    modo === "retirada" ? !!d.loja : !!(d.rua && d.numero && d.cidade),
    d.nome.trim().split(/\s+/).length > 1 && emailOk(d.email) && digitos(d.tel).length >= 10,
    pagto === "pix" || (cartaoValido(d.cartao) && validadeOk(d.validade) && d.cvv.length >= 3 && !!d.titular.trim()),
  ];
  const progresso = etapas.filter(Boolean).length / etapas.length;

  const buscarCep = async (cep: string) => {
    if (digitos(cep).length !== 8) return;
    setCepInfo("Buscando endereço…");
    try {
      const j = await (await fetch(`https://viacep.com.br/ws/${digitos(cep)}/json/`)).json();
      if (j.erro) { setCepInfo("CEP não encontrado. Preencha o endereço."); return; }
      setD((x) => ({ ...x, rua: j.logradouro || x.rua, bairro: j.bairro || x.bairro, cidade: j.localidade ? `${j.localidade}/${j.uf}` : x.cidade }));
      setCepInfo("");
    } catch { setCepInfo("Não deu para consultar o CEP agora. Preencha o endereço."); }
  };

  const validar = () => {
    const e: Partial<Record<keyof Dados, string>> = {};
    if (modo === "entrega") {
      if (digitos(d.cep).length !== 8) e.cep = "Digite um CEP com 8 números.";
      if (!d.rua.trim()) e.rua = "Informe a rua.";
      if (!d.numero.trim()) e.numero = "Informe o número.";
      if (!d.cidade.trim()) e.cidade = "Informe a cidade.";
    } else if (!d.loja) e.loja = "Escolha uma loja.";
    if (d.nome.trim().split(/\s+/).length < 2) e.nome = "Informe nome e sobrenome.";
    if (!emailOk(d.email)) e.email = "Digite um e-mail válido.";
    if (digitos(d.tel).length < 10) e.tel = "Digite um celular com DDD.";
    if (pagto === "cartao") {
      if (!cartaoValido(d.cartao)) e.cartao = "Número de cartão inválido. Use o de teste: 4242 4242 4242 4242.";
      if (!validadeOk(d.validade)) e.validade = "Validade inválida (MM/AA, no futuro).";
      if (digitos(d.cvv).length < 3) e.cvv = "CVV com 3 ou 4 números.";
      if (!d.titular.trim()) e.titular = "Nome como está no cartão.";
    }
    return e;
  };

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    const primeiro = Object.keys(e)[0];
    if (primeiro) { form.current?.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus(); return; }
    setEnviando(true);
    const numero = `OAK-${Math.floor(100000 + Math.random() * 900000)}`;
    const pedido: Pedido = {
      numero, data: new Date().toISOString(),
      itens: itens.map((i) => ({ ...i, preco: precoItem(i) })), subtotal, entrega, total,
      nome: d.nome.trim(), email: d.email.trim(), modo,
      endereco: modo === "entrega" ? `${d.rua}, ${d.numero}${d.compl ? ` (${d.compl})` : ""} · ${d.bairro ? `${d.bairro} · ` : ""}${d.cidade}` : d.loja,
      pagamento: pagto === "pix" ? "Pix (simulado)" : `Cartão final ${digitos(d.cartao).slice(-4)} (simulado)`,
      janela: JANELAS[d.janela as keyof typeof JANELAS],
    };
    setTimeout(() => { concluir(pedido); router.push(`/pedido/${numero}`); }, 1800);
  };

  if (!pronto) return <div className="abaixo h-screen" />;
  if (itens.length === 0 && !enviando) return <div className="abaixo pagina"><Titulo como="h1" imediato texto="Checkout." className="titulo text-[clamp(3.4rem,10vw,9rem)] text-uva" /><CarrinhoVazio /></div>;

  return (
    <div className="abaixo pagina pb-10">
      <Titulo como="h1" imediato texto="Checkout." className="titulo text-[clamp(3.4rem,10vw,9rem)] text-uva" />
      <div className="mt-4 rounded-2xl bg-sol/30 px-5 py-3 text-sm text-noite">
        <strong>Demonstração:</strong> nada é cobrado nem enviado. Para testar com cartão, use <span className="font-mono font-bold">4242 4242 4242 4242</span>, qualquer validade futura e qualquer CVV.
      </div>
      <Despejo progresso={progresso} />

      <form ref={form} onSubmit={enviar} noValidate className="mt-10 grid gap-12 *:min-w-0 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-12">
          <Etapa n={1} titulo="Como receber" ok={etapas[0]}>
            <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Como receber">
              {([["entrega", "Entrega", `${TAXA.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} · 30 a 40 min`], ["retirada", "Retirada", "grátis · pronto em 15 min"]] as const).map(([v, n, s]) => (
                <Opcao key={v} ativo={modo === v} onClick={() => setModo(v)} titulo={n} sub={s} nome="modo" />
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              {modo === "entrega" ? (
                <motion.div key="e" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.35, ease: CURVA }} className="mt-6 grid gap-4 sm:grid-cols-6">
                  <Campo k="cep" rotulo="CEP" className="sm:col-span-2" valor={d.cep} erro={erros.cep} inputMode="numeric" autoComplete="postal-code" onChange={(v) => { const m = mascara.cep(v); set("cep", m); void buscarCep(m); }} dica={cepInfo} />
                  <Campo k="rua" rotulo="Rua" className="sm:col-span-4" valor={d.rua} erro={erros.rua} autoComplete="address-line1" onChange={(v) => set("rua", v)} />
                  <Campo k="numero" rotulo="Número" className="sm:col-span-2" valor={d.numero} erro={erros.numero} inputMode="numeric" onChange={(v) => set("numero", v)} />
                  <Campo k="compl" rotulo="Complemento (opcional)" className="sm:col-span-4" valor={d.compl} onChange={(v) => set("compl", v)} autoComplete="address-line2" />
                  <Campo k="bairro" rotulo="Bairro (opcional)" className="sm:col-span-3" valor={d.bairro} onChange={(v) => set("bairro", v)} />
                  <Campo k="cidade" rotulo="Cidade/UF" className="sm:col-span-3" valor={d.cidade} erro={erros.cidade} onChange={(v) => set("cidade", v)} autoComplete="address-level2" />
                </motion.div>
              ) : (
                <motion.div key="r" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.35, ease: CURVA }} className="mt-6">
                  <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Loja para retirada" aria-describedby={erros.loja ? "erro-loja" : undefined}>
                    {LOJAS.map((l, i) => <Opcao key={l} ativo={d.loja === l} onClick={() => set("loja", l)} titulo={l} sub={`${(i + 1) * 1.2} km · fictícia`} nome="loja" />)}
                  </div>
                  {erros.loja && <p id="erro-loja" className="mt-2 text-sm font-semibold text-erro">{erros.loja}</p>}
                </motion.div>
              )}
            </AnimatePresence>
            <label className="mt-6 block">
              <span className="text-sm font-bold text-uva">Quando</span>
              <select name="janela" value={d.janela} onChange={(e) => set("janela", e.target.value)} className="campo mt-2">
                {Object.entries(JANELAS).map(([v, n]) => <option key={v} value={v}>{n}</option>)}
              </select>
            </label>
          </Etapa>

          <Etapa n={2} titulo="Seus dados" ok={etapas[1]}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Campo k="nome" rotulo="Nome e sobrenome" className="sm:col-span-2" valor={d.nome} erro={erros.nome} autoComplete="name" onChange={(v) => set("nome", v)} />
              <Campo k="email" rotulo="E-mail" tipo="email" valor={d.email} erro={erros.email} autoComplete="email" onChange={(v) => set("email", v)} />
              <Campo k="tel" rotulo="Celular" tipo="tel" valor={d.tel} erro={erros.tel} autoComplete="tel" inputMode="tel" onChange={(v) => set("tel", mascara.tel(v))} />
            </div>
          </Etapa>

          <Etapa n={3} titulo="Pagamento" ok={etapas[2]}>
            <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Forma de pagamento">
              <Opcao ativo={pagto === "pix"} onClick={() => setPagto("pix")} titulo="Pix" sub="código gerado ao confirmar" nome="pagto" />
              <Opcao ativo={pagto === "cartao"} onClick={() => setPagto("cartao")} titulo="Cartão" sub="crédito, à vista" nome="pagto" />
            </div>
            <AnimatePresence initial={false}>
              {pagto === "cartao" && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: CURVA }} className="overflow-hidden">
                  <div className="grid gap-4 pt-6 sm:grid-cols-4">
                    <Campo k="cartao" rotulo="Número do cartão" className="sm:col-span-4" valor={d.cartao} erro={erros.cartao} inputMode="numeric" autoComplete="off" onChange={(v) => set("cartao", mascara.cartao(v))} />
                    <Campo k="validade" rotulo="Validade" className="sm:col-span-1" valor={d.validade} erro={erros.validade} inputMode="numeric" autoComplete="off" placeholder="MM/AA" onChange={(v) => set("validade", mascara.validade(v))} />
                    <Campo k="cvv" rotulo="CVV" className="sm:col-span-1" valor={d.cvv} erro={erros.cvv} inputMode="numeric" autoComplete="off" onChange={(v) => set("cvv", digitos(v).slice(0, 4))} />
                    <Campo k="titular" rotulo="Nome no cartão" className="sm:col-span-2" valor={d.titular} erro={erros.titular} autoComplete="off" onChange={(v) => set("titular", v)} />
                  </div>
                  <p className="mt-3 text-xs text-noite/60">Os dados do cartão não são guardados nem enviados: o pedido registra só os 4 últimos números.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Etapa>
        </div>

        <aside className="h-fit rounded-[2rem] bg-uva p-7 text-creme lg:sticky lg:top-28">
          <p className="titulo text-3xl">Seu pedido</p>
          <ul className="mt-5 max-h-80 space-y-4 overflow-y-auto pr-1" data-lenis-prevent>
            {itens.map((i) => (
              <li key={chave(i)} className="flex gap-3">
                <Miniatura item={i} className="size-14 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold">{i.quantidade}× {nomeItem(i)}</p>
                  <p className="truncate text-xs text-lilas">{detalheItem(i)}</p>
                </div>
                <p className="text-sm tabular-nums">{(precoItem(i) * i.quantidade).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2 border-t border-creme/15 pt-5 text-sm">
            <div className="flex justify-between"><dt className="text-lilas">Subtotal</dt><dd><Preco valor={subtotal} /></dd></div>
            <div className="flex justify-between"><dt className="text-lilas">{modo === "entrega" ? "Entrega" : "Retirada"}</dt><dd><Preco valor={entrega} /></dd></div>
          </dl>
          <div className="mt-4 flex items-baseline justify-between"><span>Total</span><Preco valor={total} className="titulo text-4xl text-sol" /></div>
          <button type="submit" disabled={enviando} className="botao mt-7 w-full disabled:opacity-100">
            {enviando ? <span className="flex items-center gap-3"><CopoEnchendo /> Preparando seu pedido…</span> : "Confirmar pedido"}
          </button>
          <Link href="/carrinho" className="mt-4 block text-center text-sm font-semibold text-creme/80 underline underline-offset-2">Voltar ao carrinho</Link>
        </aside>
      </form>
    </div>
  );
}

/** Barra de progresso em forma de "despejo": a onda de açaí avança conforme as etapas ficam completas. */
function Despejo({ progresso }: { progresso: number }) {
  return (
    <div className="mt-8" aria-label={`Progresso do pedido: ${Math.round(progresso * 3)} de 3 etapas`} role="progressbar" aria-valuemin={0} aria-valuemax={3} aria-valuenow={Math.round(progresso * 3)}>
      <div className="relative h-4 overflow-hidden rounded-full bg-uva/10">
        <motion.div className="absolute inset-y-0 left-0 overflow-hidden rounded-full bg-uva" animate={{ width: `${Math.max(6, progresso * 100)}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }}>
          <svg className="absolute inset-y-0 right-0 h-full w-[200%] text-ameixa [animation:onda_1.2s_linear_infinite]" viewBox="0 0 80 8" preserveAspectRatio="none" aria-hidden>
            <path d="M0 4 Q5 0 10 4 T20 4 T30 4 T40 4 T50 4 T60 4 T70 4 T80 4 V8 H0Z" fill="currentColor" opacity="0.6" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}

function CopoEnchendo() {
  return (
    <span className="relative inline-block h-6 w-5 overflow-hidden" aria-hidden>
      <Copo cheio={false} className="absolute inset-0 h-full" />
      <motion.span className="absolute inset-x-[18%] bottom-[8%] rounded-b-sm bg-noite" initial={{ height: "0%" }} animate={{ height: "62%" }} transition={{ duration: 1.6, ease: "easeInOut" }} />
    </span>
  );
}

function Etapa({ n, titulo, ok, children }: { n: number; titulo: string; ok: boolean; children: ReactNode }) {
  return (
    <section aria-labelledby={`etapa-${n}`}>
      <div className="mb-6 flex items-center gap-3">
        <motion.span className="grid size-9 place-items-center rounded-full text-sm font-bold" animate={{ backgroundColor: ok ? "#F7B733" : "#4A1F60", color: ok ? "#240931" : "#F5EEE0", scale: ok ? [1, 1.25, 1] : 1 }} transition={{ duration: 0.4 }}>
          {ok ? "✓" : n}
        </motion.span>
        <h2 id={`etapa-${n}`} className="titulo text-3xl text-uva">{titulo}</h2>
      </div>
      {children}
    </section>
  );
}

function Opcao({ ativo, onClick, titulo, sub, nome }: { ativo: boolean; onClick: () => void; titulo: string; sub: string; nome: string }) {
  return (
    <label className={`relative flex cursor-pointer flex-col rounded-2xl border-2 p-4 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-sol ${ativo ? "border-uva bg-sol/25" : "border-uva/15 hover:border-uva/40"}`}>
      <input type="radio" name={nome} checked={ativo} onChange={onClick} className="sr-only" />
      <span className="font-bold text-uva">{titulo}</span>
      <span className="text-sm text-noite/65">{sub}</span>
      <motion.span className="absolute right-4 top-4 size-5 rounded-full border-2 border-uva" animate={{ backgroundColor: ativo ? "#4A1F60" : "rgba(0,0,0,0)", boxShadow: ativo ? "inset 0 0 0 3px #F5EEE0" : "inset 0 0 0 0px #F5EEE0" }} />
    </label>
  );
}

function Campo({ k, rotulo, valor, onChange, erro, tipo = "text", className = "", dica, ...r }: { k: keyof Dados; rotulo: string; valor: string; onChange: (v: string) => void; erro?: string; tipo?: string; className?: string; dica?: string } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange">) {
  const id = `c-${k}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-bold text-uva">{rotulo}</label>
      <input id={id} name={k} type={tipo} value={valor} onChange={(e) => onChange(e.target.value)} className="campo mt-2" aria-invalid={!!erro} aria-describedby={erro || dica ? `${id}-msg` : undefined} {...r} />
      <AnimatePresence>
        {(erro || dica) && <motion.p id={`${id}-msg`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`mt-1.5 text-sm ${erro ? "font-semibold text-erro" : "text-noite/65"}`}>{erro ?? dica}</motion.p>}
      </AnimatePresence>
    </div>
  );
}
