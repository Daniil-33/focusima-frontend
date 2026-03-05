import React from 'react';

interface UIBadgeProps {
  variant: 'block' | 'exception' | 'url' | 'regex';
  children: React.ReactNode;
}

export function UIBadge({ variant, children }: UIBadgeProps) {
  const variantStyles = {
    block: 'bg-red-500/20 text-red-500 dark:text-red-400 border-red-500/30',
    exception: 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    url: 'bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 border-neutral-300 dark:border-neutral-600',
    regex: 'bg-violet-500/20 text-violet-600 dark:text-violet-400 border-violet-500/30'
  };

  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border
        ${variantStyles[variant]}
      `}
    >
      {children}
    </span>
  );
}
