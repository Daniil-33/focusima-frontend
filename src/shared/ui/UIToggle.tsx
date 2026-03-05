interface UIToggleProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  disabled?: boolean;
  size?: 'sm' | 'md';
}

export function UIToggle({ enabled, onChange, disabled = false, size = 'md' }: UIToggleProps) {
  const sizeClasses = {
    sm: 'h-5 w-9',
    md: 'h-6 w-11'
  };

  const thumbSizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5'
  };

  const translateX = {
    sm: 16,
    md: 20
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      disabled={disabled}
      onClick={() => !disabled && onChange(!enabled)}
      className={`
        relative inline-flex flex-shrink-0 cursor-pointer rounded-full 
        border-2 border-transparent transition-all duration-200 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 
        focus:ring-offset-white dark:focus:ring-offset-neutral-900
        ${enabled 
          ? 'bg-neutral-900 dark:bg-white' 
          : 'bg-neutral-300 dark:bg-neutral-600'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${sizeClasses[size]}
      `}
    >
      <span
        aria-hidden="true"
        style={{
          transform: `translateX(${enabled ? translateX[size] : 0}px)`,
          transition: 'transform 0.2s ease-in-out'
        }}
        className={`
          pointer-events-none inline-block transform rounded-full 
          shadow ring-0 transition-transform
          ${enabled 
            ? 'bg-white dark:bg-neutral-900' 
            : 'bg-white dark:bg-white'}
          ${thumbSizeClasses[size]}
        `}
      />
    </button>
  );
}
