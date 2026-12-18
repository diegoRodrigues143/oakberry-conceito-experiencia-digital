# OAKBERRY · conceito independente: pesquisa e direção criativa

> Projeto de portfólio **não oficial**, sem vínculo com a OAKBERRY. Nenhum arquivo da marca (logo, fotos, fontes,
> mascote) foi copiado: o wordmark é tipografado, as ilustrações são originais e todas as fotos foram geradas.

## 1. O que a pesquisa mostrou (dezembro de 2026)

| Tema | O que encontrei | Fonte |
|---|---|---|
| Origem | Fundada por Georgios Frangulis em 2016, primeira loja em shopping de São Paulo; franquia desde 2017; pensada para ser global desde o início | Portal do Franchising, Greek Herald |
| Tamanho | Mais de 1.100 lojas; Forbes Brasil (2026) fala em ~1.260 até o fim do ano, em 50+ países | InvestNews, Forbes Brasil |
| Posicionamento | "Fast food saudável": açaí orgânico, brasilidade, esporte e estilo de vida ativo; "Marca #1 de açaí do mundo" | oakberry.com, LSB |
| Comunicação | Hashtag **#RespectTheOAK**, clientes chamados de **OAKERS**, tom direto e jovem, muito esporte (tênis, surfe, corrida) | oakberry.com |
| Produto | Bowls com toppings à vontade e "milhões de boas escolhas"; smoothies; sorbet; To Go; drinks | oakberry.com |
| Tamanhos | **ONE 270 ml · CLASSIC 350 ml · WORKS 500 ml · THE OAK 720 ml** | oakberry.com, Rappi |
| Receitas | Founder's Bowl (whey, pasta de amendoim, granola, banana), Bowl Pistache; limites sugeridos de toppings por copo | Rappi (Tijuca, Itaim, Leblon) |
| Preços de referência | One R$ 26,99 · Classic R$ 32,99 · Works R$ 41,99 · The Oak / Founder's R$ 51,99 (variam por loja) | Rappi |
| Selos | Antioxidante, vegano, sem colesterol, sem gordura trans, sem conservantes, sem corantes, **sem xarope** | oakberry.com |
| Identidade | Roxo profundo `#4A1F60`, roxo-noite `#240931`, creme `#F5EEE0`, amarelo de chamada; slab serif pesada (itálica nos títulos); bordas em **zigue-zague**; arara-mascote nos copos | oakberry.com (estilos medidos), Brandfetch, QSR |

## 2. Referências de experiência (o que aproveitar, não copiar)

- **Marcas de bebida com troca de sabor** (Olipop, Poppi, Liquid Death): a cor da página muda com o sabor, o
  produto é o herói da tela. Aqui: a cor de fundo do produto se espalha a partir do botão clicado.
- **Sites premiados de produto** (Awwwards/FWA, estúdios como Locomotive, Lusion, Active Theory): rolagem
  suave, seções fixadas que se transformam, tipografia gigante cinética. Aqui: uma história fixada "da palmeira ao copo".
- **Construtores de produto** (Nike By You, configuradores de bowl de redes de fast casual): ver o resultado mudar
  a cada escolha. Aqui: o copo visto de cima recebe cada topping caindo.
- **Evitar**: cursor customizado (atrapalha acessibilidade), WebGL pesado (trava em celular), efeitos sem relação
  com a marca, contagem regressiva ou escassez falsa.

## 3. Ideia central: **"Camadas"**

Um OAK é feito em camadas: a base de açaí e os toppings caindo por cima. Toda a animação do site segue essa ideia,
e a **serra** (o zigue-zague da marca) é o recorte que revela cada camada.

| Gesto | Onde aparece | Regra de movimento |
|---|---|---|
| **Despejar** | abertura (o wordmark se enche de açaí), barra de progresso do checkout | onda que sobe, 1,2 s, sem quique |
| **Cair** | toppings no hero, no construtor, no "adicionado ao carrinho" | mola curta (rigidez 380, amortecimento 18): energia com peso |
| **Recortar em serra** | troca de página, menu, divisões de seção | a borda em zigue-zague varre a tela de baixo para cima |
| **Empilhar** | história da origem, tamanhos dos copos | camadas entram de lados diferentes conforme a rolagem |
| **Inclinar** | faixa #RespectTheOAK, títulos | a tipografia itálica inclina mais com a velocidade da rolagem e volta ao repouso |

Escolhas feitas de propósito:
- Uma única curva de entrada para textos (`0.22, 1, 0.36, 1`) e uma única mola para objetos.
- Nada pisca nem gira à toa; tudo que se move representa comida, camada ou recorte.
- **Movimento reduzido**: sem rolagem suave, sem paralaxe, sem quedas; o conteúdo aparece pronto.

## 4. Momentos-assinatura

1. **Abertura**: o wordmark OAKBERRY se enche de açaí de baixo para cima e uma serra levanta revelando a home.
2. **Hero**: o copo sobe, os toppings explodem para fora em mola e flutuam seguindo o mouse (profundidade em três
   planos). O título entra palavra por palavra, endireitando a itálica.
3. **Da palmeira ao copo**: seção fixada em quatro atos (floresta, fruto, polpa, OAK), cada imagem entra de um lado,
   o fundo muda do verde-floresta para o roxo.
4. **Escolha seu tamanho**: os quatro copos crescem em escala real (270 → 720 ml) conforme a rolagem.
5. **Monte seu OAK**: copo visto de cima; cada topping escolhido cai no copo e ocupa seu setor; o preço rola os dígitos.
6. **Página do produto**: ao trocar o tamanho, o copo muda de escala; ao trocar a receita relacionada, a cor se espalha.
7. **Carrinho**: a foto do item voa em arco até o ícone da sacola, que quica e mostra o número novo.

## 5. Identidade usada no conceito

- Cores: uva `#4A1F60`, noite `#240931`, ameixa `#6B3A86`, lilás `#B89BCB`, creme `#F5EEE0`, sol `#F7B733`,
  folha `#1F4D33` (só na história da floresta).
- Tipografia: **Bitter** 800–900 (slab, itálica nos títulos; substituta livre da slab da marca) + **DM Sans** no texto.
- Elementos gráficos originais: serra, toppings ilustrados em SVG, carimbo circular "#RespectTheOAK".
- Fotos: produto sobre fundo roxo com luz de sol dura (energia), vista de cima sobre creme (detalhe), estilo de vida
  com esporte e praia.
