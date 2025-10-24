import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium text-sm transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-glass border',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground border-primary/30 shadow-glass hover:shadow-glass-lg hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground border-destructive/30 shadow-glass hover:shadow-glass-lg hover:bg-destructive/90',
        outline: 'glass border-white/20 text-foreground shadow-glass hover:bg-white/20 hover:border-white/40',
        secondary: 'glass-strong border-white/30 text-foreground shadow-glass hover:bg-white/25 hover:border-white/50',
        accent: 'bg-accent text-accent-foreground border-accent/30 shadow-glass hover:shadow-glass-lg hover:bg-accent/90',
        ghost: 'border-transparent hover:glass hover:shadow-glass-sm',
        link: 'text-primary underline-offset-4 hover:underline border-transparent',
      },
      size: {
        default: 'h-11 px-6 py-3',
        sm: 'h-9 px-4 py-2 text-xs',
        lg: 'h-14 px-10 py-4 text-base',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
