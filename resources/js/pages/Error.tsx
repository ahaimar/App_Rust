import { Head, Link } from '@inertiajs/react';

import { Button } from '@/components/ui/button';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

const titles: Record<number, string> = {
    403: 'Forbidden',
    404: 'Page not found',
    500: 'Server error',
    503: 'Service unavailable',
};

export default function Error({ error }: Props) {
    const title = titles[error.status] ?? 'Something went wrong';

    return (
        <>
            <Head title={`${error.status} · ${title}`} />

            <div className="flex min-h-screen items-center justify-center bg-background px-6 py-16 text-foreground">
                <main className="w-full max-w-md rounded-lg border border-border bg-card p-8 text-center shadow-xs">
                    <p className="text-sm font-medium text-muted-foreground">Error {error.status}</p>
                    <h1 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h1>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{error.message}</p>
                    <div className="mt-6 flex justify-center">
                        <Button asChild>
                            <Link href="/">Go home</Link>
                        </Button>
                    </div>
                </main>
            </div>
        </>
    );
}
