import { BookOpen, Menu, Moon, PanelLeft, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NavbarProps {
    title?: string;
    onMenuClick: () => void;
    onDesktopMenuClick: () => void;
    desktopSidebarOpen: boolean;
}

type ThemeName = 'luxury' | 'lofi';

export default function Navbar({ title, onMenuClick, onDesktopMenuClick, desktopSidebarOpen }: NavbarProps) {
    const [hidden, setHidden] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        lastScrollY.current = window.scrollY;

        function onScroll() {
            const current = window.scrollY;
            const delta = current - lastScrollY.current;

            if (Math.abs(delta) < 8) {
                return;
            }

            setHidden(delta > 0 && current > 72);
            lastScrollY.current = current;
        }

        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={cn(
                'fixed inset-x-0 top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur transition-transform duration-200 lg:px-6',
                hidden ? '-translate-y-full' : 'translate-y-0',
            )}
        >
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick} aria-label="Open sidebar">
                <Menu />
            </Button>
            <Button
                variant="ghost"
                size="icon"
                className="hidden lg:inline-flex"
                onClick={onDesktopMenuClick}
                aria-label={desktopSidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
                aria-pressed={desktopSidebarOpen}
            >
                <PanelLeft />
            </Button>

            <h1 className="flex-1 truncate text-sm font-medium">{title ?? 'Home'}</h1>

            <a
                href="https://laravel.com/rust/docs"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
                <BookOpen className="size-4" />
                <span className="hidden sm:inline">Docs</span>
            </a>

            <ThemeToggle />
        </header>
    );
}

function ThemeToggle() {
    const [theme, setTheme] = useState<ThemeName>('luxury');

    useEffect(() => {
        const nextTheme = storedTheme();
        setTheme(nextTheme);
        applyTheme(nextTheme);
    }, []);

    function toggle() {
        const nextTheme: ThemeName = theme === 'luxury' ? 'lofi' : 'luxury';
        setTheme(nextTheme);
        applyTheme(nextTheme);
        window.localStorage.setItem('theme', nextTheme);
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggle}
            aria-label={theme === 'luxury' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            {theme === 'luxury' ? <Sun /> : <Moon />}
        </Button>
    );
}

function storedTheme(): ThemeName {
    const stored = window.localStorage.getItem('theme');
    return stored === 'lofi' || stored === 'light' ? 'lofi' : 'luxury';
}

function applyTheme(theme: ThemeName) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'luxury');
}
