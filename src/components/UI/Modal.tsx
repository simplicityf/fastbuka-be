import React, { PropsWithChildren } from 'react';
import Button from './Button';

interface ModalProps extends PropsWithChildren {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Modal({ isOpen, onClose, title, children, size = 'sm' }: ModalProps) {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-xl',
    lg: 'max-w-3xl',
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-transparent flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className={`bg-white rounded-xl shadow-2xl w-full ${sizeClasses[size]} transform transition-all`}
        onClick={(e) => e.stopPropagation()} 
      >
        {/* Header */}
        <div className="p-5 border-b flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-800">{title}</h3>
          <Button 
            onClick={onClose} 
            className="text-black text-2xl"
            aria-label="Close"
          >
            &times;
          </Button>
        </div>

        {/* Body */}
        <div className="p-5">
          {children}
        </div>
      </div>
    </div>
  );
}