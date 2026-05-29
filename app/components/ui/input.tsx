import { type InputHTMLAttributes, forwardRef } from 'react';

import { cn } from '~/lib/utils';

//
//

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

//
//

const Input = forwardRef<HTMLInputElement, InputProps>(({ className, error, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        'w-full px-4 py-3 rounded-lg border text-sm transition-all duration-200',
        'placeholder:text-gray-400 focus:outline-none',
        'disabled:bg-gray-100 disabled:cursor-not-allowed',
        error
          ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
          : 'border-gray-300 hover:border-gray-400 focus:border-brand-700 focus:ring-2 focus:ring-brand-100',
        className,
      )}
      {...props}
    />
  );
});
Input.displayName = 'Input';

export { Input, type InputProps };
