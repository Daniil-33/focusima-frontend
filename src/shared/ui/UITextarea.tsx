import React from 'react';

interface UITextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function UITextarea({ 
  label, 
  error, 
  helperText, 
  className = '', 
  ...props 
}: UITextareaProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
          {label}
        </label>
      )}
      <textarea
        className={`
          w-full px-3 py-2 rounded-lg text-sm
          bg-white dark:bg-neutral-800
          border ${error 
            ? 'border-red-500 focus:ring-red-500' 
            : 'border-neutral-300 dark:border-neutral-600 focus:ring-neutral-500'}
          text-neutral-900 dark:text-white
          placeholder-neutral-400 dark:placeholder-neutral-500
          focus:outline-none focus:ring-2 focus:ring-offset-0
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-colors
          resize-none
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">{helperText}</p>
      )}
    </div>
  );
}
