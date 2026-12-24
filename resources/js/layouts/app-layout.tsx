import { usePage } from '@inertiajs/react';
import { useEffect, useState, type ReactNode } from 'react';
import { toast } from 'sonner';

import Navbar from '@/components/layout/navbar';
import Sidebar from '@/components/layout/sidebar';
import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';

interface AppLayoutProps {
    children: ReactNode;
    title?: string;
}

export default function AppLayout({ children, title }: AppLayoutProps) {
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
    const { flash } = usePage();

    useEffect(() => {
        if (typeof flash.toast === 'string') {
            toast.success(flash.toast);
        }
    }, [flash.toast]);

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Sidebar
                open={mobileSidebarOpen}
                desktopOpen={desktopSidebarOpen}
                onClose={() => setMobileSidebarOpen(false)}
                onDesktopClose={() => setDesktopSidebarOpen(false)}
            />

            <div
                className={cn(
                    'flex min-h-screen flex-col transition-[padding-left] duration-200',
                    desktopSidebarOpen ? 'lg:pl-64' : 'lg:pl-0',
                )}
            >
                <Navbar
                    title={title}
                    onMenuClick={() => setMobileSidebarOpen(true)}
                    onDesktopMenuClick={() => setDesktopSidebarOpen((open) => !open)}
                    desktopSidebarOpen={desktopSidebarOpen}
                />
                <main className="flex-1 p-4 pt-20 lg:p-6 lg:pt-22">{children}</main>
            </div>

            <Toaster />
        </div>
    );
}
