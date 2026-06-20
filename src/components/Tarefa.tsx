import { useState, KeyboardEvent } from "react";
import { useTarefas, TarefaItem } from "../context/TarefasContext";

function Tarefa({ tarefa }: { tarefa: TarefaItem }) {
  const { alternarTarefa, editarTarefa, removerTarefa } = useTarefas();

  const [editando, setEditando] = useState(false);
  const [textoEditado, setTextoEditado] = useState(tarefa.titulo);
  const [confirmandoRemocao, setConfirmandoRemocao] = useState(false);

  const salvarEdicao = () => {
    const titulo = textoEditado.trim();
    if (titulo === "") return;
    editarTarefa(tarefa.id, titulo);
    setEditando(false);
  };

  const cancelarEdicao = () => {
    setTextoEditado(tarefa.titulo);
    setEditando(false);
  };

  const aoTeclar = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key === "Enter") salvarEdicao();
    if (evento.key === "Escape") cancelarEdicao();
  };

  if (editando) {
    return (
      <li className="tarefa editando">
        <input
          type="text"
          className="campo-edicao"
          value={textoEditado}
          onChange={(evento) => setTextoEditado(evento.target.value)}
          onKeyDown={aoTeclar}
          autoFocus
        />
        <div className="acoes-tarefa">
          <button className="botao-texto" onClick={salvarEdicao}>
            Salvar
          </button>
          <button className="botao-texto sutil" onClick={cancelarEdicao}>
            Cancelar
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={`tarefa ${tarefa.concluida ? "concluida" : ""}`}>
      <label className="tarefa-label">
        <input
          type="checkbox"
          className="checkbox-real"
          checked={tarefa.concluida}
          onChange={() => alternarTarefa(tarefa.id)}
        />
        <span className="checkbox-visual" aria-hidden="true" />
        <span className="titulo-tarefa">{tarefa.titulo}</span>
      </label>

      <div className="acoes-tarefa">
        {confirmandoRemocao ? (
          <>
            <span className="aviso-remocao">Excluir?</span>
            <button
              className="botao-texto perigo"
              onClick={() => removerTarefa(tarefa.id)}
            >
              Sim
            </button>
            <button
              className="botao-texto sutil"
              onClick={() => setConfirmandoRemocao(false)}
            >
              Não
            </button>
          </>
        ) : (
          <>
            <button
              className="botao-icone"
              onClick={() => setEditando(true)}
              aria-label="Editar tarefa"
              title="Editar"
            >
              ✎
            </button>
            <button
              className="botao-icone"
              onClick={() => setConfirmandoRemocao(true)}
              aria-label="Excluir tarefa"
              title="Excluir"
            >
              🗑
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default Tarefa;
