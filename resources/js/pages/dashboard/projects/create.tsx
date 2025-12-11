import { FormEvent, useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { dashboard } from '@/routes';
import { X } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Projekty',
        href: '/dashboard/projects',
    },
    {
        title: 'Dodaj projekt',
        href: '/dashboard/projects/create',
    },
];

interface FormData {
    title: string;
    subtitle: string;
    description: string;
    highlights: string[];
    tech: string[];
    github: string;
    color: string;
}

export default function CreateProject() {
    const { data, setData, post, processing, errors } = useForm<FormData>({
        title: '',
        subtitle: '',
        description: '',
        highlights: [],
        tech: [],
        github: '',
        color: 'from-blue-500 to-cyan-500',
    });

    const [highlightInput, setHighlightInput] = useState('');
    const [techInput, setTechInput] = useState('');
    const [jsonError, setJsonError] = useState('');

    const handleImportJSON = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const jsonText = e.target.value;
        setJsonError('');

        if (!jsonText.trim()) {
            return;
        }

        try {
            const parsed = JSON.parse(jsonText);

            setData({
                title: parsed.title || data.title,
                subtitle: parsed.subtitle || data.subtitle,
                description: parsed.description || data.description,
                highlights: Array.isArray(parsed.highlights)
                    ? parsed.highlights.filter((h: unknown) => h)
                    : data.highlights,
                tech: Array.isArray(parsed.tech)
                    ? parsed.tech.filter((t: unknown) => t)
                    : data.tech,
                github: parsed.github || data.github,
                color: parsed.color || data.color,
            });

            e.target.value = '';
        } catch {
            setJsonError('Nieprawidłowy format JSON');
        }
    };

    const handleAddHighlight = () => {
        if (highlightInput.trim()) {
            setData('highlights', [...data.highlights, highlightInput]);
            setHighlightInput('');
        }
    };

    const handleRemoveHighlight = (index: number) => {
        setData(
            'highlights',
            data.highlights.filter((_, i) => i !== index),
        );
    };

    const handleAddTech = () => {
        if (techInput.trim()) {
            setData('tech', [...data.tech, techInput]);
            setTechInput('');
        }
    };

    const handleRemoveTech = (index: number) => {
        setData(
            'tech',
            data.tech.filter((_, i) => i !== index),
        );
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/dashboard/projects');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dodaj projekt" />
            <div className="flex flex-1 flex-col gap-6 rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                <div>
                    <h1 className="font-600 text-2xl text-foreground">
                        Dodaj nowy projekt
                    </h1>
                    <p className="text-sm text-foreground/60">
                        Wypełnij formularz aby dodać nowy projekt do portfolio
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* JSON Import */}
                    <div>
                        <label className="font-500 mb-2 block text-sm text-foreground">
                            Importuj z JSON
                        </label>
                        <textarea
                            onChange={handleImportJSON}
                            className="w-full rounded-lg border border-sidebar-border/70 bg-sidebar px-3 py-2 text-sm text-foreground placeholder-foreground/40 focus:ring-2 focus:ring-primary focus:outline-none dark:border-sidebar-border dark:bg-sidebar/50"
                            rows={4}
                            placeholder={`Wklej JSON z następującą strukturą:\n{\n  "title": "Tytuł",\n  "subtitle": "Podtytuł",\n  "description": "Opis",\n  "highlights": ["cecha 1", "cecha 2"],\n  "tech": ["React", "TypeScript"],\n  "github": "https://github.com/...",\n  "color": "from-blue-500 to-cyan-500"\n}`}
                        />
                        {jsonError && (
                            <p className="mt-1 text-sm text-red-500">
                                {jsonError}
                            </p>
                        )}
                    </div>

                    {/* Title */}
                    <div>
                        <label className="font-500 mb-2 block text-sm text-foreground">
                            Tytuł projektu
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full rounded-lg border border-sidebar-border/70 bg-sidebar px-3 py-2 text-sm text-foreground placeholder-foreground/40 focus:ring-2 focus:ring-primary focus:outline-none dark:border-sidebar-border dark:bg-sidebar/50"
                            placeholder="np. E-commerce Platform"
                        />
                        {errors.title && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.title}
                            </p>
                        )}
                    </div>

                    {/* Subtitle */}
                    <div>
                        <label className="font-500 mb-2 block text-sm text-foreground">
                            Podtytuł
                        </label>
                        <input
                            type="text"
                            value={data.subtitle}
                            onChange={(e) =>
                                setData('subtitle', e.target.value)
                            }
                            className="w-full rounded-lg border border-sidebar-border/70 bg-sidebar px-3 py-2 text-sm text-foreground placeholder-foreground/40 focus:ring-2 focus:ring-primary focus:outline-none dark:border-sidebar-border dark:bg-sidebar/50"
                            placeholder="np. Web Application"
                        />
                        {errors.subtitle && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.subtitle}
                            </p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="font-500 mb-2 block text-sm text-foreground">
                            Opis
                        </label>
                        <textarea
                            value={data.description}
                            onChange={(e) =>
                                setData('description', e.target.value)
                            }
                            className="w-full rounded-lg border border-sidebar-border/70 bg-sidebar px-3 py-2 text-sm text-foreground placeholder-foreground/40 focus:ring-2 focus:ring-primary focus:outline-none dark:border-sidebar-border dark:bg-sidebar/50"
                            rows={4}
                            placeholder="Opisz projekt..."
                        />
                        {errors.description && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.description}
                            </p>
                        )}
                    </div>

                    {/* Highlights */}
                    <div>
                        <label className="font-500 mb-2 block text-sm text-foreground">
                            Wyróżniające cechy
                        </label>
                        <div className="mb-3 flex gap-2">
                            <input
                                type="text"
                                value={highlightInput}
                                onChange={(e) =>
                                    setHighlightInput(e.target.value)
                                }
                                onKeyPress={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleAddHighlight();
                                    }
                                }}
                                className="flex-1 rounded-lg border border-sidebar-border/70 bg-sidebar px-3 py-2 text-sm text-foreground placeholder-foreground/40 focus:ring-2 focus:ring-primary focus:outline-none dark:border-sidebar-border dark:bg-sidebar/50"
                                placeholder="Dodaj cechę i naciśnij Enter"
                            />
                            <button
                                type="button"
                                onClick={handleAddHighlight}
                                className="font-500 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90"
                            >
                                Dodaj
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {data.highlights.map((highlight, index) =>
                                highlight ? (
                                    <div
                                        key={index}
                                        className="flex items-center gap-2 rounded-lg bg-sidebar px-3 py-1.5 text-sm text-foreground dark:bg-sidebar/50"
                                    >
                                        {highlight}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleRemoveHighlight(index)
                                            }
                                            className="text-foreground/60 hover:text-foreground"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </div>
                                ) : null,
                            )}
                        </div>
                        {errors.highlights && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.highlights}
                            </p>
                        )}
                    </div>

                    {/* Tech Stack */}
                    <div>
                        <label className="font-500 mb-2 block text-sm text-foreground">
                            Tech Stack
                        </label>
                        <div className="mb-3 flex gap-2">
                            <input
                                type="text"
                                value={techInput}
                                onChange={(e) => setTechInput(e.target.value)}
                                onKeyPress={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleAddTech();
                                    }
                                }}
                                className="flex-1 rounded-lg border border-sidebar-border/70 bg-sidebar px-3 py-2 text-sm text-foreground placeholder-foreground/40 focus:ring-2 focus:ring-primary focus:outline-none dark:border-sidebar-border dark:bg-sidebar/50"
                                placeholder="np. React, Tailwind CSS..."
                            />
                            <button
                                type="button"
                                onClick={handleAddTech}
                                className="font-500 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90"
                            >
                                Dodaj
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {data.tech.map((tech, index) =>
                                tech ? (
                                    <div
                                        key={index}
                                        className="flex items-center gap-2 rounded-lg bg-sidebar px-3 py-1.5 text-sm text-foreground dark:bg-sidebar/50"
                                    >
                                        {tech}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleRemoveTech(index)
                                            }
                                            className="text-foreground/60 hover:text-foreground"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </div>
                                ) : null,
                            )}
                        </div>
                        {errors.tech && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.tech}
                            </p>
                        )}
                    </div>

                    {/* GitHub URL */}
                    <div>
                        <label className="font-500 mb-2 block text-sm text-foreground">
                            GitHub URL
                        </label>
                        <input
                            type="url"
                            value={data.github}
                            onChange={(e) => setData('github', e.target.value)}
                            className="w-full rounded-lg border border-sidebar-border/70 bg-sidebar px-3 py-2 text-sm text-foreground placeholder-foreground/40 focus:ring-2 focus:ring-primary focus:outline-none dark:border-sidebar-border dark:bg-sidebar/50"
                            placeholder="https://github.com/..."
                        />
                        {errors.github && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.github}
                            </p>
                        )}
                    </div>

                    {/* Color */}
                    <div>
                        <label className="font-500 mb-2 block text-sm text-foreground">
                            Kolor gradientu
                        </label>
                        <select
                            value={data.color}
                            onChange={(e) => setData('color', e.target.value)}
                            className="w-full rounded-lg border border-sidebar-border/70 bg-sidebar px-3 py-2 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none dark:border-sidebar-border dark:bg-sidebar/50"
                        >
                            <option value="from-blue-500 to-cyan-500">
                                Niebieski
                            </option>
                            <option value="from-purple-500 to-pink-500">
                                Purpurowy
                            </option>
                            <option value="from-green-500 to-emerald-500">
                                Zielony
                            </option>
                            <option value="from-orange-500 to-red-500">
                                Pomarańczowy
                            </option>
                            <option value="from-yellow-500 to-orange-500">
                                Żółty
                            </option>
                        </select>
                        {errors.color && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.color}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="submit"
                            disabled={processing}
                            className="font-500 flex-1 rounded-lg bg-primary px-6 py-2.5 text-sm text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                        >
                            {processing ? 'Dodawanie...' : 'Dodaj projekt'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
