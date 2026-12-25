import { useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { BookOpen, Home, LayoutDashboard, LucideIcon, PanelLeftClose, Shield, X } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

interface NavItem {
    name: string;
    href: string;
    icon: LucideIcon;
    external?: boolean;
}

interface NavGroup {
    label: string;
    items: NavItem[];
}

const navigation: NavGroup[] = [
    {
        label: 'Main',
        items: [
            { name: 'Home', href: '/', icon: Home },
            { name: 'Welcome', href: '/welcome', icon: LayoutDashboard },
        ],
    },
    {
        label: 'Admin',
        items: [{ name: 'Admin', href: '/admin', icon: Shield }],
    },
    {
        label: 'Resources',
        items: [{ name: 'Documentation', href: 'https://laravel.com/rust/docs', icon: BookOpen, external: true }],
    },
];

const linkBase =
    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring';

interface SidebarProps {
    open: boolean;
    desktopOpen: boolean;
    onClose: () => void;
    onDesktopClose: () => void;
}

export default function Sidebar({ open, desktopOpen, onClose, onDesktopClose }: SidebarProps) {
    const { url } = usePage();
    const path = url.split(/[?#]/, 1)[0];

    const isCurrent = (href: string) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`));

    // Escape closes the mobile drawer
    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [open, onClose]);

    // Stop the page behind the mobile drawer from scrolling
    useEffect(() => {
        if (!open) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previous;
        };
    }, [open]);

    return (
        <>
            <div
                aria-hidden="true"
                onClick={onClose}
                className={cn(
                    'fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-200 lg:hidden',
                    open ? 'opacity-100' : 'pointer-events-none opacity-0',
                )}
            />

            <aside
                className={cn(
                    'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground',
                    'transition-[transform,visibility] duration-200',
                    open ? 'visible translate-x-0' : 'invisible -translate-x-full',
                    desktopOpen ? 'lg:visible lg:translate-x-0' : 'lg:invisible lg:-translate-x-full',
                )}
            >
                <div className="flex h-16 items-center justify-between border border-sidebar-border m-2 px-5 rounded-2xl">
                    <Link href="/" className={cn(linkBase, 'px-0 font-semibold hover:bg-transparent')}>
                        <span className="flex size-7 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
                            LR
                        </span>
                        Laravel Rust
                    </Link>

                    <div className="flex items-center gap-1">
                        <Button
                            type="button"
                            onClick={onDesktopClose}
                            aria-label="Hide sidebar"
                            icon={PanelLeftClose}
                        />
                        <Button
                            type="button"
                            onClick={onClose}
                            aria-label="Close sidebar"
                            className="rounded-md p-1.5 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring lg:hidden"
                        >
                            <X className="size-4" />
                        </Button>
                    </div>
                </div>

                <nav aria-label="Main" className="flex-1 space-y-6 overflow-y-auto p-5">
                    {navigation.map((group) => (
                        <div key={group.label} className="space-y-1">
                            <p className="px-3 pb-1 text-xs font-medium uppercase tracking-wider text-sidebar-foreground/50">
                                {group.label}
                            </p>

                            {group.items.map((item) => {
                                const Icon = item.icon;

                                if (item.external) {
                                    return (
                                        <a
                                            key={item.name}
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={cn(
                                                linkBase,
                                                'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                                            )}
                                        >
                                            <Icon className="size-4" />
                                            {item.name}
                                            <span className="sr-only">(opens in a new tab)</span>
                                        </a>
                                    );
                                }

                                const active = isCurrent(item.href);

                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={onClose}
                                        aria-current={active ? 'page' : undefined}
                                        className={cn(
                                            linkBase,
                                            active
                                                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                                                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                                        )}
                                    >
                                        <Icon className="size-4" />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </div>
                    ))}
                </nav>

                <div className="border-t border-sidebar-border p-3 text-xs text-sidebar-foreground/60">
                    Laravel for Rust &middot; 0.5
                </div>
            </aside>
        </>
    );
}
