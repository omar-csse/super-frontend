// app/components/ui/button.tsx

import { type ButtonHTMLAttributes, forwardRef } from 'react';

import { cn } from '~/lib/utils';

//
//

const buttonVariants = {
  primary: 'bg-brand-900 text-white hover:bg-brand-800',
  outline: 'bg-white text-brand-900 border border-gray-300 hover:bg-gray-50',
  ghost: 'text-gray-600 hover:bg-gray-50 hover:text-gray-700',
};

const buttonSizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
  icon: 'p-2',
};

//
//

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  fullWidth?: boolean;
}

//
//

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-200',
          'disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none cursor-pointer',
          buttonVariants[variant],
          buttonSizes[size],
          fullWidth && 'w-full',
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';

export { Button, type ButtonProps };