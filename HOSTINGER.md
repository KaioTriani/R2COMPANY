# Publicação na Hostinger

O site é um app **Next.js (Node.js)**. Todas as páginas são geradas de forma estática no build.

## Configuração do app Node.js (hPanel > Websites > Node.js)

| Campo | Valor |
| --- | --- |
| Repositório | `KaioTriani/R2COMPANY` |
| Branch | `main` |
| Framework | Next.js |
| Versão do Node | 22.x (mínimo 20.9) |
| Comando de instalação | `npm install` (padrão da Hostinger) |
| Comando de build | `npm run build` |
| Comando de start | `npm start` |
| Diretório de saída | `.next` |

### Por que o build usa webpack

O servidor de build da Hostinger tem uma GLIBC antiga (abaixo de 2.29). O compilador nativo do
Next.js (SWC, que também move o Turbopack) exige GLIBC 2.30, então lá ele não carrega. Por isso:

- `npm run build` roda `next build --webpack`: o Next baixa sozinho o SWC em WebAssembly e compila normalmente;
- a configuração fica em `next.config.mjs` (JavaScript puro, não precisa ser compilada);
- o Tailwind roda pelo PostCSS (`postcss.config.mjs`). Os binários do Tailwind pedem só GLIBC 2.14.

Não volte para `next.config.ts` nem para `next build` com Turbopack, ou o deploy volta a falhar.

O `next start` usa a porta definida pela Hostinger na variável `PORT`.
Com o deploy automático do GitHub ligado, cada push na `main` gera um novo build.

## Antes de apontar o domínio

1. Ajuste `SITE.url` em `src/content/site.ts` para o domínio final (usado no sitemap, robots e Open Graph).
2. Confirme o e-mail em `SITE.email` (hoje é um placeholder).
3. Se receber os arquivos da Neue Montreal, siga a instrução em `src/app/globals.css`.

## Rodar localmente

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build && npm start
```
