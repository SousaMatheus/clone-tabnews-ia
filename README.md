# clone-tabnews-ia

Implementação do clone do [TabNews](https://www.tabnews.com.br) fundamentada nas práticas e arquitetura do **curso.dev**, desenvolvida com auxílio de agentes de IA.

## Destaques até agora

- **Next.js 16 (App Router) + React 19**: aplicação estruturada em `app/` com CSS nativo e mínimo de dependências externas.
- **Página inicial em tempo real**: página _Em construção_ que consulta a API pública do TabNews a cada acesso (`X-Pagination-Total-Rows`) com `Suspense` e efeito de confetes carregado sob demanda (`next/dynamic` sem SSR).
- **Quality Gate local**: validação automática no `pre-commit` com **Husky** + **lint-staged**, garantindo **ESLint** (Next.js Core Web Vitals) e **Prettier** antes de cada commit.
- **CI e revisão em Pull Requests**:
  - Workflow do **GitHub Actions** (`.github/workflows/linting.yml`) executando **ESLint** e **Prettier** em paralelo nos PRs.
  - Revisão automatizada de código com **CodeRabbit** e deploy de preview na **Vercel**.
- **Diretrizes para agentes de IA**: contexto, convenções e padrão de commits (incluindo `Co-authored-by`) centralizados em [`AGENTS.md`](./AGENTS.md) e referenciados por [`CLAUDE.md`](./CLAUDE.md).

## Pré-requisitos

- **Node.js** `>= 20.9.0` (recomendado **Node 24 LTS** para compatibilidade total com `next@16` e `lint-staged@17`)
- **npm**

## Como executar localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Comandos principais

| Comando                | Descrição                                                |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Inicia o servidor de desenvolvimento local               |
| `npm run build`        | Gera o build de produção                                 |
| `npm run start`        | Inicia a aplicação em modo de produção a partir do build |
| `npm run lint`         | Executa a análise estática com ESLint                    |
| `npm run format`       | Formata os arquivos do projeto com Prettier              |
| `npm run format:check` | Verifica a formatação com Prettier sem alterar arquivos  |

## Estrutura do projeto

```text
├── .github/workflows/linting.yml  # CI de ESLint e Prettier em PRs
├── .husky/pre-commit              # Hook local com lint-staged
├── app/
│   ├── layout.js                  # Layout raiz e metadados
│   ├── page.js                    # Página inicial com contador do TabNews
│   ├── confetti.js                # Efeito de confetes (client-side / lazy)
│   ├── globals.css                # Estilos globais
│   └── utils/format-date.js       # Utilitário de formatação de datas
├── AGENTS.md                      # Diretrizes para agentes de IA
├── CLAUDE.md                      # Referência para agentes Claude
├── eslint.config.mjs              # Configuração Flat Config do ESLint
└── .prettierrc                    # Regras de formatação do Prettier
```
