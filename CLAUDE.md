# Site TMR Fisioterapia: regras do projeto

Site da clínica do Thiago Rodriguez (fisioterapeuta e osteopata, Campinas). Cliente da SHEEP³.
Programador: Alan. Leia este arquivo inteiro antes de mexer no código.

## Fonte da verdade

- **Design:** Figma, arquivo `JIEVmuZzcmc7eqNjMpN3IW`.
  - Página "Protótipo — Site TMR": desktop em 1366 px (Home `77:999`, Coluna `11:7`, Esporte `11:149`, VIVA 50+ `11:271`, Online `11:375`, Sobre `12:98`, Blog `12:198`, Post `12:322`, Contato `12:423`).
  - Página "Protótipo — Celular": celular em 390 px (Home `190:1562`, Tratamento `193:1563`, Sobre `193:1686`, Blog `193:1775`, Post `193:1869`, Contato `193:1948`, Menu `195:1626`).
  - A página "Estúdio" é a cópia livre do Alan. Não usar como referência sem ele pedir.
- **Regras de marca:** brand book "TMR Fisioterapia" (design system no Claude). Os tokens estão em `src/styles/tokens.css`.
- Em caso de dúvida entre o Figma e o código, pergunte ao Alan. Não invente.

## Como trabalhar

1. Pesquise antes de construir. Depois apresente no máximo 2 ou 3 opções. Só construa depois da escolha.
2. Não adicione funções, bibliotecas ou código que não foram pedidos.
3. Faça um passo de cada vez e confirme antes de passar para o próximo.
4. Nomes de arquivos, componentes e variáveis em inglês. Textos do site e comentários em português.

## Acessibilidade (obrigatório)

- Texto corrido com no mínimo 16 px. Textos de apoio, legendas e datas com 14 px. Rótulos em caixa alta com 12 px. Nada abaixo disso, nem para caber na tela: encurte o texto ou reorganize o bloco.
- Área de toque de pelo menos 44 × 44 px em botões e links no celular.
- Contraste mínimo WCAG AA. `orange-500` sobre branco é proibido em texto (2,4:1): use `orange-700`.
- Nada pode quebrar nem pedir rolagem lateral em 320 px (WCAG 1.4.10).
- Todo movimento automático com mais de 5 s precisa de botão de pausa (WCAG 2.2.2) e respeita "reduzir movimento".
- Foco do teclado sempre visível. Imagens com `alt` que descreve a cena.

## Escrita

- Zero travessões. Frases curtas, sem jargão, falando com o paciente por "você".
- Proibidas as palavras "alavancar", "robusto" e "jornada".
- Regras do COFFITO: nunca prometer resultado ("cura", "acabe com a dor"). Depoimento, foto ou vídeo de paciente só com autorização por escrito.
- "Especialista" e "Fisioterapia especializada" estão liberados (RQE confirmado em 03/12/2026).

## Visual

- Escada do "Como funciona": o homem colorido do Alan (coque, barba grisalha, roupa preta, tênis laranja), animado por quadros em `public/img/stairs-runner.webp` (15 quadros: 0 a 7 corrida, 8 a 12 salto, 13 virando, 14 de frente; gerados no Gemini a partir da imagem do Alan). No desktop corre no bloco 01, salta para o 02, salta para o 03, vira e para olhando para nós. Corre de novo toda vez que a seção sai e volta à tela. No celular e com "reduzir movimento", aparece parado de frente no bloco 03. O Hexa saiu em 15/12.
- Fontes: só Montserrat (títulos, rótulos, botões) e Nunito Sans (texto). Montserrat Alternates não é usada.
- Azul e preto na base, laranja só em detalhes. Rodapé sempre preto.
- Botões com cantos de 6 px (decisão de 15/12: vale o Figma, não a pílula).
- Ícones de uma coleção só (Lucide, traço 2 px).
- **Cada bloco de informação cabe inteiro na tela** (referência: 1366 × 625, ou seja 544 px abaixo do cabeçalho; nas páginas de tratamento, 484 px por causa da barra "Outra região"). Só passe da borda de propósito, quando a intenção for chamar a pessoa para continuar rolando.
- Responsivo do celular para o desktop: CSS base é o do celular, `min-width: 640px` e `min-width: 1024px` acrescentam regras.

## Stack

- Astro (site estático), sem framework de interface. Scripts pequenos dentro dos componentes.
- Fontes servidas pelo próprio site (`@fontsource`), sem chamar o Google Fonts.
- Blog: posts em Markdown em `src/content/blog`. O painel Sveltia CMS e o login entram depois que o site estiver no ar.
- Hospedagem: Cloudflare Workers (static assets), na conta do Alan. Configuração em `wrangler.jsonc`.

## Pendências de conteúdo

- Textos de cada região do "Onde dói?" (hoje em lorem ipsum, em `src/data/site.ts`).
- Fotos (lista no documento da Priscila). Hoje o componente `Photo` mostra um espaço reservado.
- Respostas das perguntas frequentes e posts reais do blog do Wix.
- Página de política de privacidade e aviso de cookies (LGPD).
- Envio da newsletter (Resend).
