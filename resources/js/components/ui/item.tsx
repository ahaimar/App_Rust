import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';

import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

function ItemGroup({ className, ...props }: ComponentProps<'div'>) {
    return (
        <div
            role="list"
            data-slot="item-group"
            className={cn('group/item-group flex flex-col', className)}
            {...props}
        />
    );
}

function ItemSeparator({ className, ...props }: ComponentProps<typeof Separator>) {
    return (
        <Separator data-slot="item-separator" orientation="horizontal" className={cn('my-0', className)} {...props} />
    );
}

function Item({
    className,
    variant = 'default',
    size = 'default',
    asChild = false,
    ...props
}: ComponentProps<'div'> & { variant?: 'default' | 'outline' | 'muted'; size?: 'default' | 'sm'; asChild?: boolean }) {
    const Comp = asChild ? Slot.Root : 'div';

    return (
        <Comp
            data-slot="item"
            data-variant={variant}
            data-size={size}
            className={cn(
                'group/item flex flex-wrap items-center rounded-md border border-transparent text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-accent/50',
                variant === 'outline' && 'border-border',
                variant === 'muted' && 'bg-muted/50',
                size === 'default' ? 'gap-4 p-4' : 'gap-2.5 px-4 py-3',
                className,
            )}
            {...props}
        />
    );
}

function ItemMedia({
    className,
    variant = 'default',
    ...props
}: ComponentProps<'div'> & { variant?: 'default' | 'icon' | 'image' }) {
    return (
        <div
            data-slot="item-media"
            data-variant={variant}
            className={cn(
                'flex shrink-0 items-center justify-center gap-2 group-has-[[data-slot=item-description]]/item:self-start group-has-[[data-slot=item-description]]/item:translate-y-0.5 [&_svg]:pointer-events-none',
                variant === 'icon' && "size-8 rounded-sm border bg-muted [&_svg:not([class*='size-'])]:size-4",
                variant === 'image' && 'size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover',
                className,
            )}
            {...props}
        />
    );
}

function ItemContent({ className, ...props }: ComponentProps<'div'>) {
    return (
        <div
            data-slot="item-content"
            className={cn('flex flex-1 flex-col gap-1 [&+[data-slot=item-content]]:flex-none', className)}
            {...props}
        />
    );
}

function ItemTitle({ className, ...props }: ComponentProps<'div'>) {
    return (
        <div
            data-slot="item-title"
            className={cn('flex w-fit items-center gap-2 text-sm leading-snug font-medium', className)}
            {...props}
        />
    );
}

function ItemDescription({ className, ...props }: ComponentProps<'p'>) {
    return (
        <p
            data-slot="item-description"
            className={cn('line-clamp-2 text-sm leading-normal font-normal text-muted-foreground', className)}
            {...props}
        />
    );
}

function ItemActions({ className, ...props }: ComponentProps<'div'>) {
    return <div data-slot="item-actions" className={cn('flex items-center gap-2', className)} {...props} />;
}

function ItemHeader({ className, ...props }: ComponentProps<'div'>) {
    return (
        <div
            data-slot="item-header"
            className={cn('flex basis-full items-center justify-between gap-2', className)}
            {...props}
        />
    );
}

function ItemFooter({ className, ...props }: ComponentProps<'div'>) {
    return (
        <div
            data-slot="item-footer"
            className={cn('flex basis-full items-center justify-between gap-2', className)}
            {...props}
        />
    );
}

export {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemFooter,
    ItemGroup,
    ItemHeader,
    ItemMedia,
    ItemSeparator,
    ItemTitle,
};
