import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
}

export default function Button({ children, onClick, variant = 'primary', ...props }: ButtonProps) {
  const baseStyle = "px-4 py-2 rounded-lg font-semibold transition duration-200 shadow-md";
  
  const styles = {
    primary: "bg-[#4CAF50] text-white hover:bg-green-700 disabled:bg-green-300",
    secondary: "border border-[#4CAF50] text-[#4CAF50] bg-white hover:bg-green-50 disabled:border-gray-300 disabled:text-gray-400",
    danger: "bg-red-500 text-white hover:bg-red-600 disabled:bg-red-300",
  };

  return (
    <button
      className={`${baseStyle} ${styles[variant]}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}