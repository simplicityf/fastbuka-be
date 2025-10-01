import { Food, FoodCategory, FoodStatus } from '@/types';

export interface CreateMealRequest {
 vendorId?: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categories: FoodCategory[];
  status: FoodStatus;
}

export type UpdateMealRequest = Partial<CreateMealRequest>

export interface Meal extends Food {
  category: string;
  vendorId: string;
  createdAt: string;
  updatedAt: string;
}

export interface MealFilters {
  categories?: FoodCategory[];
  vendorId?: string;
  status?: FoodStatus;
}