import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, Layers, Palette, Server, Sparkles, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from '@/components/ui/item';
import { Button } from '@/components/ui/button';
import TeamMembers from '@/components/team-members';
import AppLayout from '@/layouts/app-layout';

const stack = [
    {
        name: 'Backend',
        icon: Server,
        items: ['Rust + laravel-rust 0.5', 'PostgreSQL', 'Inertia responses'],
    },
    {
        name: 'Frontend',
        icon: Layers,
        items: ['React 19', 'Inertia v3', 'TypeScript'],
    },
    {
        name: 'Styling',
        icon: Palette,
        items: ['Tailwind CSS v4', 'daisyUI', 'shadcn/ui'],
    },
    {
        name: 'Extras',
        icon: Sparkles,
        items: ['lucide-react icons', 'motion animations'],
    },
];

const commands = [
    { command: 'laravel serve', description: 'Start the application server' },
    { command: 'laravel migrate', description: 'Run the pending database migrations' },
    { command: 'npm run dev', description: 'Start Vite, the server, and the queue worker' },
    { command: 'cargo test', description: 'Run the test suite' },
];

export default function Home() {
    return (
        <>
            <Head title="Home" />

            <AppLayout title="Home">
                <motion.div
                    initial={{ y: 12 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="mx-auto max-w-5xl space-y-6"
                >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-2xl font-semibold tracking-tight">Welcome home</h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Your Laravel for Rust application, with the frontend stack wired up and ready.
                            </p>
                        </div>
                        <Button asChild className="w-fit">
                            <a href="https://laravel.com/rust/docs" target="_blank" rel="noreferrer">
                                Read the docs
                                <ArrowUpRight />
                            </a>
                        </Button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {stack.map((group, index) => (
                            <motion.div
                                key={group.name}
                                initial={{ y: 8 }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.3, delay: 0.05 * index }}
                                className="rounded-lg border border-border bg-card p-4 text-card-foreground shadow-xs"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="flex size-8 items-center justify-center rounded-md bg-accent text-accent-foreground">
                                        <group.icon className="size-4" />
                                    </span>
                                    <h3 className="text-sm font-medium">{group.name}</h3>
                                </div>
                                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                                    {group.items.map((item) => (
                                        <li key={item} className="flex items-center gap-2">
                                            <span className="size-1 rounded-full bg-muted-foreground/60" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>

                    <div className="rounded-lg border border-border bg-card text-card-foreground shadow-xs">
                        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                            <Terminal className="size-4 text-muted-foreground" />
                            <h3 className="text-sm font-medium">Getting started</h3>
                        </div>
                        <ul className="divide-y divide-border">
                            {commands.map((entry) => (
                                <li
                                    key={entry.command}
                                    className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <code className="w-fit rounded bg-muted px-2 py-0.5 font-mono text-xs text-foreground">
                                        {entry.command}
                                    </code>
                                    <span className="text-sm text-muted-foreground">{entry.description}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <TeamMembers />

                    <ItemGroup>
                        <Item asChild variant="outline">
                            <Link href="/welcome">
                                <ItemMedia variant="icon">
                                    <Sparkles />
                                </ItemMedia>
                                <ItemContent>
                                    <ItemTitle>Looking for the starter welcome screen?</ItemTitle>
                                    <ItemDescription>It now lives at /welcome.</ItemDescription>
                                </ItemContent>
                                <ItemActions>
                                    <ArrowUpRight className="size-4 text-muted-foreground" />
                                </ItemActions>
                            </Link>
                        </Item>
                    </ItemGroup>
                </motion.div>
            </AppLayout>
        </>
    );
}
