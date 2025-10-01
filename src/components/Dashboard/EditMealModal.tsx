'use client';
import React, { useState, useEffect } from 'react';
import Modal from '../UI/Modal';
import Input from '../UI/Input';
import Button from '../UI/Button';
import { UpdateMealRequest } from '@/lib/types/meal';
import { Food, FoodCategory } from '@/types';
import { mealsService } from '@/lib/api/meal';
import Image from 'next/image';
import Toast from '../UI/Toast';

interface EditMealModalProps {
  isOpen: boolean;
  onClose: () => void;
  meal: Food;
  onMealUpdated: () => void;
}

export default function EditMealModal({ isOpen, onClose, meal, onMealUpdated }: EditMealModalProps) {
  const [formData, setFormData] = useState<UpdateMealRequest>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' | 'info' } | null>(null);

  useEffect(() => {
    if (meal) {
      setFormData({
        name: meal.name,
        description: meal.description,
        price: meal.price,
        imageUrl: meal.imageUrl,
        categories: meal.categories,
        status: meal.status,
      });
    }
  }, [meal]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
  
    if (name === 'price') {
      setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else if (name === 'imageUrl' && type === 'file') {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setImageFile(file);
        // just for preview
        setFormData(prev => ({ ...prev, imageUrl: URL.createObjectURL(file) }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    setError('');
  };  

  const handleCategoryChange = (category: FoodCategory) => {
    setFormData(prev => {
      const categories = prev.categories?.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...(prev.categories || []), category];
      return { ...prev, categories };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
  
    try {
      const formPayload = new FormData();
      
      // Only append changed fields with proper null checks
      if (formData.name !== undefined && formData.name !== meal.name) {
        formPayload.append("name", formData.name);
      }
      if (formData.description !== undefined && formData.description !== meal.description) {
        formPayload.append("description", formData.description);
      }
      if (formData.price !== undefined && formData.price !== meal.price) {
        formPayload.append("price", formData.price.toString());
      }
      if (formData.status !== undefined && formData.status !== meal.status) {
        formPayload.append("status", formData.status);
      }
      if (formData.categories !== undefined && JSON.stringify(formData.categories) !== JSON.stringify(meal.categories)) {
        // Append each category individually
        formData.categories.forEach(category => {
          formPayload.append("categories[]", category);
        });
      }
  
      if (imageFile) {
        formPayload.append("image", imageFile);
      }
  
      // Check if there are any fields to update
      if (formPayload.entries().next().done && !imageFile) {
        setToast({ message: 'No changes detected', variant: 'info' });
        setIsLoading(false);
        return;
      }
  
      await mealsService.updateMeal(meal.id.toString(), formPayload as FormData);
      onMealUpdated();
      setToast({ message: 'Meal updated successfully', variant: 'success' });
      onClose();
    } catch (err) {
      setToast({ message: 'Failed to update meal', variant: 'error' });
      setError(err instanceof Error ? err.message : 'Failed to update meal');
    } finally {
      setIsLoading(false);
    }
  }; 

  const foodCategories: FoodCategory[] = [
    'SWALLOW',
    'SOUP',
    'NIGERIA_DISH',
    'INTERCONTINENTAL_DISH',
    'PASTRIES',
    'LOCAL',
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Meal">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <Input
          name="name"
          type="text"
          label="Meal Name"
          value={formData.name || ''}
          onChange={handleChange}
          required
        />

        <Input
          name="price"
          type="number"
          label="Price ($)"
          value={formData.price || 0}
          onChange={handleChange}
          min="0"
          step="0.01"
          required
        />

        <div>
          <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">
            Upload Image
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="file"
            accept="image/*"
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#4CAF50] focus:border-[#4CAF50]"
          />
          {formData.imageUrl && (
            <Image
              width={96}
              height={96}
              src={formData.imageUrl}
              alt="Meal preview"
              className="mt-2 h-24 w-24 object-cover rounded"
            />
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Categories
          </label>
          <div className="mt-2 space-y-2">
            {foodCategories.map(category => (
              <label key={category} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.categories?.includes(category) || false}
                  onChange={() => handleCategoryChange(category)}
                  className="h-4 w-4 text-[#4CAF50] border-gray-300 rounded"
                />
                <span>{category.replace('_', ' ')}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status || 'IN_STOCK'}
            onChange={handleChange}
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#4CAF50] focus:border-[#4CAF50]"
          >
            <option value="IN_STOCK">In Stock</option>
            <option value="OUT_OF_STOCK">Out of Stock</option>
          </select>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description || ''}
            onChange={handleChange}
            required
            rows={3}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#4CAF50] focus:border-[#4CAF50]"
          />
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button variant="secondary" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Updating...' : 'Update Meal'}
          </Button>
        </div>

        {toast && (
          <Toast
            message={toast.message}
            variant={toast.variant}
            duration={3000}
          />
        )}
      </form>
    </Modal>
  );
}