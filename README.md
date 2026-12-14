# ARC Soluções Elétricas

Site institucional da ARC Soluções Elétricas — instalação, manutenção e SPDA em baixa tensão.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router + Turbopack)
- React 19 + TypeScript
- CSS global com design system próprio (`src/app/globals.css`)
- Ícones `lucide-react`

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # build de produção
npm run start   # servir o build
npm run lint    # ESLint
```

## Estrutura

```
src/
  app/
    page.tsx                    # Home
    servicos/                   # Lista + páginas dinâmicas /servicos/[slug]
    atendimento/                # Regiões + páginas /atendimento/[cidade]
    orcamento/                  # Formulário (envia para o WhatsApp)
    contato/                    # Canais de contato
    sobre-a-empresa/            # Institucional
    cobertura-nacional/         # Regiões atendidas
    sitemap.ts / robots.ts      # SEO
  components/                   # Header, Footer, formulário, ícones, logo
  data/
    site.ts                     # Marca, domínio, contatos e áreas atendidas
    seo-pages.ts                # Conteúdo/SEO dos serviços
    atendimento.ts              # Conteúdo/SEO das cidades
```

## Onde alterar dados

- **Marca, domínio, telefone, e-mail, endereço e cidades:** `src/data/site.ts`
- **Serviços (título, descrição, escopo, FAQ):** `src/data/seo-pages.ts`
- **Cidades (texto local, bairros, FAQ):** `src/data/atendimento.ts`
- **Cores e tipografia:** variáveis no topo de `src/app/globals.css`

## Posicionamento

A atuação é **exclusiva em baixa tensão (até 1 kV)**. O site deixa explícito que não são executados
serviços em média ou alta tensão, subestações ou intervenções na rede da concessionária.
