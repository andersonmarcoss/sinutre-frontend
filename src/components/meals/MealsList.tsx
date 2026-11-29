import type { Meal } from '@/types/meal';
import { MealListItem } from './MealListItem';

interface MealsListProps {
  meals: Meal[];
  onEdit?: (meal: Meal) => void;
  onDelete?: (meal: Meal) => void;
}

export function MealsList({ meals, onEdit, onDelete }: MealsListProps) {
  return (
    <section className="flex flex-col gap-3 lg:hidden">
      {meals.map(meal => (
        <MealListItem
          key={meal.id}
          meal={meal}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
