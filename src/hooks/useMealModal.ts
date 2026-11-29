import { useCallback, useState } from 'react';
import type { Meal, MealCategory } from '@/types/meal';

export function useMealModal() {
  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<MealCategory | null>(null);
  const [editingMeal, setEditingMeal] = useState<Meal | null>(null);

  const openWith = useCallback((category: MealCategory) => {
    setEditingMeal(null);
    setSelectedCategory(category);
    setOpen(true);
  }, []);

  const openForEdit = useCallback((meal: Meal) => {
    setSelectedCategory(null);
    setEditingMeal(meal);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setSelectedCategory(null);
    setEditingMeal(null);
  }, []);

  return { open, selectedCategory, editingMeal, openWith, openForEdit, close };
}