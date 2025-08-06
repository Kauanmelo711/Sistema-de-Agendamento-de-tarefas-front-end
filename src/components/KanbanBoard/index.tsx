import React, { use, useEffect, useState } from "react";
import KanbanColumn from "../KanbanColumn";
import { BoardContainer } from "./style";
import { DragDropContext, Droppable, type DropResult } from "@hello-pangea/dnd";
import { getTasksApi, updateTaskApi } from "../../api/tarefa";

export interface Tarefa {
  id: number ;
  titulo: string;
  descricao?: string;
  dataConclusao?: string | null;
  dataCriacao?: string;
  status: "pendente" | "emandamento" | "concluido";
  userid?: number;
}

const KanbanBoard: React.FC = () => {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTarefas = async () => {
      try {
        const user : any = localStorage.getItem('user');  
        const { nameid } = JSON.parse(user);
        const response = await getTasksApi(Number (nameid) );
        setTarefas(response);
        setLoading(true);
        setError(null);
        console.log(response);
      } catch (err) {
        console.error("Erro ao carregar tarefas:", err);
        setError("Falha ao carregar tarefas");
      } finally {
        setLoading(false);
      }
    };

    fetchTarefas();
  }, []);

  useEffect(() => {
    console.log("Tarefas atualizadas:", tarefas);
  }, [tarefas]);

  const onDragEnd = async (result: DropResult) => {
  const { source, destination, draggableId } = result;

  if (!destination || source.droppableId === destination.droppableId) return;

  const tarefaMovida = tarefas.find(t => t.id?.toString() === draggableId);
  if (!tarefaMovida) return;

  const novoStatus = destination.droppableId as Tarefa["status"];


  setTarefas(prev =>
    prev.map(t =>
      t.id?.toString() === draggableId ? { ...t, status: novoStatus } : t
    )
  );

  try {
    const user: any = localStorage.getItem("user");
    const { nameid } = JSON.parse(user);

    await updateTaskApi(Number(draggableId), nameid, {
      titulo: tarefaMovida.titulo,
      descricao: tarefaMovida.descricao,
      status: novoStatus,
    });
  } catch (error) {
    console.error("Erro ao atualizar status da tarefa:", error);
  }
};


  const getTarefasPorStatus = (status: Tarefa["status"]) =>
    tarefas.filter(t => t.status === status);

  if (loading) return <div className="p-4 text-center">Carregando...</div>;
  if (error) return <div className="p-4 text-red-500 text-center">{error}</div>;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex flex-col items-center justify-center w-full min-h-screen px-4">
        <h2 className="font-bold text-3xl mb-6">Quadro de Tarefas</h2>
        <BoardContainer>
          <Droppable droppableId="pendente">
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps}>
                <KanbanColumn titulo="Pendentes" tarefas={getTarefasPorStatus("pendente")} />
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          <Droppable droppableId="emandamento">
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps}>
                <KanbanColumn titulo="Em Progresso" tarefas={getTarefasPorStatus("emandamento")} />
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          <Droppable droppableId="concluido">
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps}>
                <KanbanColumn titulo="Concluídas" tarefas={getTarefasPorStatus("concluido")} />
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </BoardContainer>
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
