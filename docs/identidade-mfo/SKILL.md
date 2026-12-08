---
name: identidade-mfo
description: "Aplica a identidade visual da Minha Fisio Online (MFO), o atendimento de fisioterapia online da Dra. Janaina Martins: paleta lilás, Cormorant Garamond em negrito nos títulos e Plus Jakarta Sans no texto. Use sempre que Jana pedir página, quiz, post, carrossel, imagem de compartilhamento, apresentação ou documento da Minha Fisio Online, do @jannmartins ou do atendimento online, mesmo sem citar 'identidade' ou 'marca'. Para a FisioGeriatria, use a skill identidade-fg."
---

# Identidade visual | Minha Fisio Online

Definida em dezembro/2026, a partir da paleta escolhida por Jana e aplicada primeiro no quiz
"Será que o seu caso pode ser tratado online?".

## Cores
| Nome | Hex | Uso |
|---|---|---|
| Light Purple | `#8C73EA` | Cor-assinatura. Fundos grandes, palavra em destaque nos títulos (itálico), números decorativos, barra de progresso. |
| Roxo profundo | `#5B3FC4` | Botões, links e textos em roxo. É o tom escuro do Light Purple. |
| Light Lavender | `#D7C8FB` | Selos, caixas de destaque, fundo de imagem de compartilhamento. |
| Lavanda clarinha | `#F3EEFE` | Fundo de opções marcadas e caixas "Você sabia?". |
| Total White | `#FFFFFF` | Fundo principal. |
| Total Black | `#000000` | Títulos e texto. |
| Cinza de apoio | `#57525F` | Legendas, notas, rodapé. |

### Regras de contraste (o público inclui muitas pessoas idosas)
- **Nunca texto branco sobre `#8C73EA`** em tamanho de leitura (contraste 3,6). Em `#8C73EA`, use texto preto.
- Botão com letra branca: sempre `#5B3FC4` (contraste 7,1).
- `#8C73EA` sobre branco só em título grande e negrito (a partir de 24 px).
- Sobre `#D7C8FB`, texto preto ou `#5B3FC4`.

## Fontes
- **Títulos:** Cormorant Garamond **Bold (700)**. A palavra-chave do título vai em itálico bold, em `#8C73EA`
  (ou `#5B3FC4` em fundo lavanda). Números com `font-variant-numeric: lining-nums`.
- **Texto, botões e formulários:** Plus Jakarta Sans 400, 500 e 600.
- A Cormorant tem traços finos e o Bold (700) é o peso máximo dela. Para o destaque que Jana quer,
  encorpe com contorno: `-webkit-text-stroke: .025em currentColor; paint-order: stroke fill;`
  (em imagens, o mesmo efeito com um traço fino da própria cor). Nunca use Cormorant em peso leve.
- Os acentos da Cormorant são altos e levemente inclinados. É o desenho da fonte, não erro.

```css
--mfo-roxo-claro: #8C73EA; --mfo-roxo: #5B3FC4; --mfo-lavanda: #D7C8FB; --mfo-lavanda-clara: #F3EEFE;
--mfo-branco: #FFFFFF; --mfo-preto: #000000; --mfo-suave: #57525F;
--mfo-titulo: "Cormorant Garamond", Georgia, serif;
--mfo-texto: "Plus Jakarta Sans", system-ui, sans-serif;
```
Google Fonts: `family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600`

## Estilo
- Imagem de compartilhamento sem faixa de "teste gratuito" ou tempo no topo: headline primeiro.
- Editorial e limpo: muito branco, moldura fina, nada de círculos decorativos, gradientes ou confete.
- Cantos arredondados suaves (12 a 14 px) em cartões; botões em pílula.
- Assinatura: "Dra. Janaina Martins" (sem acento), em Cormorant itálico bold.

## Texto
Siga `docs/guia-de-copy.md` do repositório do quiz: uma voz só (primeira pessoa), "você" sem "te",
linguagem neutra de gênero, "para" e não "pra", botão diz o que acontece, sem promessa de resultado.
