import { motion, type HTMLMotionProps } from 'motion/react';
import { Label as LabelPrimitive } from 'radix-ui';

import { cn } from '@/lib/utils';

const MotionLabel = motion.create(LabelPrimitive.Root);

const labelMotion = {
    hidden: { opacity: 0, y: 4 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.18 } },
};

function Label({ className, ...props }: HTMLMotionProps<'label'>) {
    return (
        <MotionLabel
            data-slot="label"
            variants={labelMotion}
            initial="hidden"
            animate="visible"
            className={cn(
                'flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
                className,
            )}
            {...props}
        />
    );
}

export { Label };
