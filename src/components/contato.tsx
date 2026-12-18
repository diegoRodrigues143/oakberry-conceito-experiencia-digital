"use client";
import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { emailOk } from "@/lib/validacao";
import { ArteTopping } from "./arte";
import { MOLA } from "./movimento";
import { Sanfona } from "./detalhe-produto";

const ASSUNTOS = ["Pedido", "Elogio", "Sugestão de receita", "Franquia", "Imprensa", "Outro"];

export function FormContato() {
  const [d, setD] = useState({ nome: "", email: "", assunto: "Pedido", mensagem: "" });
  const [erros, setErros] = useState<Record<string, string>>({});
  const [ok, setOk] = useState(false);
  const ref = useRef<HTMLFormElement>(null);
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!d.nome.trim()) er.nome = "Como podemos te chamar?";
    if (!emailOk(d.email)) er.email = "Digite um e-mail válido.";
    if (d.mensagem.trim().length < 10) er.mensagem = "Escreva pelo menos 10 caracteres.";
    setErros(er);
    const k = Object.keys(er)[0];
    if (k) { ref.current?.querySelector<HTMLElement>(`[name="${k}"]`)?.focus(); return; }
    setOk(true);
  };
  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {ok ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[2rem] bg-uva p-10 text-center text-creme" role="status">
            <div className="flex justify-center gap-2">{["morango", "banana", "kiwi"].map((t, i) => (
              <motion.span key={t} initial={{ y: -60, opacity: 0, rotate: -40 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ ...MOLA, delay: 0.1 + i * 0.1 }}><ArteTopping id={t} tamanho={48} /></motion.span>
            ))}</div>
            <p className="titulo mt-6 text-4xl">Recebido, {d.nome.split(" ")[0]}!</p>
            <p className="mt-3 text-creme/80">Na demonstração a mensagem não sai daqui: nada foi enviado nem guardado.</p>
            <button type="button" onClick={() => { setOk(false); setD({ nome: "", email: "", assunto: "Pedido", mensagem: "" }); }} className="botao mt-7">Escrever outra</button>
          </motion.div>
        ) : (
          <motion.form key="f" ref={ref} onSubmit={enviar} noValidate exit={{ opacity: 0, y: -10 }} className="grid gap-5 sm:grid-cols-2">
            {([["nome", "Nome", "text", "name"], ["email", "E-mail", "email", "email"]] as const).map(([k, r, t, a]) => (
              <div key={k}>
                <label htmlFor={`ct-${k}`} className="text-sm font-bold text-uva">{r}</label>
                <input id={`ct-${k}`} name={k} type={t} autoComplete={a} value={d[k]} onChange={(e) => setD({ ...d, [k]: e.target.value })} className="campo mt-2" aria-invalid={!!erros[k]} aria-describedby={erros[k] ? `ct-${k}-e` : undefined} />
                {erros[k] && <p id={`ct-${k}-e`} className="mt-1.5 text-sm font-semibold text-erro">{erros[k]}</p>}
              </div>
            ))}
            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-bold text-uva">Assunto</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {ASSUNTOS.map((a) => (
                  <label key={a} className={`cursor-pointer rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-sol ${d.assunto === a ? "border-uva bg-uva text-creme" : "border-uva/20 text-uva hover:border-uva"}`}>
                    <input type="radio" name="assunto" value={a} checked={d.assunto === a} onChange={() => setD({ ...d, assunto: a })} className="sr-only" />{a}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="sm:col-span-2">
              <label htmlFor="ct-mensagem" className="text-sm font-bold text-uva">Mensagem</label>
              <textarea id="ct-mensagem" name="mensagem" rows={5} value={d.mensagem} onChange={(e) => setD({ ...d, mensagem: e.target.value })} className="campo mt-2 resize-y" aria-invalid={!!erros.mensagem} aria-describedby={erros.mensagem ? "ct-m-e" : undefined} />
              {erros.mensagem && <p id="ct-m-e" className="mt-1.5 text-sm font-semibold text-erro">{erros.mensagem}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" className="botao botao-roxo">Enviar mensagem</button>
              <p className="text-sm text-noite/60">Formulário de demonstração: nada é enviado.</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

const PERGUNTAS = [
  { p: "Este é o site da OAKBERRY?", r: "Não. É um conceito independente feito para portfólio, sem vínculo, patrocínio ou aprovação da marca. Pedidos, pagamentos e mensagens aqui são simulados." },
  { p: "O açaí tem açúcar?", r: "Segundo a marca, a base não leva xarope. O doce vem da fruta e dos toppings que você escolhe, como mel ou leite em pó." },
  { p: "Quantos toppings cabem no copo?", r: "Neste conceito: 3 no ONE, 4 no CLASSIC, 5 no WORKS e 6 no THE OAK. Nas lojas reais o limite varia por unidade." },
  { p: "Os preços são reais?", r: "São valores de referência baseados em preços públicos de 2026 em apps de delivery. Cada loja pratica o seu." },
  { p: "Meus dados ficam guardados?", r: "Só no seu navegador (carrinho e pedidos de teste). Nada vai para servidor, e dados de cartão nunca são guardados." },
];

export function Perguntas() {
  return (
    <div className="divide-y-2 divide-uva/10 border-y-2 border-uva/10">
      {PERGUNTAS.map((q, i) => <Sanfona key={q.p} titulo={q.p} aberta={i === 0}><p>{q.r}</p></Sanfona>)}
    </div>
  );
}
