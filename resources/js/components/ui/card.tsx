import { motion, type HTMLMotionProps } from 'motion/react';

import { cn } from '@/lib/utils';

const cardMotion = {
    hidden: { opacity: 0, y: 8 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.2, delayChildren: 0.04, staggerChildren: 0.04 },
    },
};

const cardItemMotion = {
    hidden: { opacity: 0, y: 4 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.16 } },
};

function Card({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div
            data-slot="card"
            variants={cardMotion}
            initial="hidden"
            animate="visible"
            className={cn(
                'flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm',
                className,
            )}
            {...props}
        />
    );
}

function CardHeader({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div
            data-slot="card-header"
            variants={cardItemMotion}
            className={cn(
                'grid auto-rows-min items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto]',
                className,
            )}
            {...props}
        />
    );
}

function CardTitle({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div
            data-slot="card-title"
            variants={cardItemMotion}
            className={cn('leading-none font-semibold', className)}
            {...props}
        />
    );
}

function CardDescription({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div
            data-slot="card-description"
            variants={cardItemMotion}
            className={cn('text-sm text-muted-foreground', className)}
            {...props}
        />
    );
}

function CardAction({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div
            data-slot="card-action"
            variants={cardItemMotion}
            className={cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className)}
            {...props}
        />
    );
}

function CardContent({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div data-slot="card-content" variants={cardItemMotion} className={cn('px-6', className)} {...props} />
    );
}

function CardFooter({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div
            data-slot="card-footer"
            variants={cardItemMotion}
            className={cn('flex items-center px-6 [.border-t]:pt-6', className)}
            {...props}
        />
    );
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
