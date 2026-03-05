import React from 'react';

interface UIButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function UIButton({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '',
  disabled,
  ...props 
}: UIButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center font-medium rounded-lg
    transition-all duration-150 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const variantStyles = {
    primary: `
      bg-neutral-900 dark:bg-white 
      text-white dark:text-neutral-900
      hover:bg-neutral-800 dark:hover:bg-neutral-100
      focus:ring-neutral-500
      border border-neutral-900 dark:border-white
    `,
    secondary: `
      bg-white dark:bg-neutral-800 
      text-neutral-900 dark:text-white
      hover:bg-neutral-50 dark:hover:bg-neutral-700
      focus:ring-neutral-500
      border border-neutral-300 dark:border-neutral-600
    `,
    danger: `
      bg-red-600 dark:bg-red-500 
      text-white
      hover:bg-red-700 dark:hover:bg-red-600
      focus:ring-red-500
      border border-red-600 dark:border-red-500
    `,
    ghost: `
      bg-transparent
      text-neutral-700 dark:text-neutral-300
      hover:bg-neutral-100 dark:hover:bg-neutral-800
      focus:ring-neutral-500
    `
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
