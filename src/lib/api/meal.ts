import { CreateMealRequest, UpdateMealRequest, Meal, MealFilters } from '@/lib/types/meal';
import { apiService } from './auth';

class MealsService {
  async createMeal(mealData: CreateMealRequest): Promise<Meal> {
    return apiService.request<Meal>('/meals', {
      method: 'POST',
      body: JSON.stringify(mealData),
    });
  }

  async getMeals(filters?: MealFilters): Promise<Meal[]> {
    const queryParams = new URLSearchParams();
    
    if (filters?.categories) {
      queryParams.append('categories', filters.categories.join(','));
    }
    if (filters?.vendorId) {
      queryParams.append('vendorId', filters.vendorId);
    }
    if (filters?.status) {
      queryParams.append('status', filters.status);
    }

    const queryString = queryParams.toString();
    const url = queryString ? `/meals?${queryString}` : '/meals';
    
    return apiService.request<Meal[]>(url);
  }

  async getMealById(id: string): Promise<Meal> {
    return apiService.request<Meal>(`/meals/${id}`);
  }

  async updateMeal(id: string, mealData: UpdateMealRequest): Promise<Meal> {
    return apiService.request<Meal>(`/meals/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(mealData),
    });
  }

  async deleteMeal(id: string): Promise<void> {
    return apiService.request<void>(`/meals/${id}`, {
      method: 'DELETE',
    });
  }

  async getMyMeals(): Promise<Meal[]> {
    return this.getMeals();
  }
}

export const mealsService = new MealsService();