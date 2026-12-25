import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface DevProps {
    SEO: string;
    children?: ReactNode;
}

export default function Dev({ SEO, children }: DevProps) {
    if (!import.meta.env.DEV) {
        return null;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mx-auto max-w-5xl space-y-6"
        >
            <Card>
                <CardHeader>
                    <CardTitle>Dev SEO</CardTitle>
                    <CardDescription>Description rendered on the server for this page</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                    <p>{SEO}</p>
                    {children}
                </CardContent>
            </Card>
        </motion.div>
    );
}
