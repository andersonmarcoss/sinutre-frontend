import { MEAL_CATEGORIES } from '@/constants/mealCategories';
import type { CreateMealPayload, FoodItem, MealState } from '@/types/meal';

export function validateMealForm(
  meal: MealState,
  items: FoodItem[],
): {
  data?: CreateMealPayload;
  error?: string;
  fields: Record<string, string>;
} {
  const fields: Record<string, string> = {};

  const trimmedDesc = meal.description.trim();
  if (trimmedDesc.length > 120) {
    fields.description = 'Descrição deve ter no máximo 120 caracteres.';
  }

  const validCategories = MEAL_CATEGORIES.map((c) => c.id);
  if (!validCategories.includes(meal.type as (typeof validCategories)[number])) {
    fields.type = 'Selecione uma categoria válida.';
  }

  const [datePart = '', timePart = ''] = meal.eatTime.split('T');
  if (!datePart) {
    fields.eatTime = 'Informe a data da refeição.';
  } else if (!timePart) {
    fields.eatTime = 'Informe o horário da refeição.';
  } else if (Number.isNaN(new Date(meal.eatTime).getTime())) {
    fields.eatTime = 'Data e horário inválidos.';
  }

  if (items.length === 0) {
    fields.items = 'Adicione pelo menos um alimento à refeição.';
  }

  if (Object.keys(fields).length > 0) {
    return {
      error: 'Corrija os campos destacados antes de salvar.',
      fields,
    };
  }

  return {
    fields,
    data: {
      type: meal.type,
      eatTime: new Date(meal.eatTime).toISOString(),
      description: trimmedDesc || undefined,
      items: items.map((item) => ({
        foodId: item.foodId,
        grams: item.grams,
      })),
    },
  };
}