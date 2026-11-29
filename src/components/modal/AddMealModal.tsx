import { useState, useMemo, useEffect } from 'react';
import type { FoodItem, Meal } from '@/types/meal';
import { MealItemForm } from './MealItemForm';
import { MealItemsTable } from './MealItemsTable';
import { MealMacrosSummary } from './MealMacrosSummary';
import { MealMetadataForm } from './MealMetadataForm';
import { MealCategory } from '@/types/meal';
import { createMeal, updateMeal } from '@/services/mealService';
import { getApiError } from '@/lib/api';
import { MealState } from '@/types/meal';
import { getTodayLocalDateInput, toLocalDateTimeInput } from '@/utils/date';
import { validateMealForm } from '@/validation/mealValidation';

interface AddMealModalProps {
  open: boolean;
  onClose: () => void;
  typeMeal: MealCategory | null;
  onMealCreated: () => Promise<void>;
  mealToEdit?: Meal | null;
}

export function AddMealModal({
  open,
  typeMeal,
  onClose,
  onMealCreated,
  mealToEdit
}: AddMealModalProps) {

  const [meal, setMeal] = useState<MealState>({
    description: '',
    type: typeMeal ?? '',
    eatTime: '',
  });

  const [items, setItems] = useState<FoodItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setError(null)
    setFieldErrors({})
    if (open && mealToEdit) {
      setMeal({
        description: mealToEdit.name ?? '',
        type: mealToEdit.type,
        eatTime: toLocalDateTimeInput(mealToEdit.eatTime),
      });
      setItems(
        mealToEdit.items.map((item, index) => ({
          id: item.foodId * 1000 + index,
          foodId: item.foodId,
          name: item.food?.name ?? `Alimento #${item.foodId}`,
          grams: item.foodG,
          calories: item.calories,
          carbs: item.carbs,
          protein: item.protein,
          fat: item.fat,
        })),
      );
    } else if (open && typeMeal) {
      setMeal({
        description: '',
        type: typeMeal,
        eatTime: getTodayLocalDateInput(),
      });
      setItems([]);
    }
  }, [open, typeMeal, mealToEdit]);

  const macros = useMemo(
    () =>
      items.reduce(
        (acc, item) => {
          acc.carbs += item.carbs;
          acc.proteins += item.protein;
          acc.fats += item.fat;
          acc.calories += item.calories;

          return acc;
        },
        {
          carbs: 0,
          proteins: 0,
          fats: 0,
          calories: 0,
          caloriesGoal: 0,
        },
      ),
    [items],
  );

  function handleAddItem(
    item: FoodItem,
  ) {
    setItems((current) => [
      ...current,
      item,
    ]);
  }

  function handleRemoveItem(
    item: FoodItem,
  ) {
    setItems((current) =>
      current.filter(
        (x) => x.id !== item.id,
      ),
    );
  }

  async function handleSaveMeal() {
    const validation = validateMealForm(meal, items);
    if (!validation.data) {
      setFieldErrors(validation.fields);
      setError(validation.error ?? 'Dados inválidos.');
      return;
    }
    
    try {
      setSaving(true);
      setError(null);

      if(mealToEdit) {
        await updateMeal(mealToEdit.id, validation.data);
      } else {
        await createMeal(validation.data);
      }

      await onMealCreated();
      onClose();
    } catch (err) {
      const apiError = getApiError(err);
      setError(apiError.message);
      setFieldErrors(apiError.fields);
    } finally {
      setSaving(false);
    }
  }

  if (!open || (!typeMeal && !mealToEdit)) {
    return null;
  }

  return (
    <div className={`modal ${open ? 'modal-open' : ''}`} role="dialog">
      <div className="modal-box max-w-6xl">
        <h2 className="text-3xl font-semibold mb-6">{mealToEdit ? 'Editar Refeição' : 'Adicionar Refeição'}</h2>

        <MealMacrosSummary macros={macros} />
        <MealMetadataForm meal={meal} setMeal={setMeal} errors={fieldErrors} canEditCategory={Boolean(mealToEdit)}/>

        <div className="mb-4">
          <h3 className="text-lg font-semibold mb-4">Itens da Refeição</h3>
          <MealItemForm onAdd={handleAddItem} />
          {fieldErrors.items && <p className="text-error text-xs mt-1">{fieldErrors.items}</p>}
        </div>

        <MealItemsTable items={items} onRemove={handleRemoveItem} />

        {error && <div className="alert alert-error mb-4 text-sm">{error}</div>}

        <div className="modal-action">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="button" className="btn btn-primary" onClick={handleSaveMeal} disabled={saving}>
            {saving ? 'Salvando...' : mealToEdit ? 'Salvar alterações' : 'Salvar refeição'}
          </button>
        </div>
      </div>
    </div>
  );
}
