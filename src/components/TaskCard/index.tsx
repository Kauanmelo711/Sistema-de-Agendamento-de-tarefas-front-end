import { Edit } from "lucide-react";
import { Card } from "./style";

interface TaskCardProps {
  id: string;
  titulo: string;
  descricao?: string;
  status: "pendente" | "emandamento" | "concluido";
  onClickEdit?: () => void;
}

export default function TaskCard({
  id,
  titulo,
  descricao,
  status,
  onClickEdit,
}: TaskCardProps) {
  return (
    <Card
      $status={status}
      role="button"
      tabIndex={0}
      aria-labelledby={`task-title-${id}`}
      data-testid={`task-card-${id}`}
    >
      <div className="flex justify-between items-start">
        <span
          id={`task-title-${id}`}
          className="font-bold text-base truncate"
        >
          {titulo}
        </span>

        <button
          className="text-gray-500 hover:text-blue-500"
          onClick={(e) => {
            e.stopPropagation(); 
            onClickEdit?.();
          }}
        >
          <Edit size={16} />
        </button>
      </div>

      {descricao && (
        <p className="text-sm text-gray-600 line-clamp-2 mb-2">
          {descricao}
        </p>
      )}
    </Card>
  );
}
