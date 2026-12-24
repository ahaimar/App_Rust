import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { motion, type HTMLMotionProps } from 'motion/react';
import { Loader2, type LucideIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium outline-none transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
        variants: {
            variant: {
                default: 'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
                primary: 'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
                destructive: 'bg-destructive text-white shadow-xs hover:bg-destructive/90',
                reset: 'bg-destructive text-white shadow-xs hover:bg-destructive/90',
                outline: 'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground',
                secondary: 'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80',
                ghost: 'hover:bg-accent hover:text-accent-foreground',
                link: 'text-primary underline-offset-4 hover:underline',
                sand: 'bg-amber-100 text-amber-950 shadow-xs hover:bg-amber-200',
                save: 'bg-emerald-600 text-white shadow-xs hover:bg-emerald-700',
                submit: 'bg-blue-600 text-white shadow-xs hover:bg-blue-700',
                gold: 'bg-yellow-500 text-black shadow-xs hover:bg-yellow-600',
            },
            size: {
                default: 'h-9 px-4 py-2 has-[>svg]:px-3',
                sm: 'h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5',
                md: 'h-9 px-4 py-2 has-[>svg]:px-3',
                lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
                icon: 'size-9',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
);

const MotionSlot = motion.create(Slot.Root);

const motionDefaults = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 25 },
} as const;

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
    animated?: boolean;
    text?: string;
    hoverText?: string | null;
    isBlocked?: boolean;
    icon?: LucideIcon;
    pulse?: boolean;
    loading?: boolean;
    success?: boolean;
    children?: React.ReactNode;
}

function Button({
    className,
    variant,
    size,
    asChild = false,
    animated = true,
    disabled,
    isBlocked,
    loading = false,
    pulse = false,
    icon: Icon,
    text,
    children,
    ...props
}: ButtonProps) {
    const isDisabled = Boolean(disabled || isBlocked || loading);
    const animationProps = animated && !isDisabled ? motionDefaults : {};

    const content = asChild ? (
        children
    ) : (
        <>
            {loading ? <Loader2 className="animate-spin" /> : Icon ? <Icon /> : null}
            {text ?? children}
        </>
    );

    const sharedProps = {
        'data-slot': 'button',
        className: cn(buttonVariants({ variant, size }), pulse && !isDisabled && 'animate-pulse', className),
        disabled: isDisabled,
        ...animationProps,
        ...props,
    };

    if (asChild) {
        return <MotionSlot {...(sharedProps as any)}>{content}</MotionSlot>;
    }

    return <motion.button {...sharedProps}>{content}</motion.button>;
}

export { Button, buttonVariants };
