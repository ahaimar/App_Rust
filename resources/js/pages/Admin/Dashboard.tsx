import { Form, Link } from '@inertiajs/react';
import { Activity, ArrowUpRight, LayoutDashboard, ShieldCheck, UserPlus, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import Dev from '@/components/ui/dev';

interface Stat {
    label: string;
    value: string;
    change: string;
}

interface ActivityItem {
    id: number;
    actor: string;
    action: string;
    time: string;
    status: string;
}

interface Props {
    stats: Stat[];
    recentActivity: ActivityItem[];
}

const statIcons = [Users, Activity, LayoutDashboard, ShieldCheck];

export default function Dashboard({ stats, recentActivity }: Props) {
    return (
        <>
            <AppLayout title="Admin Dashboard">
                <div className="mx-auto max-w-6xl space-y-6">
                   
                    <Dev SEO="Manage users and review recent activity from the admin dashboard." />

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Admin</p>
                            <h2 className="mt-1 text-2xl font-semibold tracking-tight">Dashboard</h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Overview of key metrics and recent activity.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <AddUserDialog />
                            <Button asChild variant="outline">
                                <Link href="/">
                                    View site
                                    <ArrowUpRight />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {stats.map((stat, index) => {
                            const Icon = statIcons[index % statIcons.length];

                            return (
                                <Card key={stat.label}>
                                    <CardHeader className="gap-3">
                                        <div className="flex items-center justify-between gap-3">
                                            <CardDescription>{stat.label}</CardDescription>
                                            <span className="flex size-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
                                                <Icon className="size-4" />
                                            </span>
                                        </div>
                                        <CardTitle className="text-2xl">{stat.value}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">{stat.change}</p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>

                    <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
                        <Card>
                            <CardHeader>
                                <CardTitle>Recent activity</CardTitle>
                                <CardDescription>Latest actions across the application.</CardDescription>
                            </CardHeader>
                            <CardContent className="px-0">
                                <ul className="divide-y divide-border">
                                    {recentActivity.map((item) => (
                                        <li
                                            key={item.id}
                                            className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
                                        >
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium text-foreground">
                                                    {item.action}
                                                </p>
                                                <p className="mt-1 text-sm text-muted-foreground">
                                                    {item.actor} · {item.time}
                                                </p>
                                            </div>
                                            <span className="inline-flex w-fit items-center rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                                                {item.status}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Quick actions</CardTitle>
                                <CardDescription>Common admin tasks.</CardDescription>
                                <CardAction>
                                    <span className="rounded-full border border-border px-2 py-1 text-xs text-muted-foreground">
                                        Demo
                                    </span>
                                </CardAction>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Button className="w-full justify-between" variant="outline" type="button">
                                    Manage users
                                    <Users className="size-4" />
                                </Button>
                                <Button className="w-full justify-between" variant="outline" type="button">
                                    Review activity
                                    <Activity className="size-4" />
                                </Button>
                                <Button className="w-full justify-between" variant="outline" type="button">
                                    Security settings
                                    <ShieldCheck className="size-4" />
                                </Button>
                                <p className="pt-2 text-xs leading-5 text-muted-foreground">
                                    This dashboard is a starter page. Wire these actions to real routes and data as your
                                    admin features grow.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </AppLayout>
        </>
    );
}

function AddUserDialog() {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button icon={UserPlus}>Add new user</Button>
            </DialogTrigger>
            <DialogContent>
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                >
                    <DialogHeader>
                        <DialogTitle>Add a new user</DialogTitle>
                        <DialogDescription>
                            Create an account with a name, email address, and password.
                        </DialogDescription>
                    </DialogHeader>

                    <Form action="/admin/users" method="post" onSuccess={() => setOpen(false)} resetOnSuccess>
                        {({ errors, processing }) => (
                            <div className="space-y-4">
                                <FieldGroup className="gap-4">
                                    <Field>
                                        <FieldLabel htmlFor="user-name">Name</FieldLabel>
                                        <Input id="user-name" name="name" autoComplete="name" required />
                                        <FieldError>{errors.name}</FieldError>
                                    </Field>
                                    <Field>
                                        <FieldLabel htmlFor="user-email">Email</FieldLabel>
                                        <Input
                                            id="user-email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            required
                                        />
                                        <FieldError>{errors.email}</FieldError>
                                    </Field>
                                    <Field>
                                        <FieldLabel htmlFor="user-password">Password</FieldLabel>
                                        <Input
                                            id="user-password"
                                            name="password"
                                            type="password"
                                            autoComplete="new-password"
                                            required
                                        />
                                        <FieldError>{errors.password}</FieldError>
                                    </Field>
                                    <Field>
                                        <FieldLabel htmlFor="user-password-confirmation">Confirm password</FieldLabel>
                                        <Input
                                            id="user-password-confirmation"
                                            name="password_confirmation"
                                            type="password"
                                            autoComplete="new-password"
                                            required
                                        />
                                        <FieldError>{errors.password_confirmation}</FieldError>
                                    </Field>
                                </FieldGroup>

                                <DialogFooter>
                                    <Button type="submit" text="Create user" loading={processing} />
                                </DialogFooter>
                            </div>
                        )}
                    </Form>
                </motion.div>
            </DialogContent>
        </Dialog>
    );
}
