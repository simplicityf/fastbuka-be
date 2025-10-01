'use client';
import React, { useState } from 'react';
import Button from '../UI/Button';
import Input from '../UI/Input';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Toast from '../UI/Toast';

export default function SignInForm() {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' | 'info' } | null>(null);
  
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await login(email, password);
      setToast({ message: 'Login Successful', variant: 'success' });
      router.push('/dashboard/home');
    } catch (err) {
      setToast({ message: 'Login failed', variant: 'error' });
      setError(err instanceof Error ? err.message : 'Sign in failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}
      
      <Input 
        name="email" 
        type="email" 
        label="Email Address" 
        value={email} 
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} 
        required 
      />
      <Input 
        name="password" 
        type="password" 
        label="Password" 
        value={password} 
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} 
        required 
      />
      
      <Button
      variant='secondary' 
        type="submit" 
        className="w-full mt-6"
        disabled={isLoading}
      >
        {isLoading ? 'Signing In...' : 'Sign In'}
      </Button>

      {toast && (
        <Toast
          message={toast.message}
          variant={toast.variant}
          duration={3000}
        />
      )}
      
      <p className="mt-4 text-sm text-center text-gray-500">
        Don&apos;t have an account? <Link href="/signup" className="text-[#4CAF50] hover:underline font-medium">Sign Up</Link>
      </p>
    </form>
  );
}