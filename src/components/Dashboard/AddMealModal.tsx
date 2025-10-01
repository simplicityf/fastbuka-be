'use client';
import React, { useState } from 'react';
import Modal from '../UI/Modal';
import Input from '../UI/Input';
import Button from '../UI/Button';
import { CreateMealRequest } from '@/lib/types/meal';
import { FoodCategory } from '@/types';
import { mealsService } from '@/lib/api/meal';
import Toast from '../UI/Toast';

interface AddMealModalProps {
    isOpen: boolean;
    onClose: () => void;
    onMealAdded: () => void;
}

const initialData: CreateMealRequest = {
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    categories: [],
    status: 'IN_STOCK',
};

export default function AddMealModal({ isOpen, onClose, onMealAdded }: AddMealModalProps) {
    const [formData, setFormData] = useState<CreateMealRequest>(initialData);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' | 'info' } | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;

        if (name === 'price') {
            setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
        } else if (name === 'imageUrl' && type === 'file') {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (file) {
                setImageFile(file);
                // optional preview
                setFormData(prev => ({ ...prev, imageUrl: URL.createObjectURL(file) }));
            }
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleCategoryChange = (category: FoodCategory) => {
        setFormData(prev => {
            const categories = prev.categories.includes(category)
                ? prev.categories.filter(c => c !== category)
                : [...prev.categories, category];
            return { ...prev, categories };
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
      
        try {
          const formPayload = new FormData();
          formPayload.append("name", formData.name);
          formPayload.append("description", formData.description);
          formPayload.append("price", formData.price.toString());
          formPayload.append("status", formData.status);
          
          // Append each category individually instead of stringifying
          formData.categories.forEach(category => {
            formPayload.append("categories[]", category);
          });
      
          if (imageFile) {
            formPayload.append("image", imageFile);
          }
      
          await mealsService.createMeal(formPayload as FormData);
          onMealAdded();
          onClose();
          setFormData(initialData);
          setImageFile(null);
          setToast({ message: 'Meal added successfully', variant: 'success' });
        } catch (err) {
          setToast({ message: 'Failed to create meal', variant: 'error' });
          setError(err instanceof Error ? err.message : 'Failed to create meal');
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
        <Modal isOpen={isOpen} onClose={onClose} title="Add New Meal">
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
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <Input
                    name="price"
                    type="number"
                    label="Price ($)"
                    value={formData.price}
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
                        required
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#4CAF50] focus:border-[#4CAF50]"
                    />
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
                                    checked={formData.categories.includes(category)}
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
                        value={formData.status}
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
                        value={formData.description}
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
                        {isLoading ? 'Creating...' : 'Create Meal'}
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