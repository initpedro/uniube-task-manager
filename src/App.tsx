import { useState, FormEvent } from "react";
import { TarefasProvider, useTarefas, Filtro } from "./context/TarefasContext";
import ListaDeTarefas from "./components/ListaDeTarefas";
import "./App.css";

function FormularioTarefa() {
  const { adicionarTarefa } = useTarefas();
  const [texto, setTexto] = useState("");

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const titulo = texto.trim();
    if (titulo === "") return;
    adicionarTarefa(titulo);
    setTexto("");
  };

  return (
    <form className="formulario" onSubmit={enviar}>
      <input
        type="text"
        className="campo-texto"
        placeholder="O que precisa ser feito?"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
      />
      <div className="acoes-formulario">
        <button
          type="submit"
          className="botao-adicionar"
          disabled={texto.trim() === ""}
        >
          Adicionar tarefa
        </button>
      </div>
    </form>
  );
}

function Filtros() {
  const { filtro, definirFiltro } = useTarefas();

  const opcoes: { chave: Filtro; rotulo: string }[] = [
    { chave: "todas", rotulo: "Todas" },
    { chave: "concluidas", rotulo: "Concluídas" },
    { chave: "pendentes", rotulo: "Pendentes" },
  ];

  return (
    <div className="filtros">
      {opcoes.map((opcao) => (
        <button
          key={opcao.chave}
          className={`botao-filtro ${filtro === opcao.chave ? "ativo" : ""}`}
          onClick={() => definirFiltro(opcao.chave)}
        >
          {opcao.rotulo}
        </button>
      ))}
    </div>
  );
}

function App() {
  return (
    <TarefasProvider>
      <div className="pagina">
        <header className="cabecalho">
          <h1>Gerenciador de Tarefas</h1>
        </header>
        <Filtros />
        <FormularioTarefa />
        <ListaDeTarefas />
        <footer className="rodape">
          Criado por Pedro Henrique Ferreira Fonseca
        </footer>
      </div>
    </TarefasProvider>
  );
}

export default App;
