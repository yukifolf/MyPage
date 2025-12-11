import { AddProjectCard } from '@/components/ui/add-project-card';
import { ProjectCard } from '@/components/ui/project-card';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

interface Project {
    id: number;
    title: string;
    subtitle: string;
    description: string;
    highlights: string[];
    tech: string[];
    github: string;
    color: string;
}

interface Props {
    projects?: Project[];
}

export default function Dashboard({ projects = [] }: Props) {
    console.log('Projects received:', projects);
    console.log('Projects type:', typeof projects);
    console.log('Is array?', Array.isArray(projects));
    console.log('Length:', projects?.length);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <AddProjectCard />

                    {/* Debug output */}
                    <div className="rounded-xl border p-4">
                        <pre>{JSON.stringify(projects, null, 2)}</pre>
                    </div>

                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}

                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
            </div>
        </AppLayout>
    );
}
