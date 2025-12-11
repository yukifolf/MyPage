import { Plus } from 'lucide-react';
import { Link } from '@inertiajs/react';

export function AddProjectCard() {
    return (
        <Link
            href="/dashboard/projects/create"
            className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-dashed border-sidebar-border/70 bg-sidebar/50 transition-colors hover:border-sidebar-border hover:bg-sidebar dark:border-sidebar-border/70 dark:bg-sidebar/30 dark:hover:border-sidebar-border dark:hover:bg-sidebar/50"
        >
            <div className="flex flex-col items-center gap-2 text-center">
                <div className="rounded-lg bg-sidebar p-3 dark:bg-sidebar-foreground/10">
                    <Plus className="h-6 w-6 text-foreground/60 dark:text-foreground/40" />
                </div>
                <div>
                    <p className="font-600 text-sm text-foreground dark:text-foreground">
                        Dodaj nowy projekt
                    </p>
                    <p className="text-xs text-foreground/50 dark:text-foreground/40">
                        Stwórz nowy projekt
                    </p>
                </div>
            </div>
        </Link>
    );
}
