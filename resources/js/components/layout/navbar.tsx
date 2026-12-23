import { BookOpen, Menu, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';

interface NavbarProps {
    title?: string;
    onMenuClick: () => void;
}

export default function Navbar({ title, onMenuClick }: NavbarProps) {
    return (
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur lg:px-6">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick} aria-label="Open sidebar">
                <Menu />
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
    const [dark, setDark] = useState(false);

    useEffect(() => {
        const stored = window.localStorage.getItem('theme');
        const isDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
        setDark(isDark);
        document.documentElement.classList.toggle('dark', isDark);
    }, []);

    function toggle() {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle('dark', next);
        window.localStorage.setItem('theme', next ? 'dark' : 'light');
    }

    return (
        <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
            {dark ? <Sun /> : <Moon />}
        </Button>
    );
}
