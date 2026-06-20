import { useTarefas } from "../context/TarefasContext";
import Tarefa from "./Tarefa";

function ListaDeTarefas() {
  const { tarefas, filtro } = useTarefas();

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === "concluidas") return tarefa.concluida;
    if (filtro === "pendentes") return !tarefa.concluida;
    return true;
  });

  if (tarefasFiltradas.length === 0) {
    return <p className="lista-vazia">Nenhuma tarefa por aqui.</p>;
  }

  return (
    <ul className="lista-tarefas">
      {tarefasFiltradas.map((tarefa) => (
        <Tarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
}

export default ListaDeTarefas;
