import React, { useState, useEffect } from "react";
import type { Tarefa } from "../KanbanBoard";
import { updateTaskApi, deleteTaskApi } from "../../api/tarefa";
import { Trash2 } from "lucide-react"; 

interface ModalEditarTarefaProps {
  tarefa: Tarefa;
  isOpen: boolean;
  onClose: () => void;
  onSave?: (updated: Tarefa) => void;
}

const ModalEditarTarefa: React.FC<ModalEditarTarefaProps> = ({
  tarefa,
  isOpen,
  onClose,
}) => {
  const [titulo, setTitulo] = useState(tarefa.titulo);
  const [descricao, setDescricao] = useState(tarefa.descricao ?? "");

  const salvarTarefa = async (tarefaAtualizada: Tarefa) => {
    const user: any = localStorage.getItem("user");
    const { nameid } = JSON.parse(user);
    await updateTaskApi(tarefa.id, nameid, {
      titulo,
      descricao,
    });
    window.location.reload();
  };

  const deletarTarefa = async () => {
    const confirmar = window.confirm("Deseja realmente excluir esta tarefa?");
    if (!confirmar) return;

    try {
      const user: any = localStorage.getItem("user");
      const { nameid } = JSON.parse(user);
      await deleteTaskApi(tarefa.id, nameid);
      window.location.reload();
    } catch (err) {
      console.error("Erro ao deletar tarefa:", err);
      alert("Erro ao deletar tarefa");
    }
  };

  useEffect(() => {
    if (isOpen) {
      setTitulo(tarefa.titulo);
      setDescricao(tarefa.descricao ?? "");
    }
  }, [isOpen, tarefa]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-10">
      <div className="bg-white p-6 rounded-lg w-96 shadow-lg relative">
        <h2 className="text-xl font-semibold mb-4">Editar Tarefa</h2>

       
        <button
          onClick={deletarTarefa}
          className="absolute top-4 right-4 text-red-600 hover:text-red-800"
          title="Excluir tarefa"
        >
          <Trash2 className="w-5 h-5" />
        </button>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Título</label>
          <input
            className="w-full border px-3 py-2 rounded"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Descrição</label>
          <textarea
            className="w-full border px-3 py-2 rounded"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </div>

        <div className="flex justify-end gap-2">
          <button
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            onClick={onClose}
          >
            Cancelar
          </button>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => salvarTarefa({ ...tarefa, titulo, descricao })}
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalEditarTarefa;
