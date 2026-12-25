# Portfolio

Portfólio pessoal em React 19 + TypeScript, construído com Vite e publicado na Vercel (Analytics e Speed Insights).

## Requisitos

- Node.js 24 (ver `.nvmrc`; testado com v24.18.0)
- npm 11 (testado com 11.16.0)
- Git

## Instalação em outra máquina

```bash
git clone <url-do-repositorio>
cd portfolio
nvm use          # opcional, se usar nvm (nvm-windows: nvm install 24 && nvm use 24)
npm ci           # instala exatamente as versões do package-lock.json
npm run dev      # http://localhost:5173
```

Use `npm ci` (e não `npm install`) para reproduzir as mesmas versões do `package-lock.json`.

## Scripts

| Comando           | Descrição                                |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Servidor de desenvolvimento (Vite)       |
| `npm run build`   | Checagem de tipos (`tsc -b`) + build     |
| `npm run lint`    | ESLint                                   |
| `npm run preview` | Pré-visualiza o build de produção        |

## Dependências principais

- **Runtime:** `react`, `react-dom`, `@vercel/analytics`, `@vercel/speed-insights`
- **Dev:** `vite`, `@vitejs/plugin-react`, `typescript`, `eslint`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`

## Estrutura

- `src/components/` — seções da página (hero, about, projects, contact, header, footer, reveal, theme-toggle), cada uma com seu `.tsx` e `.css`
- `src/data/` — conteúdo (perfil, projetos, imagens do Sobre)
- `public/` — imagens estáticas
- `docs/design.md` — diretrizes de design
- `CLAUDE.md` — instruções para o Claude Code (commits com Conventional Commits em português)

## Observações

- `node_modules/`, `dist/`, `.claude/` e `AGENTS.md` estão no `.gitignore`.
- Não há variáveis de ambiente obrigatórias.
