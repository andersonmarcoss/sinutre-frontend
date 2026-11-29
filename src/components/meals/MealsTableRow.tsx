import { MEAL_CATEGORY_BY_ID } from '@/constants/mealCategories';
import type { Meal } from '@/types/meal';
import { formatDate } from '@/utils/date';
import { formatNumber } from '@/utils/number';
import { MealRowActions } from './MealRowActions';

interface MealsTableRowProps {
  meal: Meal;
  onEdit?: (meal: Meal) => void;
  onDelete?: (meal: Meal) => void;
}

export function MealsTableRow({ meal, onEdit, onDelete }: MealsTableRowProps) {
  const category = MEAL_CATEGORY_BY_ID[meal.type];

  return (
    <tr className="hover">
      <td className="text-center font-bold text-base-content/60">{meal.id}</td>
      <td className="font-medium">{meal.name || <span className="text-base-content/50 italic">Sem descrição</span>}</td>
      <td className="font-medium">{formatDate(meal.eatTime)}</td>
      <td className="font-semibold">{category.label}</td>
      <td>
        <span className="badge badge-primary badge-outline">
          {formatNumber(meal.totals.calories, 0)} kcal
        </span>
      </td>
      <td className="text-center">
        <MealRowActions meal={meal} onEdit={onEdit} onDelete={onDelete} />
      </td>
    </tr>
  );
}