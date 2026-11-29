import { api } from '@/lib/api';
import type { CreateMealPayload, Meal, UpdateMealPayload } from '@/types/meal';

export async function getMeals() {
  const response = await api.get<Meal[]>('/meals');
  return response.data;
}

export async function createMeal(meal: CreateMealPayload) {
  const response = await api.post('/meals', meal);
  return response.data;
}

export async function updateMeal(id: number, meal: UpdateMealPayload) {
  const response = await api.put(`/meals/${id}`, meal);
  return response.data;
}

export async function deleteMeal(id: number) {
  await api.delete(`/meals/${id}`);
}