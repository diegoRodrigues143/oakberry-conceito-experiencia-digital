# OAKBERRY · conceito de experiência digital

> **Projeto demonstrativo de portfólio, independente e não oficial.** Não tem vínculo, patrocínio nem aprovação da OAKBERRY.
> O nome OAKBERRY pertence aos seus donos. Nenhum pedido é processado e nenhum dado é enviado.
> Site oficial da marca: [oakberry.com](https://www.oakberry.com).

**Demonstração online:** https://oakberry-conceito-experiencia-digit.vercel.app

Uma releitura digital de uma marca de açaí: loja completa com cardápio, página de produto, um construtor de copo
("Monte seu OAK"), carrinho, checkout demonstrativo e confirmação de pedido, além das páginas da marca, contato e
"sobre este conceito". O foco do projeto é **movimento com propósito**.

## A linguagem de movimento: "Camadas"

Um bowl de açaí é feito em camadas. Todas as animações do site saem de cinco gestos, sempre os mesmos:

| Gesto | Onde aparece |
| --- | --- |
| **Despejar** | abertura (o nome enche de açaí), barra de progresso do checkout, copo enchendo ao confirmar |
| **Cair** | toppings que caem com mola no hero, no Monte seu OAK, no botão de adicionar e na confirmação |
| **Recortar em serra** | troca de página, botões, menu, galeria do produto (borda em zigue-zague, como a da marca) |
| **Empilhar** | história fixada "Da palmeira ao copo", copos dos tamanhos subindo em sequência |
| **Inclinar** | títulos que endireitam ao entrar, faixas que inclinam com a velocidade da rolagem |

Com "reduzir movimento" ligado no sistema, a rolagem suave é desligada, as seções fixadas viram páginas comuns e
as transições ficam instantâneas.

Direção criativa, pesquisa e fontes: [`docs/DIRECAO.md`](docs/DIRECAO.md).

## O que é da marca e o que foi criado

- **Referências públicas da marca:** paleta roxa e creme, títulos em itálico com serifa grossa, borda em zigue-zague,
  #RespectTheOAK, os quatro tamanhos de copo, receitas reais (Founder's Bowl, Bowl Pistache, smoothies, sorbet) e
  preços de referência de apps de entrega (2026).
- **Criado para este conceito:** layout, textos, ilustrações de toppings e copos (SVG), o construtor, as animações e
  as receitas marcadas como **"Receita conceito"** no cardápio.
- **Não usado:** logotipo, mascote, fontes e fotos da marca. O nome aparece em texto (Bitter, fonte livre);
  as fotos foram **geradas por computador** para este projeto.

## Tecnologia

Next.js 16 (App Router, páginas estáticas), React 19, TypeScript, Tailwind CSS 4, Motion, Lenis (rolagem suave),
Zustand (carrinho guardado no navegador) e Playwright para o teste de ponta a ponta.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Teste

Com o site rodando, `npm run teste` percorre: links internos e 404, fotos, abas e filtros do cardápio, ordenação,
tamanho e quantidade no produto, limite de toppings e preço no Monte seu OAK, carrinho (somar, remover), checkout
(erros com foco no primeiro campo, CEP, cartão inválido e válido), confirmação, formulário de contato, animações
ligadas sem erro e celular sem rolagem lateral, e falha se aparecer erro no console.

```bash
PORTA=3000 npm run teste
URL_BASE=https://oakberry-conceito-experiencia-digit.vercel.app npm run teste
```

Cartão de teste: `4242 4242 4242 4242`, qualquer validade futura e qualquer CVV. O número do cartão não é guardado.

---

Concepção e desenvolvimento: **DR Digital Studio**.
