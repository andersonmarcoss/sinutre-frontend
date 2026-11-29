import { PencilSimple, Trash } from '@phosphor-icons/react';
import type { Meal } from '@/types/meal';

interface MealRowActionsProps {
  meal: Meal;
  onEdit?: (meal: Meal) => void;
  onDelete?: (meal: Meal) => void;
}

export function MealRowActions({
  meal,
  onEdit,
  onDelete,
}: MealRowActionsProps) {
  const label = meal.name || 'refeição';

  return (
    <div className="flex items-center justify-center gap-1">
      <button
        type="button"
        onClick={() => onEdit?.(meal)}
        className="btn btn-sm btn-ghost btn-square text-primary hover:bg-primary/10"
        aria-label={`Editar ${label}`}
        title="Editar refeição"
      >
        <PencilSimple size={18} />
      </button>
      <button
        type="button"
        onClick={() => onDelete?.(meal)}
        className="btn btn-sm btn-ghost btn-square text-error hover:bg-error/10"
        aria-label={`Excluir ${label}`}
        title="Excluir refeição"
      >
        <Trash size={18} />
      </button>
    </div>
  );
}