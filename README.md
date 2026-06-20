# Gerenciador de Tarefas

Aplicação em React + TypeScript para adicionar tarefas, marcá-las como concluídas
e filtrá-las por status. As tarefas ficam salvas no navegador, então não se perdem
ao atualizar a página.

## Funcionalidades

- Adicionar tarefas através de um campo de texto e um botão (o botão só fica
  habilitado quando há texto digitado).
- Marcar e desmarcar tarefas como concluídas usando uma caixa de seleção.
- Editar o texto de uma tarefa diretamente na lista.
- Remover tarefas com uma confirmação antes da exclusão.
- Filtrar as tarefas por status: Todas, Concluídas e Pendentes.
- Persistência automática no `localStorage` (a lista sobrevive ao F5).

## Como o estado é gerenciado

O estado global fica em um Context (`src/context/TarefasContext.tsx`), montado com
`createContext`, `useContext` e `useReducer`. O reducer trata as ações de adicionar,
alternar, editar, remover e filtrar, sempre retornando um novo estado de forma
imutável (`spread`, `map` e `filter`), sem alterar a lista original.

O carregamento inicial lê os dados do `localStorage` e um `useEffect` salva a lista
sempre que ela muda. O estado local do campo de digitação e do modo de edição é
controlado com `useState` dentro dos próprios componentes.

## Componentes

- `App` — monta o provider, o cabeçalho, os filtros, o formulário e a lista.
- `ListaDeTarefas` — lê as tarefas do contexto e aplica o filtro selecionado.
- `Tarefa` — exibe uma tarefa individual com caixa de seleção, edição e exclusão.

## Como executar

```bash
yarn
yarn start
```

A aplicação abre em `http://localhost:3000`.

## Tecnologias

- React 18
- TypeScript
- Create React App

---

Criado por **Pedro Henrique Ferreira Fonseca**

Atividade para **Linguagem de Programação para a Internet** — Uniube
