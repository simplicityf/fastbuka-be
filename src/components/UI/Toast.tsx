import React, { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  variant: 'success' | 'error' | 'info';
  duration?: number; 
}

export default function Toast({ message, variant, duration = 3000 }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  if (!isVisible) return null;

  const styles = {
    success: 'bg-[#4CAF50]',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  };

  return (
    <div className="fixed top-5 right-5 z-[100] transition-opacity duration-300">
      <div className={`p-4 rounded-lg text-white shadow-xl ${styles[variant]} flex items-center space-x-3`}>
        <span>{message}</span>
      </div>
    </div>
  );
}