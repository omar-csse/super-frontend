import { type HTMLAttributes, forwardRef } from 'react';

import { cn } from '~/lib/utils';

//
//

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('bg-white border border-gray-200 rounded-2xl shadow-sm', className)}
      {...props}
    />
  ),
);
Card.displayName = 'Card';

//
//

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-8', className)} {...props} />
  ),
);
CardContent.displayName = 'CardContent';

export { Card, CardContent };
