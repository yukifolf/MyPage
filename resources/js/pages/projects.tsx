import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
} from '@/components/ui/navigation-menu';
import { type SharedData } from '@/types';
import type { Project } from '@/types/Project';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';

interface ProjectsProps {
    projects: Project[];
}

export default function Projects() {
    const { auth, projects } = usePage<SharedData & ProjectsProps>().props;

    return (
        <>
            <Head title="Projekty">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <div className="flex min-h-screen flex-col bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a]">
                {/* Header */}
                <header className="sticky top-0 z-50 border-b border-[#19140035] bg-[#FDFDFC]/80 backdrop-blur-sm dark:border-[#3E3E3A] dark:bg-[#0a0a0a]/80">
                    <div className="flex items-center justify-between gap-4 px-6 py-4 lg:px-8">
                        <div className="flex items-center gap-3">
                            <img
                                src="logo.svg"
                                className="h-5 w-auto"
                                alt="Logo"
                            />
                            <NavigationMenu className="hidden list-none items-center gap-6 md:flex">
                                <NavigationMenuItem>
                                    <NavigationMenuLink asChild>
                                        <Link
                                            href="/"
                                            className="text-sm text-[#1b1b18] hover:text-[#1b1b18]/70 dark:text-[#EDEDEC] dark:hover:text-[#EDEDEC]/70"
                                        >
                                            Home
                                        </Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                                <NavigationMenuItem>
                                    <NavigationMenuLink asChild>
                                        <Link
                                            href="/about"
                                            className="text-sm text-[#1b1b18] hover:text-[#1b1b18]/70 dark:text-[#EDEDEC] dark:hover:text-[#EDEDEC]/70"
                                        >
                                            O mnie
                                        </Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                                <NavigationMenuItem>
                                    <NavigationMenuLink asChild>
                                        <Link
                                            href="/projects"
                                            className="font-500 text-sm text-[#1b1b18] dark:text-[#EDEDEC]"
                                        >
                                            Projekty
                                        </Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                            </NavigationMenu>
                        </div>
                        <div className="flex items-center gap-3">
                            {auth.user ? (
                                <Link
                                    href="/dashboard"
                                    className="inline-block rounded-sm border border-[#19140035] px-4 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="hidden rounded-sm border border-transparent px-4 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#19140035] sm:inline-block dark:text-[#EDEDEC] dark:hover:border-[#3E3E3A]"
                                    >
                                        Log in
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1">
                    {/* Intro Section */}
                    <section className="border-b border-[#19140035] px-6 py-16 lg:px-8 lg:py-24 dark:border-[#3E3E3A]">
                        <div className="mx-auto max-w-4xl">
                            <h1 className="font-600 mb-6 text-5xl text-[#1b1b18] lg:text-5xl dark:text-[#EDEDEC]">
                                Wybrane Projekty
                            </h1>
                            <p className="text-lg leading-relaxed text-[#1b1b18]/70 dark:text-[#EDEDEC]/70">
                                Rozwiązuję problemy techniczne, tworząc
                                skalowalne API, narzędzia automatyzujące i
                                systemy zintegrowane. Oto próbka mojego kodu.
                            </p>
                        </div>
                    </section>

                    {/* Projects Grid */}
                    <section className="px-6 py-16 lg:px-8 lg:py-24 dark:border-[#3E3E3A]">
                        <div className="mx-auto max-w-4xl space-y-12">
                            {projects.map((project) => (
                                <div
                                    key={project.id}
                                    className="overflow-hidden rounded-lg border border-[#19140035] bg-white shadow-sm dark:border-[#3E3E3A] dark:bg-[#1a1a19]"
                                >
                                    {/* Project Header */}
                                    <div
                                        className={`bg-gradient-to-r ${project.color} h-1`}
                                    />

                                    <div className="p-8 lg:p-10">
                                        <div className="mb-4">
                                            <span className="font-500 inline-block rounded-full bg-[#f5f5f2] px-3 py-1 text-xs text-[#1b1b18] dark:bg-[#262625] dark:text-[#EDEDEC]">
                                                {project.subtitle}
                                            </span>
                                        </div>

                                        <h2 className="font-600 mb-3 text-3xl text-[#1b1b18] dark:text-[#EDEDEC]">
                                            {project.title}
                                        </h2>

                                        <p className="mb-8 text-base leading-[1.8] text-[#1b1b18]/70 dark:text-[#EDEDEC]/70">
                                            {project.description}
                                        </p>

                                        {/* Highlights */}
                                        <div className="mb-8">
                                            <h3 className="font-600 mb-4 text-sm tracking-wide text-[#1b1b18] uppercase dark:text-[#EDEDEC]">
                                                Co wyróżnia ten projekt?
                                            </h3>
                                            <ul className="space-y-3">
                                                {project.highlights.map(
                                                    (highlight: string) => (
                                                        <li
                                                            key={highlight}
                                                            className="flex items-start gap-3 text-sm text-[#1b1b18]/70 dark:text-[#EDEDEC]/70"
                                                        >
                                                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#F53003] dark:bg-[#FF750F]" />
                                                            <span>
                                                                {highlight}
                                                            </span>
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        </div>

                                        {/* Tech Stack */}
                                        <div className="mb-8">
                                            <h3 className="font-600 mb-4 text-sm tracking-wide text-[#1b1b18] uppercase dark:text-[#EDEDEC]">
                                                Tech Stack
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {project.tech.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="font-500 rounded-md bg-[#f5f5f2] px-3 py-1.5 text-xs text-[#1b1b18] dark:bg-[#262625] dark:text-[#EDEDEC]"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* CTA */}
                                        <div className="flex flex-col gap-3 sm:flex-row">
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-500 inline-flex items-center justify-center gap-2 rounded-sm bg-[#1b1b18] px-6 py-2.5 text-sm text-[#EDEDEC] hover:bg-[#000000] dark:bg-[#EDEDEC] dark:text-[#1b1b18] dark:hover:bg-[#ffffff]"
                                            >
                                                <Github className="h-4 w-4" />
                                                Zobacz kod
                                            </a>
                                            <button className="font-500 inline-flex items-center justify-center gap-2 rounded-sm border border-[#19140035] px-6 py-2.5 text-sm text-[#1b1b18] hover:border-[#1915014a] hover:bg-[#f5f5f2] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b] dark:hover:bg-[#262625]">
                                                <ExternalLink className="h-4 w-4" />
                                                Więcej informacji
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Contact CTA */}
                    <section className="border-t border-[#19140035] px-6 py-16 lg:px-8 lg:py-24 dark:border-[#3E3E3A]">
                        <div className="mx-auto max-w-4xl text-center">
                            <h2 className="font-600 mb-4 text-3xl text-[#1b1b18] dark:text-[#EDEDEC]">
                                Interesują Cię moje umiejętności?
                            </h2>
                            <p className="mb-8 text-lg text-[#1b1b18]/70 dark:text-[#EDEDEC]/70">
                                Zapraszam do dyskusji o Twoim projekcie.
                            </p>
                            <Link
                                href="/about"
                                className="font-500 inline-flex items-center justify-center gap-2 rounded-sm bg-[#1b1b18] px-8 py-3 text-base text-[#EDEDEC] hover:bg-[#000000] dark:bg-[#EDEDEC] dark:text-[#1b1b18] dark:hover:bg-[#ffffff]"
                            >
                                Skontaktuj się
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="border-t border-[#19140035] bg-[#FDFDFC] px-6 py-8 text-center text-sm text-[#1b1b18]/50 lg:px-8 dark:border-[#3E3E3A] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]/50">
                    <p>© 2024 Wojciech Szyjka. Wszystkie prawa zastrzeżone.</p>
                </footer>
            </div>
        </>
    );
}
