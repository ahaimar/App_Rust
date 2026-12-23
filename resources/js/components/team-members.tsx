import type { Column, ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown, UserPlus, Users } from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { DataTable } from '@/components/ui/data-table';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';

interface Member {
    id: string;
    name: string;
    email: string;
    role: 'Owner' | 'Admin' | 'Member';
}

const roles: Member['role'][] = ['Owner', 'Admin', 'Member'];

const initialMembers: Member[] = [
    { id: '1', name: 'Ada Lovelace', email: 'ada@example.com', role: 'Owner' },
    { id: '2', name: 'Grace Hopper', email: 'grace@example.com', role: 'Admin' },
    { id: '3', name: 'Alan Turing', email: 'alan@example.com', role: 'Member' },
    { id: '4', name: 'Margaret Hamilton', email: 'margaret@example.com', role: 'Admin' },
    { id: '5', name: 'Linus Torvalds', email: 'linus@example.com', role: 'Member' },
    { id: '6', name: 'Barbara Liskov', email: 'barbara@example.com', role: 'Member' },
];

const columns: ColumnDef<Member>[] = [
    {
        id: 'select',
        header: ({ table }) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')}
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: 'name',
        header: ({ column }) => <SortableHeader column={column}>Name</SortableHeader>,
        cell: ({ row }) => <span className="font-medium">{row.original.name}</span>,
    },
    {
        accessorKey: 'email',
        header: 'Email',
        cell: ({ row }) => <span className="text-muted-foreground">{row.original.email}</span>,
    },
    {
        accessorKey: 'role',
        header: 'Role',
        cell: ({ row }) => (
            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                {row.original.role}
            </span>
        ),
    },
];

function SortableHeader({ column, children }: { column: Column<Member, unknown>; children: ReactNode }) {
    const sorted = column.getIsSorted();

    return (
        <Button variant="ghost" size="sm" className="-ml-3 h-8" onClick={() => column.toggleSorting(sorted === 'asc')}>
            {children}
            <ArrowUpDown className={sorted ? 'opacity-100' : 'opacity-50'} />
        </Button>
    );
}

export default function TeamMembers() {
    const [members, setMembers] = useState(initialMembers);
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<Member['role']>('Member');
    const [note, setNote] = useState('');
    const [sendInvite, setSendInvite] = useState(true);

    function addMember(event: FormEvent) {
        event.preventDefault();

        const member = { id: crypto.randomUUID(), name: name.trim(), email: email.trim(), role };
        setMembers((current) => [...current, member]);
        toast.success('Member added', {
            description: `${member.name} joined as ${member.role}${sendInvite ? ' and an invite was sent' : ''}.`,
        });

        setName('');
        setEmail('');
        setRole('Member');
        setNote('');
        setSendInvite(true);
        setOpen(false);
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Users className="size-4 text-muted-foreground" />
                    Team members
                </CardTitle>
                <CardAction>
                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button size="sm">
                                <UserPlus />
                                Add member
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <form onSubmit={addMember} className="space-y-4">
                                <DialogHeader>
                                    <DialogTitle>Add a team member</DialogTitle>
                                    <DialogDescription>
                                        This demo updates the table on this page only.
                                    </DialogDescription>
                                </DialogHeader>

                                <FieldGroup className="gap-4">
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        <Field>
                                            <FieldLabel htmlFor="member-name">Name</FieldLabel>
                                            <Input
                                                id="member-name"
                                                value={name}
                                                onChange={(event) => setName(event.target.value)}
                                                required
                                            />
                                        </Field>
                                        <Field>
                                            <FieldLabel htmlFor="member-email">Email</FieldLabel>
                                            <Input
                                                id="member-email"
                                                type="email"
                                                value={email}
                                                onChange={(event) => setEmail(event.target.value)}
                                                required
                                            />
                                        </Field>
                                    </div>

                                    <Field>
                                        <FieldLabel htmlFor="member-role">Role</FieldLabel>
                                        <Select
                                            value={role}
                                            onValueChange={(value) => setRole(value as Member['role'])}
                                        >
                                            <SelectTrigger id="member-role" className="w-full">
                                                <SelectValue placeholder="Select a role" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {roles.map((option) => (
                                                    <SelectItem key={option} value={option}>
                                                        {option}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </Field>

                                    <Field>
                                        <FieldLabel htmlFor="member-note">Note</FieldLabel>
                                        <Textarea
                                            id="member-note"
                                            placeholder="Optional note for the invite..."
                                            value={note}
                                            onChange={(event) => setNote(event.target.value)}
                                        />
                                    </Field>

                                    <Field orientation="horizontal" className="rounded-md border p-3">
                                        <FieldContent>
                                            <FieldLabel htmlFor="send-invite">Send invite email</FieldLabel>
                                            <FieldDescription>
                                                Notifies the member when they are added.
                                            </FieldDescription>
                                        </FieldContent>
                                        <Switch id="send-invite" checked={sendInvite} onCheckedChange={setSendInvite} />
                                    </Field>
                                </FieldGroup>

                                <DialogFooter>
                                    <Button type="submit" size="sm">
                                        Save member
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </CardAction>
            </CardHeader>

            <CardContent>
                <DataTable
                    columns={columns}
                    data={members}
                    filterColumn="name"
                    filterPlaceholder="Filter by name..."
                    pageSize={5}
                />
            </CardContent>
        </Card>
    );
}
