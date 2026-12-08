---
name: identidade-mfo
description: "Aplica a identidade visual da Minha Fisio Online (MFO), o atendimento de fisioterapia online da Dra. Janaina Martins: paleta lilás, Bricolage Grotesque Bold nos títulos e Plus Jakarta Sans no texto. Use sempre que Jana pedir página, quiz, post, carrossel, imagem de compartilhamento, apresentação ou documento da Minha Fisio Online, do @jannmartins ou do atendimento online, mesmo sem citar 'identidade' ou 'marca'. Para a FisioGeriatria, use a skill identidade-fg."
---

# Identidade visual | Minha Fisio Online

Definida em dezembro/2026, a partir da paleta escolhida por Jana e aplicada primeiro no quiz
"Será que o seu caso pode ser tratado online?".

## Cores
| Nome | Hex | Uso |
|---|---|---|
| Light Purple | `#8C73EA` | Cor-assinatura. Fundos grandes, palavra em destaque nos títulos (só a cor muda), números decorativos, barra de progresso. |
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
- **Títulos e destaques:** Bricolage Grotesque **Bold (700)**, escolhida por Jana em 08/12/2026
  (antes foram testadas Cormorant Garamond e Playfair Display). Entrelinha 1,1 e espaçamento levemente
  fechado (-0,6 px no site). A palavra-chave do título muda de cor, em `#8C73EA` (ou `#5B3FC4` em fundo
  lavanda), **sem itálico**: a Bricolage não tem itálico e o navegador inclinaria a letra artificialmente.
- **Texto, botões e formulários:** Plus Jakarta Sans 400, 500 e 600.
- Nunca usar a fonte de título em peso leve: o destaque visual é parte da marca.

```css
--mfo-roxo-claro: #8C73EA; --mfo-roxo: #5B3FC4; --mfo-lavanda: #D7C8FB; --mfo-lavanda-clara: #F3EEFE;
--mfo-branco: #FFFFFF; --mfo-preto: #000000; --mfo-suave: #57525F;
--mfo-titulo: "Bricolage Grotesque", system-ui, sans-serif;
--mfo-texto: "Plus Jakarta Sans", system-ui, sans-serif;
```
Google Fonts: `family=Bricolage+Grotesque:opsz,wght@12..96,700&family=Plus+Jakarta+Sans:wght@400;500;600`

## Estilo
- Imagem de compartilhamento sem faixa de "teste gratuito" ou tempo no topo: headline primeiro.
- Editorial e limpo: muito branco, moldura fina, nada de círculos decorativos, gradientes ou confete.
- Cantos arredondados suaves (12 a 14 px) em cartões; botões em pílula.
- Assinatura: "Dra. Janaina Martins" (sem acento), em Bricolage Grotesque Bold.

## Texto
Siga `docs/guia-de-copy.md` do repositório do quiz: uma voz só (primeira pessoa), "você" sem "te",
linguagem neutra de gênero, "para" e não "pra", botão diz o que acontece, sem promessa de resultado.
