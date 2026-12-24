import { cva, type VariantProps } from 'class-variance-authority';
import { AnimatePresence, motion, type HTMLMotionProps } from 'motion/react';
import type { ReactNode } from 'react';

import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const fieldGroupMotion = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.05 } },
};

const fieldMotion = {
    hidden: { opacity: 0, y: 6 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.2, delayChildren: 0.04, staggerChildren: 0.04 },
    },
};

const fieldItemMotion = {
    hidden: { opacity: 0, y: 4 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.16 } },
};

function FieldSet({ className, ...props }: HTMLMotionProps<'fieldset'>) {
    return (
        <motion.fieldset
            data-slot="field-set"
            variants={fieldGroupMotion}
            initial="hidden"
            animate="visible"
            className={cn(
                'flex flex-col gap-6',
                'has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3',
                className,
            )}
            {...props}
        />
    );
}

function FieldLegend({
    className,
    variant = 'legend',
    ...props
}: HTMLMotionProps<'legend'> & { variant?: 'legend' | 'label' }) {
    return (
        <motion.legend
            data-slot="field-legend"
            data-variant={variant}
            variants={fieldMotion}
            className={cn(
                'mb-3 font-medium',
                'data-[variant=legend]:text-base',
                'data-[variant=label]:text-sm',
                className,
            )}
            {...props}
        />
    );
}

function FieldGroup({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div
            data-slot="field-group"
            variants={fieldGroupMotion}
            initial="hidden"
            animate="visible"
            className={cn(
                'group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4',
                className,
            )}
            {...props}
        />
    );
}

const fieldVariants = cva('group/field flex w-full gap-3 data-[invalid=true]:text-destructive', {
    variants: {
        orientation: {
            vertical: 'flex-col [&>*]:w-full [&>.sr-only]:w-auto',
            horizontal: [
                'flex-row items-center',
                '[&>[data-slot=field-label]]:flex-auto',
                'has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
            ],
            responsive: [
                'flex-col [&>*]:w-full [&>.sr-only]:w-auto @md/field-group:flex-row @md/field-group:items-center @md/field-group:[&>*]:w-auto',
                '@md/field-group:[&>[data-slot=field-label]]:flex-auto',
                '@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
            ],
        },
    },
    defaultVariants: {
        orientation: 'vertical',
    },
});

function Field({
    className,
    orientation = 'vertical',
    ...props
}: HTMLMotionProps<'div'> & VariantProps<typeof fieldVariants>) {
    return (
        <motion.div
            role="group"
            data-slot="field"
            data-orientation={orientation}
            variants={fieldMotion}
            className={cn(fieldVariants({ orientation }), className)}
            {...props}
        />
    );
}

function FieldContent({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div
            data-slot="field-content"
            variants={fieldItemMotion}
            className={cn('group/field-content flex flex-1 flex-col gap-1.5 leading-snug', className)}
            {...props}
        />
    );
}

function FieldLabel({ className, ...props }: HTMLMotionProps<'label'>) {
    return (
        <Label
            data-slot="field-label"
            variants={fieldItemMotion}
            className={cn(
                'group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50',
                'has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border *:data-[slot=field]:p-4',
                'has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5 dark:has-data-[state=checked]:bg-primary/10',
                className,
            )}
            {...props}
        />
    );
}

function FieldTitle({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div
            data-slot="field-label"
            variants={fieldItemMotion}
            className={cn(
                'flex w-fit items-center gap-2 text-sm leading-snug font-medium group-data-[disabled=true]/field:opacity-50',
                className,
            )}
            {...props}
        />
    );
}

function FieldDescription({ className, ...props }: HTMLMotionProps<'p'>) {
    return (
        <motion.p
            data-slot="field-description"
            variants={fieldItemMotion}
            className={cn(
                'text-sm leading-normal font-normal text-muted-foreground',
                'group-has-data-[orientation=horizontal]/field:text-balance',
                'last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5',
                '[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
                className,
            )}
            {...props}
        />
    );
}

function FieldSeparator({ children, className, ...props }: HTMLMotionProps<'div'> & { children?: ReactNode }) {
    return (
        <motion.div
            data-slot="field-separator"
            data-content={!!children}
            variants={fieldItemMotion}
            className={cn('relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2', className)}
            {...props}
        >
            <Separator className="absolute inset-0 top-1/2" />
            {children && (
                <span
                    className="relative mx-auto block w-fit bg-background px-2 text-muted-foreground"
                    data-slot="field-separator-content"
                >
                    {children}
                </span>
            )}
        </motion.div>
    );
}

function FieldError({
    className,
    children,
    errors,
    ...props
}: HTMLMotionProps<'div'> & { errors?: Array<{ message?: string } | undefined> }) {
    const content =
        children ??
        (errors?.length ? [...new Set(errors.map((error) => error?.message).filter(Boolean))].join(', ') : undefined);

    return (
        <AnimatePresence initial={false}>
            {content && (
                <motion.div
                    role="alert"
                    data-slot="field-error"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className={cn('text-sm font-normal text-destructive', className)}
                    {...props}
                >
                    {content}
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export {
    Field,
    FieldContent,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
    FieldTitle,
};
