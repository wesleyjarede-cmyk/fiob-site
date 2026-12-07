# Progresso — Site de apresentação do Fiob

Situação em **07/12/2026**.
Pasta do projeto: `C:\Users\e4u\Downloads\fiob-site`

## 1. Como abrir
1. Abra `index.html` no Chrome (não precisa de servidor).
2. Para testar no celular e no computador:
   `node ~/.claude/skills/site-premium/scripts/testar-site.mjs "C:/Users/e4u/Downloads/fiob-site" <pasta-de-capturas>`

## 2. O que já foi feito
- Site novo, do zero, inspirado no exemplo do Pinterest (EnDas, Dribbble): escuro, título grande e fino,
  composição de telas à direita com pedaços flutuando, linha de números, vitrine, carrossel, faixa de logos,
  chamada final e rodapé.
- Seções: abertura · clientes (vitrine com botão Celular/Computador) · benefícios (carrossel com setas) ·
  faixa de logos · como funciona (3 passos) · perguntas frequentes · chamada para o WhatsApp · rodapé.
- Clientes mostrados (autorizado pelo Wesley em 07/12/2026): Junin Corte, DuCorte, GB Barbearia, Mister Gustha.
  Prints tirados dos sites no ar em 07/12/2026 (`img/clientes/`). Cada cartão abre o site do cliente.
- Testado em 360px, 390px e 1280px: sem rolagem lateral, botões ≥ 44px, sem erros.

## 3. Pendências
- **[PREENCHER] número do WhatsApp do Fiob** em `js/config.js`. Sem ele, os botões "Quero o Fiob" levam ao fim
  da página e aparece o aviso "O número do WhatsApp ainda não foi configurado".
- [PREENCHER] Instagram do Fiob em `js/config.js` (o ícone só aparece quando preenchido).
- Não publicado. A página tem `noindex`; tirar ao publicar, se quiser aparecer no Google.
- Prints dos clientes envelhecem: se algum site mudar, tirar de novo.

## 4. Decisões importantes
- **Logo:** conceito "Dobra" (f com a ponta dobrada), aprovada em 07/12/2026. Fonte do desenho:
  `Desktop\claude code\fiob-nova-direcao\conceitos.js` (CONCEITOS[5]).
- **Cores** (`css/marca.css`): fundo #0A0A0A, texto #F4F1F0, apoio #A3A0A2, cartões #19191B,
  **rosé queimado #A95A66** (a dobra), rosé claro #DB9AA4 para textos pequenos no escuro.
- **Fonte:** Figtree (no projeto, `fonts/`). Títulos em peso 300, grandes e com letras próximas.
- **Assinatura visual:** o canto dobrado em rosé nas imagens (`.canto`) e os pedaços dobrados flutuando (`.peca`).
- **Textos só com o que o sistema faz de verdade** (conferido no site comercial antigo, 13/11/2026). Sem preços,
  sem números inventados. IA de gestão é recurso extra e não atende clientes; WhatsApp não é a integração oficial.
- O site comercial antigo (`Downloads\fiob\site-comercial`, logo azul) continua lá, intacto.
