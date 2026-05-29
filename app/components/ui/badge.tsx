import { type HTMLAttributes, forwardRef } from 'react';

import { cn } from '~/lib/utils';

//
//

const badgeVariants = {
  high: 'text-red-500 bg-red-50',
  medium: 'text-amber-500 bg-amber-50',
  low: 'text-emerald-500 bg-emerald-50',
  default: 'text-gray-600 bg-gray-100',
};

//
//

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof badgeVariants;
}

//
//

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        'text-xs font-medium px-2 py-0.5 rounded-full',
        badgeVariants[variant],
        className,
      )}
      {...props}
    />
  ),
);
Badge.displayName = 'Badge';

export { Badge, type BadgeProps };
