import {
    CreateMealRequest,
    UpdateMealRequest,
    Meal,
    MealFilters,
} from "@/lib/types/meal";
import { apiService } from "./auth";

class MealsService {
    async createMeal(mealData: CreateMealRequest | FormData): Promise<Meal> {
        const isFormData = mealData instanceof FormData;

        const options: RequestInit = {
            method: "POST",
        };

        if (isFormData) {
            options.body = mealData;
        } else {
            options.body = JSON.stringify(mealData);
            options.headers = {
                "Content-Type": "application/json",
            };
        }

        return apiService.request<Meal>("/meals", options);
    }

    async getMeals(filters?: MealFilters): Promise<Meal[]> {
        const queryParams = new URLSearchParams();

        if (filters?.categories) {
            queryParams.append("categories", filters.categories.join(","));
        }
        if (filters?.vendorId) {
            queryParams.append("vendorId", filters.vendorId);
        }
        if (filters?.status) {
            queryParams.append("status", filters.status);
        }

        const queryString = queryParams.toString();
        const url = queryString ? `/meals?${queryString}` : "/meals";

        return apiService.request<Meal[]>(url);
    }

    async getMealById(id: string): Promise<Meal> {
        return apiService.request<Meal>(`/meals/${id}`);
    }

    async updateMeal(
        id: string,
        mealData: UpdateMealRequest | FormData
    ): Promise<Meal> {
        const isFormData = mealData instanceof FormData;

        const options: RequestInit = {
            method: "PATCH",
        };

        if (isFormData) {
            options.body = mealData;
        } else {
            options.body = JSON.stringify(mealData);
            options.headers = {
                "Content-Type": "application/json",
            };
        }

        return apiService.request<Meal>(`/meals/${id}`, options);
    }

    async deleteMeal(id: string): Promise<void> {
        return apiService.request<void>(`/meals/${id}`, {
            method: "DELETE",
        });
    }

    async getMyMeals(): Promise<Meal[]> {
        return this.getMeals();
    }

    async getCategories(): Promise<string[]> {
        return apiService.request<string[]>("/meals/categories");
    }

}

export const mealsService = new MealsService();
