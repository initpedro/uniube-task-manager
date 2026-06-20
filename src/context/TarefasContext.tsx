import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  ReactNode,
} from "react";

const CHAVE_ARMAZENAMENTO = "gerenciador-de-tarefas";

export interface TarefaItem {
  id: number;
  titulo: string;
  concluida: boolean;
}

export type Filtro = "todas" | "concluidas" | "pendentes";

interface Estado {
  tarefas: TarefaItem[];
  filtro: Filtro;
}

type Acao =
  | { tipo: "ADICIONAR"; titulo: string }
  | { tipo: "ALTERNAR"; id: number }
  | { tipo: "EDITAR"; id: number; titulo: string }
  | { tipo: "REMOVER"; id: number }
  | { tipo: "FILTRAR"; filtro: Filtro };

interface TarefasContextValor {
  tarefas: TarefaItem[];
  filtro: Filtro;
  adicionarTarefa: (titulo: string) => void;
  alternarTarefa: (id: number) => void;
  editarTarefa: (id: number, titulo: string) => void;
  removerTarefa: (id: number) => void;
  definirFiltro: (filtro: Filtro) => void;
}

const TarefasContext = createContext<TarefasContextValor | undefined>(undefined);

const estadoInicial: Estado = {
  tarefas: [],
  filtro: "todas",
};

function carregarEstadoInicial(): Estado {
  try {
    const salvo = localStorage.getItem(CHAVE_ARMAZENAMENTO);
    if (!salvo) return estadoInicial;
    const tarefas = JSON.parse(salvo) as TarefaItem[];
    return { ...estadoInicial, tarefas };
  } catch {
    return estadoInicial;
  }
}

function tarefasReducer(estado: Estado, acao: Acao): Estado {
  switch (acao.tipo) {
    case "ADICIONAR": {
      const novaTarefa: TarefaItem = {
        id: Date.now(),
        titulo: acao.titulo,
        concluida: false,
      };
      return {
        ...estado,
        tarefas: [...estado.tarefas, novaTarefa],
      };
    }
    case "ALTERNAR": {
      return {
        ...estado,
        tarefas: estado.tarefas.map((tarefa) =>
          tarefa.id === acao.id
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa
        ),
      };
    }
    case "EDITAR": {
      return {
        ...estado,
        tarefas: estado.tarefas.map((tarefa) =>
          tarefa.id === acao.id ? { ...tarefa, titulo: acao.titulo } : tarefa
        ),
      };
    }
    case "REMOVER": {
      return {
        ...estado,
        tarefas: estado.tarefas.filter((tarefa) => tarefa.id !== acao.id),
      };
    }
    case "FILTRAR": {
      return {
        ...estado,
        filtro: acao.filtro,
      };
    }
    default:
      return estado;
  }
}

export function TarefasProvider({ children }: { children: ReactNode }) {
  const [estado, dispatch] = useReducer(
    tarefasReducer,
    estadoInicial,
    carregarEstadoInicial
  );

  useEffect(() => {
    localStorage.setItem(
      CHAVE_ARMAZENAMENTO,
      JSON.stringify(estado.tarefas)
    );
  }, [estado.tarefas]);

  const adicionarTarefa = (titulo: string) => {
    dispatch({ tipo: "ADICIONAR", titulo });
  };

  const alternarTarefa = (id: number) => {
    dispatch({ tipo: "ALTERNAR", id });
  };

  const editarTarefa = (id: number, titulo: string) => {
    dispatch({ tipo: "EDITAR", id, titulo });
  };

  const removerTarefa = (id: number) => {
    dispatch({ tipo: "REMOVER", id });
  };

  const definirFiltro = (filtro: Filtro) => {
    dispatch({ tipo: "FILTRAR", filtro });
  };

  const valor: TarefasContextValor = {
    tarefas: estado.tarefas,
    filtro: estado.filtro,
    adicionarTarefa,
    alternarTarefa,
    editarTarefa,
    removerTarefa,
    definirFiltro,
  };

  return (
    <TarefasContext.Provider value={valor}>{children}</TarefasContext.Provider>
  );
}

export function useTarefas(): TarefasContextValor {
  const contexto = useContext(TarefasContext);
  if (contexto === undefined) {
    throw new Error("useTarefas precisa estar dentro de um TarefasProvider");
  }
  return contexto;
}
