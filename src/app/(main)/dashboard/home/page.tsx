'use client';
import { useState, useEffect, useMemo, useCallback } from 'react';
import FoodCard from "@/components/Dashboard/FoodCard";
import AddMealModal from "@/components/Dashboard/AddMealModal";
import Button from "@/components/UI/Button";
import Input from "@/components/UI/Input";
import { useAuth } from '@/contexts/AuthContext';
import { mealsService } from '@/lib/api/meal';
import { Meal } from '@/lib/types/meal';
import { FoodCategory } from '@/types';

export default function DashboardHomePage() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [categories, setCategories] = useState<FoodCategory[]>([]);
  const [isAddMealModalOpen, setIsAddMealModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // State for Filtering and Searching
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'' | FoodCategory>(''); 

  const { user } = useAuth();
  const isVendor = user?.role === 'VENDOR';

  // Memoized fetchMeals to get data from the API, including the category filter
  const fetchMeals = useCallback(async () => {
    if (meals.length === 0) {
      setIsLoading(true);
    }
    
    try {
      // Use server-side filtering for category
      const filters = selectedCategory ? { categories: [selectedCategory] } : undefined;
      const mealsData = await mealsService.getMeals(filters);
      setMeals(mealsData);
    } catch (error) {
      console.error('Failed to fetch meals:', error);
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory, meals.length]);

  // Fetch Categories on Initial Load
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesData = await mealsService.getCategories();
        setCategories(categoriesData as FoodCategory[]);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    
    fetchCategories();
  }, []);

  // Fetch Meals on Initial Load AND when selectedCategory changes
  useEffect(() => {
    fetchMeals();
  }, [fetchMeals]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log("Silent reload initiated...");
      fetchMeals();
    }, 10000);

    // Cleanup function
    return () => clearInterval(intervalId);
  }, [fetchMeals]);

  const handleMealAdded = () => {
    fetchMeals(); 
  };

  const filteredMeals = useMemo(() => {
    if (!searchTerm) {
      return meals;
    }

    const lowerCaseSearch = searchTerm.toLowerCase();
    return meals.filter(meal =>
      meal.name.toLowerCase().includes(lowerCaseSearch) ||
      meal.description.toLowerCase().includes(lowerCaseSearch)
    );
  }, [meals, searchTerm]);


  if (isLoading && meals.length === 0 && categories.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4CAF50]"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Featured Dishes 🍽️</h2>
        {isVendor && (
          <Button onClick={() => setIsAddMealModalOpen(true)}>
            Add Meal
          </Button>
        )}
      </div>

      {/* --- Search and Filter Controls --- */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        {/* Search Input */}
        <div className="flex-1">
          <Input
            type="text"
            id="foodSearch"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            label="Search Food Name or Description"
            name="foodSearch"
            placeholder="e.g., Jollof Rice, Pasta"
            className="w-full border p-2 rounded text-black focus:ring-[#4CAF50] focus:border-[#4CAF50]"
          />
        </div>

        {/* Category Filter Select */}
        <div className="w-full sm:w-48">
          <label htmlFor="categoryFilter" className="block text-sm font-medium text-gray-700 mb-1">
            Filter by Category
          </label>
          {/* Using a standard HTML select element */}
          <select
            id="categoryFilter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as FoodCategory | '')}
            className="w-full border p-2 rounded-lg shadow-sm text-black focus:ring-[#4CAF50] focus:border-[#4CAF50] appearance-none cursor-pointer"
            disabled={isLoading}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category.replace(/_/g, ' ')}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMeals.map(meal => (
          <FoodCard 
            key={meal.id} 
            food={meal} 
            onMealUpdated={handleMealAdded}
            showActions={isVendor}
          />
        ))}
      </div>

      {filteredMeals.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No meals found for the current filter/search criteria.
          </p>
          {meals.length > 0 && (
            <p className="text-gray-400 mt-2">Try clearing the search or changing the category.</p>
          )}
          {meals.length === 0 && isVendor && (
            <p className="text-gray-400 mt-2">Click &quot;Add Meal&quot; to get started!</p>
          )}
        </div>
      )}

      <AddMealModal
        isOpen={isAddMealModalOpen}
        onClose={() => setIsAddMealModalOpen(false)}
        onMealAdded={handleMealAdded}
      />
    </div>
  );
}