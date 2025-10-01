'use client';
import React, { useState } from 'react';
import Button from '../UI/Button';
import Input from '../UI/Input';
import { VendorSignupData } from '@/types';
import Link from 'next/link';
import { apiService } from '@/lib/api/auth';
import { useRouter } from 'next/navigation';
import Toast from '../UI/Toast';

const initialData: VendorSignupData = {
  email: '',
  password: '',
  name: '',
  role: 'VENDOR',
  gender: 'OTHER',
  phone: '',
  location: '',
  restaurantName: '',
  businessId: '',
  companyPhone: '',
};

export default function VendorSignupForm() {
  const [formData, setFormData] = useState<VendorSignupData>(initialData);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const router = useRouter();
  const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' | 'info' } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await apiService.vendorSignup(formData);
      setToast({ message: 'Vendor registration successful! Please sign in to continue.', variant: 'success' });
      router.push('/signin');
    } catch (err) {
      setToast({ message: 'Vendor registration failed', variant: 'error' });
      setError(err instanceof Error ? err.message : 'Vendor registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input 
          name="restaurantName" 
          type="text" 
          label="Restaurant Name" 
          value={formData.restaurantName} 
          onChange={handleChange} 
          required 
        />
        <Input 
          name="businessId" 
          type="text" 
          label="Business Registration ID" 
          value={formData.businessId} 
          onChange={handleChange} 
          required 
        />
      </div>

      <Input 
        name="location" 
        type="text" 
        label="Restaurant Location (City, State)" 
        value={formData.location} 
        onChange={handleChange} 
        required 
      />
      <Input 
        name="companyPhone" 
        type="tel" 
        label="Company Phone Number" 
        value={formData.companyPhone} 
        onChange={handleChange} 
        required 
      />
      
      <div className='border-t pt-4'>
        <h3 className='text-md font-semibold text-gray-700 mb-2'>Contact Person Details</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input 
          name="email" 
          type="email" 
          label="Contact Email Address" 
          value={formData.email} 
          onChange={handleChange} 
          required 
        />
        <Input 
          name="password" 
          type="password" 
          label="Password" 
          value={formData.password} 
          onChange={handleChange} 
          required 
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input 
          name="name" 
          type="text" 
          label="Contact Full Name" 
          value={formData.name} 
          onChange={handleChange} 
          required 
        />
        <Input 
          name="phone" 
          type="tel" 
          label="Contact Phone" 
          value={formData.phone} 
          onChange={handleChange} 
          required 
        />
      </div>
      
      <div>
        <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
          Gender
        </label>
        <select
          id="gender"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#4CAF50] focus:border-[#4CAF50]"
        >
          <option value="OTHER">Prefer not to say</option>
          <option value="MALE">Male</option>
          <option value="FEMALE">Female</option>
        </select>
      </div>

      <Button 
        type="submit" 
        className="w-full mt-6"
        disabled={isLoading}
      >
        {isLoading ? 'Creating Vendor Account...' : 'Sign Up as Vendor'}
      </Button>

      {toast && (
        <Toast
          message={toast.message}
          variant={toast.variant}
          duration={3000}
        />
      )}

      <p className="mt-4 text-sm text-center text-gray-500">
        Already have an account?{' '}
        <Link href="/signin" className="text-[#4CAF50] hover:underline font-medium">
          Sign In
        </Link>
      </p>
    </form>
  );
}