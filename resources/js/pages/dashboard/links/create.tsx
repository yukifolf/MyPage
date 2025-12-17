import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface Link {
    id: number;
    title: string;
    url: string;
    icon: string;
    color: string;
}

interface Props {
    link?: Link;
}

export default function CreateLink({ link }: Props) {
    const isEditing = !!link;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: dashboard().url,
        },
        {
            title: 'Linki',
            href: '/dashboard/links',
        },
        {
            title: isEditing ? 'Edytuj link' : 'Dodaj link',
            href: isEditing
                ? `/dashboard/links/${link.id}/edit`
                : '/dashboard/links/create',
        },
    ];

    const { data, setData, post, put, processing, errors } = useForm({
        title: link?.title || '',
        url: link?.url || '',
        icon: link?.icon || '',
        color: link?.color || 'from-blue-500 to-cyan-500',
    });

    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (isEditing) {
            put(`/dashboard/links/${link.id}`);
        } else {
            post('/dashboard/links');
        }
    };

    const handleDelete = () => {
        if (isEditing) {
            router.delete(`/dashboard/links/${link.id}`, {
                onSuccess: () => {
                    router.visit('/dashboard/links');
                },
            });
        }
    };

    const colorOptions = [
        { value: 'from-blue-500 to-cyan-500', label: 'Niebieski' },
        { value: 'from-purple-500 to-pink-500', label: 'Purpurowy' },
        { value: 'from-green-500 to-emerald-500', label: 'Zielony' },
        { value: 'from-orange-500 to-red-500', label: 'Pomarańczowy' },
        { value: 'from-yellow-500 to-orange-500', label: 'Żółty' },
        { value: 'from-red-500 to-pink-500', label: 'Czerwony' },
        { value: 'from-indigo-500 to-blue-500', label: 'Indygo' },
        { value: 'from-gray-700 to-gray-900', label: 'Szary' },
    ];

    const commonIcons = [
        '🐙',
        '𝕏',
        '💼',
        '🌐',
        '✉️',
        '📱',
        '💻',
        '🎨',
        '🎬',
        '🎵',
        '📷',
        '🎮',
        '📚',
        '🔗',
        '💡',
        '🚀',
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={isEditing ? 'Edytuj link' : 'Dodaj link'} />
            <div className="flex flex-1 flex-col gap-6 rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="font-600 text-2xl text-foreground">
                            {isEditing ? 'Edytuj link' : 'Dodaj nowy link'}
                        </h1>
                        <p className="text-sm text-foreground/60">
                            {isEditing
                                ? 'Zaktualizuj informacje o linku'
                                : 'Wypełnij formularz aby dodać nowy link'}
                        </p>
                    </div>
                    {isEditing && (
                        <button
                            type="button"
                            onClick={() => setShowDeleteConfirm(true)}
                            className="font-500 flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
                        >
                            <Trash2 className="h-4 w-4" />
                            Usuń link
                        </button>
                    )}
                </div>

                {showDeleteConfirm && (
                    <div className="rounded-lg border border-red-500 bg-red-500/10 p-4">
                        <p className="mb-3 text-sm text-foreground">
                            Czy na pewno chcesz usunąć ten link? Tej operacji
                            nie można cofnąć.
                        </p>
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={handleDelete}
                                className="font-500 rounded-lg bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
                            >
                                Tak, usuń
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowDeleteConfirm(false)}
                                className="font-500 rounded-lg bg-sidebar px-4 py-2 text-sm text-foreground hover:bg-sidebar/80"
                            >
                                Anuluj
                            </button>
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Title */}
                    <div>
                        <label className="font-500 mb-2 block text-sm text-foreground">
                            Tytuł
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full rounded-lg border border-sidebar-border/70 bg-sidebar px-3 py-2 text-sm text-foreground placeholder-foreground/40 focus:ring-2 focus:ring-primary focus:outline-none dark:border-sidebar-border dark:bg-sidebar/50"
                            placeholder="np. GitHub"
                        />
                        {errors.title && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.title}
                            </p>
                        )}
                    </div>

                    {/* URL */}
                    <div>
                        <label className="font-500 mb-2 block text-sm text-foreground">
                            URL
                        </label>
                        <input
                            type="url"
                            value={data.url}
                            onChange={(e) => setData('url', e.target.value)}
                            className="w-full rounded-lg border border-sidebar-border/70 bg-sidebar px-3 py-2 text-sm text-foreground placeholder-foreground/40 focus:ring-2 focus:ring-primary focus:outline-none dark:border-sidebar-border dark:bg-sidebar/50"
                            placeholder="https://example.com"
                        />
                        {errors.url && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.url}
                            </p>
                        )}
                    </div>

                    {/* Icon */}
                    <div>
                        <label className="font-500 mb-2 block text-sm text-foreground">
                            Ikona
                        </label>
                        <div className="mb-3 flex gap-2">
                            <input
                                type="text"
                                value={data.icon}
                                onChange={(e) =>
                                    setData('icon', e.target.value)
                                }
                                maxLength={2}
                                className="flex-1 rounded-lg border border-sidebar-border/70 bg-sidebar px-3 py-2 text-sm text-foreground placeholder-foreground/40 focus:ring-2 focus:ring-primary focus:outline-none dark:border-sidebar-border dark:bg-sidebar/50"
                                placeholder="np. 🐙"
                            />
                            <div className="flex items-center text-2xl">
                                {data.icon || '❓'}
                            </div>
                        </div>
                        <div className="mb-3">
                            <p className="mb-2 text-xs text-foreground/60">
                                Popularne ikony:
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {commonIcons.map((emoji) => (
                                    <button
                                        key={emoji}
                                        type="button"
                                        onClick={() => setData('icon', emoji)}
                                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-sidebar-border/70 text-lg hover:bg-sidebar dark:border-sidebar-border dark:bg-sidebar/50"
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        </div>
                        {errors.icon && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.icon}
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
                            {colorOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        {data.color && (
                            <div
                                className={`mt-3 h-12 rounded-lg bg-gradient-to-r ${data.color}`}
                            />
                        )}
                        {errors.color && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.color}
                            </p>
                        )}
                    </div>

                    {/* Preview */}
                    <div className="rounded-lg border border-sidebar-border/70 bg-sidebar p-4 dark:border-sidebar-border dark:bg-sidebar/50">
                        <p className="font-500 mb-3 text-xs text-foreground/60 uppercase">
                            Podgląd
                        </p>
                        <a
                            href="#"
                            onClick={(e) => e.preventDefault()}
                            className={`flex items-center justify-center gap-3 rounded-lg bg-gradient-to-r ${data.color} p-4 text-white transition-all duration-300 hover:scale-105 hover:shadow-lg`}
                        >
                            <span className="text-2xl">
                                {data.icon || '❓'}
                            </span>
                            <span className="font-semibold">
                                {data.title || 'Tytuł'}
                            </span>
                        </a>
                    </div>

                    {/* Submit Button */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="submit"
                            disabled={processing}
                            className="font-500 flex-1 rounded-lg bg-primary px-6 py-2.5 text-sm text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                        >
                            {processing
                                ? isEditing
                                    ? 'Zapisywanie...'
                                    : 'Dodawanie...'
                                : isEditing
                                  ? 'Zapisz zmiany'
                                  : 'Dodaj link'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
