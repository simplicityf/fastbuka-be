'use client';
import { useState, useEffect } from 'react';
import FoodCard from "@/components/Dashboard/FoodCard";
import AddMealModal from "@/components/Dashboard/AddMealModal";
import Button from "@/components/UI/Button";
import { useAuth } from '@/contexts/AuthContext';
import { mealsService } from '@/lib/api/meal';
import { Meal } from '@/lib/types/meal';

export default function DashboardHomePage() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [isAddMealModalOpen, setIsAddMealModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  const isVendor = user?.role === 'VENDOR';

  const fetchMeals = async () => {
    try {
      const mealsData = await mealsService.getMeals();
      setMeals(mealsData);
    } catch (error) {
      console.error('Failed to fetch meals:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  const handleMealAdded = () => {
    fetchMeals(); // Refresh the meals list
  };

  if (isLoading) {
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
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {meals.map(meal => (
          <FoodCard 
            key={meal.id} 
            food={meal} 
            onMealUpdated={handleMealAdded}
            showActions={isVendor}
          />
        ))}
      </div>

      {meals.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No meals available yet.</p>
          {isVendor && (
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