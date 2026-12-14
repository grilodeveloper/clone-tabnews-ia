# AGENTS.md

Instruções para qualquer agente de IA ou pessoa que trabalhe neste repositório.

## Sobre o projeto

Clone do [TabNews](https://www.tabnews.com.br) construído com ajuda de IA, como parte do curso
[curso.dev/ai](https://curso.dev/ai). O projeto cresce aos poucos, uma implementação de cada vez.

## Fontes da verdade

Este arquivo descreve princípios, não detalhes que mudam a cada implementação. Para o estado
atual, consulte sempre o próprio repositório:

- **Dependências e versões:** `package.json`
- **Comandos disponíveis:** seção `scripts` do `package.json`
- **Estrutura de pastas:** a árvore do repositório
- **Histórico e decisões:** `git log`

Se algo aqui contradizer o código, o código vale. Corrija este arquivo nesse caso.

## Stack

- Next.js com **Pages Router**: as rotas ficam em `pages/`. Não introduza o App Router sem que isso seja pedido.
- React
- JavaScript (sem TypeScript, a menos que seja pedido)

## Princípios

- **Mínimo necessário:** faça só o que foi pedido. Crie pastas, arquivos, dependências ou
  configurações apenas quando a tarefa exigir.
- **Versões fixas:** dependências sem `^` ou `~` (use `npm install --save-exact`).
- **Siga o que já existe:** antes de criar algo, veja como o código atual resolve problemas
  parecidos e mantenha o mesmo padrão.
- **Verifique antes de concluir:** rode o projeto e confirme que a mudança funciona.
- **Toda rota tem teste E2E:** cada rota precisa de um teste end-to-end que acessa o servidor e o
  banco de dados de verdade (sem mocks). Os testes rodam com `npm test`, com o banco no ar.

## Convenções

- Idioma: português, tanto nos commits quanto na comunicação.
- Branch principal: `main`.
- Não versione `node_modules`, `.next` nem arquivos com segredos (`.env` etc.).
- Todo commit passa por um hook de pre-commit (Husky + lint-staged) que roda ESLint e Prettier
  nos arquivos em stage e bloqueia o commit se houver erro. Corrija o problema apontado em vez
  de pular o hook (`--no-verify`). A configuração fica em `.husky/` e na chave `lint-staged` do
  `package.json`.

## Ambiente

O desenvolvimento costuma acontecer no GitHub Codespaces. O servidor de desenvolvimento do Next
usa a porta 3000, que o Codespaces expõe em `https://<CODESPACE_NAME>-3000.app.github.dev`
(ou pela aba **Ports** do editor).

## Manutenção deste arquivo

Atualize este arquivo só quando mudar um princípio, uma convenção ou a stack. Detalhes de uma
implementação específica não entram aqui.
