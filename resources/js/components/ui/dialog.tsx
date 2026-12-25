import { X } from 'lucide-react';
import { AnimatePresence, motion, type HTMLMotionProps } from 'motion/react';
import { Dialog as DialogPrimitive } from 'radix-ui';
import { createContext, useContext, useState, type ComponentProps } from 'react';

import { cn } from '@/lib/utils';

const DialogOpenContext = createContext(false);

const overlayMotion = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2 } },
    exit: { opacity: 0, transition: { duration: 0.15 } },
};

const dialogMotion = {
    hidden: { opacity: 0, scale: 0.96, y: 8 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.2, delayChildren: 0.04, staggerChildren: 0.04 },
    },
    exit: { opacity: 0, scale: 0.96, y: 8, transition: { duration: 0.15 } },
};

const dialogItemMotion = {
    hidden: { opacity: 0, y: 4 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.16 } },
};

const MotionDialogTitle = motion.create(DialogPrimitive.Title);
const MotionDialogDescription = motion.create(DialogPrimitive.Description);

function Dialog({ open, defaultOpen, onOpenChange, ...props }: ComponentProps<typeof DialogPrimitive.Root>) {
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
    const isOpen = open ?? uncontrolledOpen;

    return (
        <DialogOpenContext.Provider value={isOpen}>
            <DialogPrimitive.Root
                open={isOpen}
                onOpenChange={(next) => {
                    if (open === undefined) setUncontrolledOpen(next);
                    onOpenChange?.(next);
                }}
                {...props}
            />
        </DialogOpenContext.Provider>
    );
}

function DialogTrigger(props: ComponentProps<typeof DialogPrimitive.Trigger>) {
    return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal(props: ComponentProps<typeof DialogPrimitive.Portal>) {
    return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose(props: ComponentProps<typeof DialogPrimitive.Close>) {
    return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({ className, ...props }: ComponentProps<typeof DialogPrimitive.Overlay>) {
    return (
        <DialogPrimitive.Overlay
            data-slot="dialog-overlay"
            forceMount
            className={cn('fixed inset-0 z-50', className)}
            {...props}
        >
            <motion.div
                className="absolute inset-0 bg-black/60"
                variants={overlayMotion}
                initial="hidden"
                animate="visible"
                exit="exit"
            />
        </DialogPrimitive.Overlay>
    );
}

function DialogContent({
    className,
    children,
    showCloseButton = true,
    ...props
}: ComponentProps<typeof DialogPrimitive.Content> & { showCloseButton?: boolean }) {
    const open = useContext(DialogOpenContext);

    return (
        <DialogPortal forceMount>
            <AnimatePresence>
                {open && <DialogOverlay key="overlay" />}
                {open && (
                    <DialogPrimitive.Content
                        key="content"
                        forceMount
                        data-slot="dialog-content"
                        className={cn(
                            'fixed top-[50%] left-[50%] z-50 w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] outline-none sm:max-w-lg',
                            className,
                        )}
                        {...props}
                    >
                        <motion.div
                            variants={dialogMotion}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="grid gap-4 rounded-lg border bg-background p-6 shadow-lg"
                        >
                            {children}
                            {showCloseButton && (
                                <DialogPrimitive.Close className="absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none">
                                    <X className="size-4" />
                                    <span className="sr-only">Close</span>
                                </DialogPrimitive.Close>
                            )}
                        </motion.div>
                    </DialogPrimitive.Content>
                )}
            </AnimatePresence>
        </DialogPortal>
    );
}

function DialogHeader({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div
            data-slot="dialog-header"
            variants={dialogItemMotion}
            className={cn('flex flex-col gap-2 text-center sm:text-left', className)}
            {...props}
        />
    );
}

function DialogFooter({ className, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div
            data-slot="dialog-footer"
            variants={dialogItemMotion}
            className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
            {...props}
        />
    );
}

function DialogTitle({ className, ...props }: HTMLMotionProps<'h2'>) {
    return (
        <MotionDialogTitle
            data-slot="dialog-title"
            variants={dialogItemMotion}
            className={cn('text-lg leading-none font-semibold', className)}
            {...props}
        />
    );
}

function DialogDescription({ className, ...props }: HTMLMotionProps<'p'>) {
    return (
        <MotionDialogDescription
            data-slot="dialog-description"
            variants={dialogItemMotion}
            className={cn('text-sm text-muted-foreground', className)}
            {...props}
        />
    );
}

export {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogOverlay,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
};
