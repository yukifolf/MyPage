export interface Project {
    id: number;
    title: string;
    subtitle: string;
    description: string;
    highlights: string[];
    tech: string[];
    github: string;
    color: string;
    created_at?: string;
    updated_at?: string;
}
