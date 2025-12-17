import { Link } from '@inertiajs/react';
import { Github, Pencil, Plus } from 'lucide-react';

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

interface ProjectCardProps {
    projects: Project[];
}

export function ProjectCard({ projects }: ProjectCardProps) {
    return (
        <div className="w-full max-w-3xl mx-auto rounded-xl border bg-sidebar p-4">
            <h2 className="mb-4 text-xl font-bold text-foreground">All Projects</h2>
            <div className="space-y-4">
                {(projects ?? []).map((project: Project) => (
                    <div key={project.id} className="flex flex-col gap-1 border-b pb-2 last:border-b-0">
                        <div className="flex items-center justify-between">
                            <span className="font-semibold">{project.title}</span>
                            <div className="flex gap-2">
                                <Link
                                    href={`/dashboard/projects/${project.id}/edit`}
                                    className="flex items-center gap-1.5 rounded-lg bg-primary px-2 py-1 text-xs text-primary-foreground hover:bg-primary/90"
                                >
                                    <Pencil className="h-3 w-3" />
                                    Edit
                                </Link>
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 rounded-lg bg-sidebar-accent px-2 py-1 text-xs text-foreground hover:bg-sidebar-accent/80"
                                >
                                    <Github className="h-3 w-3" />
                                    GitHub
                                </a>
                            </div>
                        </div>
                        <span className="text-sm text-foreground/60">{project.subtitle}</span>
                    </div>
                ))}
            </div>
            <div>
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
            </div>
        </div>
    );
}
