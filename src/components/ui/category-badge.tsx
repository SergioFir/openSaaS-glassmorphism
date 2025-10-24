import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const categoryBadgeVariants = cva(
  'inline-flex items-center justify-center font-black uppercase border-3 border-border shadow-brutal-sm transition-all duration-100 hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-brutal cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-card text-card-foreground',
        primary: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        accent: 'bg-accent text-accent-foreground',
        success: 'bg-success text-success-foreground',
      },
      size: {
        sm: 'px-2 py-1 text-xs',
        md: 'px-3 py-1.5 text-sm',
        lg: 'px-4 py-2 text-base',
      },
      rotation: {
        none: '',
        left: 'rotate-brutal-1',
        right: 'rotate-brutal-r-1',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      rotation: 'none',
    },
  }
);

export interface CategoryBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof categoryBadgeVariants> {
  icon?: React.ReactNode;
  count?: number;
}

export function CategoryBadge({
  className,
  variant,
  size,
  rotation,
  icon,
  count,
  children,
  ...props
}: CategoryBadgeProps) {
  return (
    <span className={cn(categoryBadgeVariants({ variant, size, rotation, className }))} {...props}>
      {icon && <span className='mr-1.5'>{icon}</span>}
      {children}
      {count !== undefined && (
        <span className='ml-2 px-1.5 py-0.5 bg-background text-foreground border-2 border-border text-xs font-black'>
          {count}
        </span>
      )}
    </span>
  );
}
