import { Link } from '@inertiajs/react';
import { Github, Pencil } from 'lucide-react';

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
    project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <div className="group relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar dark:border-sidebar-border dark:bg-sidebar/50">
            <div
                className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10`}
            />
            <div className="relative flex h-full flex-col justify-between p-4">
                <div>
                    <h3 className="font-600 mb-1 text-lg text-foreground">
                        {project.title}
                    </h3>
                    <p className="text-sm text-foreground/60">
                        {project.subtitle}
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Link
                        href={`/dashboard/projects/${project.id}/edit`}
                        className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:bg-primary/90"
                    >
                        <Pencil className="h-3 w-3" />
                        Edytuj
                    </Link>
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-lg bg-sidebar-accent px-3 py-1.5 text-xs text-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:bg-sidebar-accent/80"
                    >
                        <Github className="h-3 w-3" />
                        GitHub
                    </a>
                </div>
            </div>
        </div>
    );
}
