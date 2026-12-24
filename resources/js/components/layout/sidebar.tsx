import { Link, usePage } from '@inertiajs/react';
import { BookOpen, Home, LayoutDashboard, PanelLeftClose, Shield, X } from 'lucide-react';

import { cn } from '@/lib/utils';

const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Admin', href: '/admin', icon: Shield },
    { name: 'Welcome', href: '/welcome', icon: LayoutDashboard },
    { name: 'Documentation', href: 'https://laravel.com/rust/docs', icon: BookOpen, external: true },
];

interface SidebarProps {
    open: boolean;
    desktopOpen: boolean;
    onClose: () => void;
    onDesktopClose: () => void;
}

export default function Sidebar({ open, desktopOpen, onClose, onDesktopClose }: SidebarProps) {
    const { url } = usePage();
    const path = url.split(/[?#]/, 1)[0];

    function isCurrent(href: string) {
        return href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`);
    }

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
                aria-hidden={!open && !desktopOpen}
                className={cn(
                    'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-transform duration-200',
                    open ? 'translate-x-0' : '-translate-x-full max-lg:invisible',
                    desktopOpen ? 'lg:translate-x-0' : 'lg:-translate-x-full lg:invisible',
                )}
            >
                <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
                    <Link href="/" className="flex items-center gap-2 font-semibold">
                        <span className="flex size-7 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
                            LR
                        </span>
                        Laravel Rust
                    </Link>
                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            onClick={onDesktopClose}
                            aria-label="Hide sidebar"
                            className="hidden rounded-md p-1.5 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground lg:inline-flex"
                        >
                            <PanelLeftClose className="size-4" />
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close sidebar"
                            className="rounded-md p-1.5 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground lg:hidden"
                        >
                            <X className="size-4" />
                        </button>
                    </div>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto p-3">
                    {navigation.map((item) => {
                        const isActive = !item.external && isCurrent(item.href);
                        const className = cn(
                            'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                            isActive
                                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                        );

                        return item.external ? (
                            <a key={item.name} href={item.href} target="_blank" rel="noreferrer" className={className}>
                                <item.icon className="size-4" />
                                {item.name}
                            </a>
                        ) : (
                            <Link key={item.name} href={item.href} onClick={onClose} className={className}>
                                <item.icon className="size-4" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="border-t border-sidebar-border p-3 text-xs text-sidebar-foreground/60">
                    Laravel for Rust &middot; 0.5
                </div>
            </aside>
        </>
    );
}
