import React, { useState } from "react";
import TaskCard from "../TaskCard";
import type { Tarefa } from "../KanbanBoard";
import { Draggable } from "@hello-pangea/dnd";
import ModalEditarTarefa from "../ModalEditarTarefa";
import { updateTaskApi } from "../../api/tarefa";

interface KanbanColumnProps {
  titulo: string;
  tarefas: Tarefa[];
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ titulo, tarefas }) => {
  const [modalAberto, setModalAberto] = useState(false);
  const [tarefaSelecionada, setTarefaSelecionada] = useState<Tarefa | null>(null);

  const abrirModal = (tarefa: Tarefa) => {
    setTarefaSelecionada(tarefa);
    setModalAberto(true);
  };

  

  return (
    <div className="bg-gray-100 p-4 rounded-lg shadow-md min-h-156">
      <h4 className="text-md font-semibold mb-4">{titulo}</h4>
      <div className="space-y-4">
        {tarefas
          .filter((t) => t.id !== undefined)
          .map((tarefa, index) => (
            <Draggable
              key={tarefa.id!.toString()}
              draggableId={tarefa.id!.toString()}
              index={index}
            >
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                >
                  <TaskCard
                    id={tarefa.id!.toString()}
                    titulo={tarefa.titulo}
                    descricao={tarefa.descricao}
                    status={tarefa.status}
                    onClickEdit={() => abrirModal(tarefa)}
                  />
                </div>
              )}
            </Draggable>
          ))}
      </div>

      {tarefaSelecionada && (
        <ModalEditarTarefa
          tarefa={tarefaSelecionada}
          isOpen={modalAberto}
          onClose={() => setModalAberto(false)}
          
        />
      )}
    </div>
  );
};

export default KanbanColumn;
