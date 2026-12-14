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
    admin/                      # Painel interno (login, visão geral, documentos)
    sitemap.ts / robots.ts      # SEO
  components/                   # Header, Footer, formulário, ícones, logo
  lib/admin-auth.ts             # Sessão e senha do painel
  proxy.ts                      # Protege /admin
  data/
    site.ts                     # Marca, domínio, contatos e áreas atendidas
    seo-pages.ts                # Conteúdo/SEO dos serviços
    atendimento.ts              # Conteúdo/SEO das cidades
```

## Painel interno (`/admin`)

Área restrita com senha, onde ficam os documentos da empresa.

1. Copie `.env.example` para `.env.local` e defina `ADMIN_PASSWORD` e `ADMIN_SECRET`.
2. Acesse `/admin` (ou o link **Área restrita** no rodapé) e informe a senha.
3. Em **Documentos** há três modelos: proposta comercial, ordem de serviço e recibo.
4. Preencha, salve o cliente se quiser reaproveitar e clique em **Imprimir / PDF** (A4, com assinaturas).

O rascunho e o cadastro de clientes ficam no `localStorage` do navegador — não vão para o servidor.
A sessão é um cookie `httpOnly` assinado com `ADMIN_SECRET`, válido por 7 dias.

## Onde alterar dados

- **Marca, domínio, telefone, e-mail, endereço e cidades:** `src/data/site.ts`
- **Serviços (título, descrição, escopo, FAQ):** `src/data/seo-pages.ts`
- **Cidades (texto local, bairros, FAQ):** `src/data/atendimento.ts`
- **Cores e tipografia:** variáveis no topo de `src/app/globals.css`

## Posicionamento

A atuação é **exclusiva em baixa tensão (até 1 kV)**. O site deixa explícito que não são executados
serviços em média ou alta tensão, subestações ou intervenções na rede da concessionária.
