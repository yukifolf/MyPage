import { dashboard, login } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
} from '@/components/ui/navigation-menu';
import {
    ArrowRight,
    Code2,
    Github,
    Mail,
    Phone,
    Server,
    Shield,
    Zap,
} from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    const services = [
        {
            icon: Code2,
            title: 'Backend Development',
            description:
                'Projektuję i rozwijam aplikacje serwerowe przy użyciu Node.js i PHP. Tworzę RESTful API, które są szybkie i skalowalne.',
        },
        {
            icon: Server,
            title: 'Systemy i Sieci',
            description:
                'Konfiguruję serwery Linux, zarządzam sieciami (VPN, VLAN) i dbam o bezpieczeństwo infrastruktury.',
        },
        {
            icon: Zap,
            title: 'Embedded & IoT',
            description:
                'Integruję oprogramowanie z urządzeniami wbudowanymi, zapewniając płynną komunikację sprzętu z systemami zarządzania.',
        },
    ];

    const techStack = [
        {
            category: 'Backend',
            items: ['Node.js', 'PHP (Phalcon)', 'Python', 'Express.js'],
        },
        {
            category: 'Bazy Danych',
            items: ['PostgreSQL', 'MySQL', 'MongoDB'],
        },
        {
            category: 'DevOps & Admin',
            items: ['Docker', 'Linux', 'Nginx', 'Git'],
        },
        {
            category: 'Sieci',
            items: ['OpenVPN', 'Wireguard', 'TCP/IP', 'VLAN'],
        },
    ];

    return (
        <>
            <Head title="Wojciech Szyjka - Backend Developer">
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
                                            className="font-500 text-sm text-[#1b1b18] dark:text-[#EDEDEC]"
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
                                            className="text-sm text-[#1b1b18] hover:text-[#1b1b18]/70 dark:text-[#EDEDEC] dark:hover:text-[#EDEDEC]/70"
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
                                    href={dashboard()}
                                    className="inline-block rounded-sm border border-[#19140035] px-4 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={login()}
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
                    {/* Hero Section */}
                    <section className="relative overflow-hidden border-b border-[#19140035] px-6 py-20 lg:px-8 lg:py-32 dark:border-[#3E3E3A]">
                        <div className="absolute inset-0 overflow-hidden">
                            <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-[#F53003]/5 blur-3xl dark:bg-[#F53003]/10" />
                            <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-[#1b1b18]/5 blur-3xl dark:bg-[#EDEDEC]/5" />
                        </div>
                        <div className="relative mx-auto max-w-4xl">
                            <div className="font-500 mb-8 inline-block rounded-full border border-[#19140035] bg-[#f5f5f2] px-4 py-1.5 text-sm text-[#1b1b18] dark:border-[#3E3E3A] dark:bg-[#1a1a19] dark:text-[#EDEDEC]">
                                Zapraszam do współpracy
                            </div>
                            <h1 className="font-600 mb-6 text-5xl leading-tight text-[#1b1b18] lg:text-6xl dark:text-[#EDEDEC]">
                                Wojciech Szyjka
                                <br />
                                <span className="bg-gradient-to-r from-[#F53003] to-[#1b1b18] bg-clip-text text-transparent dark:from-[#FF750F] dark:to-[#EDEDEC]">
                                    Backend Developer & System Engineer
                                </span>
                            </h1>
                            <p className="mb-10 text-lg leading-relaxed text-[#1b1b18]/70 lg:text-xl dark:text-[#EDEDEC]/70">
                                Tworzę wydajny backend i stabilną
                                infrastrukturę. Łączę świat aplikacji webowych z
                                systemami embedded i sieciami komputerowymi.
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row">
                                <Link href="/projects">
                                    <Button className="font-500 inline-flex items-center gap-2 rounded-sm bg-[#1b1b18] px-8 py-3 text-base text-[#EDEDEC] hover:bg-[#000000] dark:bg-[#EDEDEC] dark:text-[#1b1b18] dark:hover:bg-[#ffffff]">
                                        Zobacz moje projekty
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                                <Link
                                    href="#contact"
                                    className="font-500 inline-flex items-center justify-center gap-2 rounded-sm border border-[#19140035] px-8 py-3 text-base text-[#1b1b18] hover:border-[#1915014a] hover:bg-[#f5f5f2] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b] dark:hover:bg-[#1a1a19]"
                                >
                                    Skontaktuj się
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* Value Proposition Section */}
                    <section className="border-b border-[#19140035] px-6 py-16 lg:px-8 lg:py-24 dark:border-[#3E3E3A]">
                        <div className="mx-auto max-w-4xl">
                            <div className="mb-16 text-center">
                                <h2 className="font-600 mb-4 text-4xl text-[#1b1b18] dark:text-[#EDEDEC]">
                                    Buduję. Integruję. Optymalizuję.
                                </h2>
                                <p className="text-lg text-[#1b1b18]/70 dark:text-[#EDEDEC]/70">
                                    W czym mogę Ci pomóc?
                                </p>
                            </div>
                            <div className="grid gap-8 md:grid-cols-3">
                                {services.map((service) => {
                                    const Icon = service.icon;
                                    return (
                                        <div
                                            key={service.title}
                                            className="rounded-lg bg-[#f5f5f2] p-8 dark:bg-[#1a1a19]"
                                        >
                                            <div className="mb-4 inline-flex rounded-lg bg-[#F53003]/10 p-3 dark:bg-[#FF750F]/10">
                                                <Icon className="h-6 w-6 text-[#F53003] dark:text-[#FF750F]" />
                                            </div>
                                            <h3 className="font-600 mb-3 text-lg text-[#1b1b18] dark:text-[#EDEDEC]">
                                                {service.title}
                                            </h3>
                                            <p className="text-sm leading-[1.6] text-[#1b1b18]/70 dark:text-[#EDEDEC]/70">
                                                {service.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Bio Section */}
                    <section className="border-b border-[#19140035] px-6 py-16 lg:px-8 lg:py-24 dark:border-[#3E3E3A]">
                        <div className="mx-auto max-w-4xl">
                            <h2 className="font-600 mb-10 text-3xl text-[#1b1b18] dark:text-[#EDEDEC]">
                                Dlaczego warto ze mną pracować?
                            </h2>
                            <div className="grid gap-8 md:grid-cols-2">
                                <div>
                                    <p className="mb-4 text-base leading-[1.8] text-[#1b1b18]/80 dark:text-[#EDEDEC]/80">
                                        Jako student informatyki z ponad
                                        2-letnim komercyjnym doświadczeniem,
                                        łączę świeże spojrzenie na technologię z
                                        praktyką inżynierską.
                                    </p>
                                </div>
                                <div>
                                    <p className="mb-4 text-base leading-[1.8] text-[#1b1b18]/80 dark:text-[#EDEDEC]/80">
                                        Realizowałem zadania dla klientów klasy
                                        enterprise (m.in. Prologis,
                                        Globalworth), dbając o ciągłość
                                        działania krytycznych systemów dostępu i
                                        zarządzania budynkami.
                                    </p>
                                </div>
                            </div>
                            <div className="mt-8 rounded-lg bg-[#F53003]/5 p-6 dark:bg-[#FF750F]/5">
                                <div className="flex items-start gap-3">
                                    <Shield className="mt-1 h-6 w-6 flex-shrink-0 text-[#F53003] dark:text-[#FF750F]" />
                                    <div>
                                        <h3 className="font-600 mb-2 text-lg text-[#1b1b18] dark:text-[#EDEDEC]">
                                            Bezpieczeństwo by Design
                                        </h3>
                                        <p className="text-sm leading-[1.6] text-[#1b1b18]/70 dark:text-[#EDEDEC]/70">
                                            Posiadam certyfikaty z zakresu
                                            cyberbezpieczeństwa (Cisco,
                                            Sekurak), co gwarantuje, że tworzone
                                            przeze mnie rozwiązania są
                                            bezpieczne by design.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Tech Stack Section */}
                    <section className="border-b border-[#19140035] px-6 py-16 lg:px-8 lg:py-24 dark:border-[#3E3E3A]">
                        <div className="mx-auto max-w-4xl">
                            <h2 className="font-600 mb-12 text-3xl text-[#1b1b18] dark:text-[#EDEDEC]">
                                Technologie, z którymi pracuję
                            </h2>
                            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                                {techStack.map((stack) => (
                                    <div key={stack.category}>
                                        <h3 className="font-600 mb-4 text-sm tracking-wide text-[#1b1b18] uppercase dark:text-[#EDEDEC]">
                                            {stack.category}
                                        </h3>
                                        <div className="space-y-2">
                                            {stack.items.map((item) => (
                                                <div
                                                    key={item}
                                                    className="rounded-md bg-[#f5f5f2] px-3 py-2 text-sm text-[#1b1b18] dark:bg-[#1a1a19] dark:text-[#EDEDEC]"
                                                >
                                                    {item}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section
                        id="contact"
                        className="border-b border-[#19140035] px-6 py-16 lg:px-8 lg:py-24 dark:border-[#3E3E3A]"
                    >
                        <div className="mx-auto max-w-4xl text-center">
                            <h2 className="font-600 mb-4 text-3xl text-[#1b1b18] dark:text-[#EDEDEC]">
                                Szukasz programisty, który rozumie
                                infrastrukturę?
                            </h2>
                            <p className="mb-10 text-lg text-[#1b1b18]/70 dark:text-[#EDEDEC]/70">
                                Porozmawiajmy o Twoim projekcie.
                            </p>
                            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-center">
                                <a
                                    href="mailto:kontakt@wojciechszyjka.pl"
                                    className="inline-flex items-center gap-3 rounded-lg bg-[#f5f5f2] px-6 py-4 text-[#1b1b18] hover:bg-[#e8e8e5] dark:bg-[#1a1a19] dark:text-[#EDEDEC] dark:hover:bg-[#262625]"
                                >
                                    <Mail className="h-5 w-5" />
                                    <span className="font-500 text-sm">
                                        kontakt@wojciechszyjka.pl
                                    </span>
                                </a>
                                <a
                                    href="tel:+48606428207"
                                    className="inline-flex items-center gap-3 rounded-lg bg-[#f5f5f2] px-6 py-4 text-[#1b1b18] hover:bg-[#e8e8e5] dark:bg-[#1a1a19] dark:text-[#EDEDEC] dark:hover:bg-[#262625]"
                                >
                                    <Phone className="h-5 w-5" />
                                    <span className="font-500 text-sm">
                                        +48 606 428 207
                                    </span>
                                </a>
                                <a
                                    href="https://github.com/yukifolf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 rounded-lg bg-[#f5f5f2] px-6 py-4 text-[#1b1b18] hover:bg-[#e8e8e5] dark:bg-[#1a1a19] dark:text-[#EDEDEC] dark:hover:bg-[#262625]"
                                >
                                    <Github className="h-5 w-5" />
                                    <span className="font-500 text-sm">
                                        GitHub
                                    </span>
                                </a>
                            </div>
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
