# TMR Fisioterapia: site

Site estático feito com Astro.

## Rodar no computador

Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:4321 no navegador. As mudanças aparecem na hora.

## Gerar a versão final

```bash
npm run build
npm run preview
```

A versão final fica na pasta `dist`.

## Onde mexer

| O que | Arquivo |
| --- | --- |
| Telefone, endereço, links, regiões de dor | `src/data/site.ts` |
| Cores, fontes e tamanhos | `src/styles/tokens.css` |
| Página inicial | `src/pages/index.astro` |
| Cabeçalho, rodapé, menu | `src/components/Header.astro`, `Footer.astro` |
| Posts do blog | `src/content/blog/*.md` |

As regras do projeto estão em `CLAUDE.md`.
