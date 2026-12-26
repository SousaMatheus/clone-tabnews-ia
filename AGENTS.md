# Diretrizes para Agentes de IA

Este documento reúne orientações duradouras, padrões e o contexto fundamental do projeto para guiar qualquer agente de IA ou nova sessão de desenvolvimento.

---

## 1. Visão Geral do Projeto

- **Nome**: `clone-tabnews-ia`
- **Objetivo**: Implementação do clone do [TabNews](https://tabnews.com.br) fundamentado nas práticas e arquitetura ensinadas no **curso.dev**, desenvolvido com o auxílio de agentes de inteligência artificial.
- **Idioma da Aplicação / Documentação**: Português (`pt-BR`).

---

## 2. Tecnologias Principais

- **Ambiente**: Node.js
- **Framework**: [Next.js](https://nextjs.org/) utilizando **App Router** (`app/`)
- **Biblioteca de Interface**: React
- **Estilização**: CSS modular / nativo
- **Gerenciador de Pacotes**: npm

---

## 3. Comandos Essenciais

- `npm run dev`: Inicia o servidor de desenvolvimento local.
- `npm run build`: Executa o build de produção da aplicação.
- `npm run start`: Inicia a aplicação em modo de produção a partir do build gerado.

---

## 4. Convenções e Padrões de Desenvolvimento

1. **Estrutura de Rotas e Páginas**:
   - Siga o padrão do App Router do Next.js dentro do diretório `app/` (`page.js`, `layout.js`, `route.js`, etc.).
   - Separe responsabilidades de forma clara entre componentes de interface (UI) e regras de negócio / infraestrutura.

2. **Padrão de Commits**:
   - Utilize Conventional Commits (ex.: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`).
   - Mensagens preferencialmente em português ou inglês de forma consistente.
   - Ao realizar commits com auxílio de IA, inclua o trailer `Co-authored-by` ao final da mensagem (após uma linha em branco), conforme o agente/modelo utilizado:
     - **Antigravity (Google)**: `Co-authored-by: Antigravity <noreply@google.com>`
     - **Anthropic (Claude)**: `Co-authored-by: Claude <noreply@anthropic.com>`

3. **Fluxo de Branches (GitHub Flow)**:
   - Siga sempre o **GitHub Flow**: nunca faça alterações diretas na branch `main`.
   - Antes de iniciar uma nova tarefa, atualize a `main` local (`git checkout main && git pull origin main`) e crie uma nova branch descritiva a partir dela (ex.: `feat/...`, `fix/...`, `docs/...`, `chore/...`).
   - Ao concluir o trabalho, abra um Pull Request (PR) contra a `main`.
   - Após o merge do PR, atualize a `main` local e **apague a branch tanto localmente quanto remotamente**.

4. **Diretrizes para Agentes**:
   - **Testes E2E obrigatórios para rotas**: Toda rota (página ou endpoint de API) deve possuir um teste E2E que acesse o servidor e o banco de dados reais (sem mocks de servidor ou banco).
   - **Validação**: Sempre valide se a aplicação compila sem erros executando `npm run build` ou comandos equivalentes antes de concluir tarefas críticas.
   - **Preservação de Contexto**: Mantenha e respeite as convenções já estabelecidas no código existente.
   - **Simplicidade**: Adote soluções incrementais e com o menor número de dependências externas desnecessárias.
