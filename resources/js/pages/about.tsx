import { dashboard, login } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
} from '@/components/ui/navigation-menu';

export default function About() {
    const { auth } = usePage<SharedData>().props;

    const skills = {
        backend: ['Node.js', 'PHP (Phalcon)', 'Express.js', 'Nest.js'],
        databases: ['PostgreSQL', 'MySQL', 'MongoDB'],
        devops: ['Docker', 'Linux (Advanced)', 'Git', 'Nginx'],
        networking: ['OpenVPN', 'Wireguard', 'TCP/IP', 'VLAN'],
        frontend: ['JavaScript', 'React'],
    };

    const highlights = [
        {
            icon: '💻',
            title: 'Perspektywa Full-Picture',
            description:
                'Patrzę na projekty szeroko – od kodu przez infrastrukturę po bezpieczeństwo sieciowe. Potrafię samodzielnie skonfigurować serwer, zabezpieczyć sieć i zoptymalizować bazę danych.',
        },
        {
            icon: '🛠️',
            title: 'DevOps w Praktyce',
            description:
                'Swobodnie poruszam się w Docker, konteneryzuję aplikacje i dbam o automatyzację wdrożeń. Zaawansowana znajomość systemów Linux rozwiązuje problemy, które dla typowego programisty to bariera.',
        },
        {
            icon: '🔒',
            title: 'Bezpieczeństwo przede wszystkim',
            description:
                'Certyfikaty z Cyber Security (Cisco) i Defensywnego Programowania (Sekurak). Piszę kod odporny na ataki i zabezpieczam infrastrukturę sieciową.',
        },
    ];

    const hobbies = [
        'Wielokrotny medalista Mistrzostw Polski Juniorów w pływaniu',
        'Patent Jachtowego Sternika Morskiego i Sternika Motorowodnego',
        'Żeglarstwo, windsurfing i snowboard',
        'Analiza rynków finansowych i technologia kryptowalut',
    ];

    return (
        <>
            <Head title="O mnie">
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
                                            className="font-500 text-sm text-[#1b1b18] dark:text-[#EDEDEC]"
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
                                <Link
                                    href={login()}
                                    className="inline-block rounded-sm border border-[#19140035] px-4 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                                >
                                    Log in
                                </Link>
                            )}
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1">
                    {/* Hero Section */}
                    <section className="border-b border-[#19140035] bg-gradient-to-b from-[#FDFDFC] to-[#FDFDFC]/50 px-6 py-12 lg:px-8 lg:py-20 dark:border-[#3E3E3A] dark:from-[#0a0a0a] dark:to-[#0a0a0a]/50">
                        <div className="mx-auto max-w-4xl">
                            <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                                <div className="flex-1">
                                    <h1 className="font-600 mb-6 text-5xl leading-tight text-[#1b1b18] dark:text-[#EDEDEC]">
                                        Backend Developer z zacięciem
                                        inżynierskim
                                    </h1>
                                    <p className="text-lg leading-relaxed text-[#1b1b18]/70 dark:text-[#EDEDEC]/70">
                                        Łączę świat kodu z infrastrukturą
                                        sieciową. Programista, Inżynier
                                        Systemowy, Sportowiec. Buduję wydajne
                                        aplikacje na solidnych fundamentach.
                                    </p>
                                </div>
                                <div className="flex-shrink-0">
                                    <div className="flex h-32 w-32 items-center justify-center rounded-lg bg-gradient-to-br from-[#1b1b18]/10 to-[#1b1b18]/5 dark:from-[#EDEDEC]/10 dark:to-[#EDEDEC]/5">
                                        <div className="text-4xl">👨‍💻</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Bio Section */}
                    <section className="border-b border-[#19140035] px-6 py-12 lg:px-8 lg:py-16 dark:border-[#3E3E3A]">
                        <div className="mx-auto max-w-4xl">
                            <h2 className="font-600 mb-6 text-2xl text-[#1b1b18] dark:text-[#EDEDEC]">
                                Kim jestem?
                            </h2>
                            <div className="prose prose-invert max-w-none space-y-4 text-[#1b1b18]/80 dark:text-[#EDEDEC]/80">
                                <p className="text-base leading-[1.8]">
                                    Jestem Backend Developerem i Inżynierem
                                    Systemowym z ponad 2-letnim doświadczeniem
                                    komercyjnym. Na co dzień specjalizuję się w
                                    tworzeniu i utrzymywaniu aplikacji webowych
                                    przy użyciu PHP (Phalcon) oraz Node.js.
                                </p>
                                <p className="text-base leading-[1.8]">
                                    Moje doświadczenie to nie tylko kod – to
                                    także praca z systemami wbudowanymi oraz
                                    zarządzanie infrastrukturą dla klientów
                                    klasy enterprise, takich jak Prologis czy
                                    Globalworth. Dzięki solidnym fundamentom w
                                    administracji systemami Linux i sieciami
                                    komputerowymi, tworzę rozwiązania, które są
                                    nie tylko funkcjonalne, ale przede wszystkim
                                    bezpieczne i skalowalne.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Highlights Section */}
                    <section className="border-b border-[#19140035] px-6 py-12 lg:px-8 lg:py-16 dark:border-[#3E3E3A]">
                        <div className="mx-auto max-w-4xl">
                            <h2 className="font-600 mb-10 text-2xl text-[#1b1b18] dark:text-[#EDEDEC]">
                                Co mnie wyróżnia?
                            </h2>
                            <div className="grid gap-8 md:grid-cols-3">
                                {highlights.map((highlight) => (
                                    <div
                                        key={highlight.title}
                                        className="rounded-lg bg-[#f5f5f2] p-6 dark:bg-[#1a1a19]"
                                    >
                                        <div className="mb-3 text-3xl">
                                            {highlight.icon}
                                        </div>
                                        <h3 className="font-500 mb-3 text-lg text-[#1b1b18] dark:text-[#EDEDEC]">
                                            {highlight.title}
                                        </h3>
                                        <p className="text-sm leading-[1.6] text-[#1b1b18]/70 dark:text-[#EDEDEC]/70">
                                            {highlight.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Tech Stack Section */}
                    <section className="border-b border-[#19140035] px-6 py-12 lg:px-8 lg:py-16 dark:border-[#3E3E3A]">
                        <div className="mx-auto max-w-4xl">
                            <h2 className="font-600 mb-10 text-2xl text-[#1b1b18] dark:text-[#EDEDEC]">
                                Tech Stack
                            </h2>
                            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                                {Object.entries(skills).map(
                                    ([category, items]) => (
                                        <div key={category}>
                                            <h3 className="font-600 mb-4 text-sm tracking-wide text-[#1b1b18] uppercase dark:text-[#EDEDEC]">
                                                {category === 'backend' &&
                                                    'Backend'}
                                                {category === 'databases' &&
                                                    'Bazy Danych'}
                                                {category === 'devops' &&
                                                    'DevOps & Infrastructure'}
                                                {category === 'networking' &&
                                                    'Sieci'}
                                                {category === 'frontend' &&
                                                    'Frontend (Basic)'}
                                            </h3>
                                            <div className="space-y-2">
                                                {items.map((item) => (
                                                    <div
                                                        key={item}
                                                        className="rounded-md bg-[#f5f5f2] px-3 py-2 text-sm text-[#1b1b18] dark:bg-[#1a1a19] dark:text-[#EDEDEC]"
                                                    >
                                                        {item}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                    </section>

                    {/* Hobbies Section */}
                    <section className="border-b border-[#19140035] px-6 py-12 lg:px-8 lg:py-16 dark:border-[#3E3E3A]">
                        <div className="mx-auto max-w-4xl">
                            <h2 className="font-600 mb-6 text-2xl text-[#1b1b18] dark:text-[#EDEDEC]">
                                Po godzinach
                            </h2>
                            <div className="mb-8 rounded-lg bg-[#f5f5f2] p-6 dark:bg-[#1a1a19]">
                                <p className="mb-4 text-base leading-[1.8] text-[#1b1b18]/80 dark:text-[#EDEDEC]/80">
                                    Wierzę, że sport kształtuje charakter. Moja
                                    przeszłość zawodnicza – wielokrotne starty i
                                    medale w Mistrzostwach Polski Juniorów w
                                    pływaniu – nauczyła mnie dyscypliny,
                                    zarządzania czasem i dążenia do celu.
                                </p>
                                <p className="text-base leading-[1.8] text-[#1b1b18]/80 dark:text-[#EDEDEC]/80">
                                    Jestem pasjonatem sportów wodnych – posiadam
                                    patenty Jachtowego Sternika Morskiego i
                                    Sternika Motorowodnego. Kiedy nie ma mnie
                                    przy komputerze, znajdziesz mnie na żaglach,
                                    windsurfingu lub snowboardzie. Interesuję
                                    się również rynkami finansowymi i
                                    technologią kryptowalut.
                                </p>
                            </div>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {hobbies.map((hobby) => (
                                    <div
                                        key={hobby}
                                        className="flex items-start gap-3 rounded-md bg-[#f5f5f2] p-4 dark:bg-[#1a1a19]"
                                    >
                                        <span className="mt-1 flex-shrink-0 text-lg">
                                            ⚡
                                        </span>
                                        <span className="text-sm text-[#1b1b18]/80 dark:text-[#EDEDEC]/80">
                                            {hobby}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="px-6 py-16 lg:px-8 dark:bg-[#0a0a0a]">
                        <div className="mx-auto max-w-4xl text-center">
                            <h2 className="font-600 mb-4 text-3xl text-[#1b1b18] dark:text-[#EDEDEC]">
                                Chcesz się dowiedzieć więcej?
                            </h2>
                            <p className="mb-8 text-lg text-[#1b1b18]/70 dark:text-[#EDEDEC]/70">
                                Zapraszam do kontaktu. Chętnie opowiem o swoich
                                projektach i doświadczeniu.
                            </p>
                            <Button className="font-500 rounded-sm bg-[#1b1b18] px-8 py-3 text-base text-[#EDEDEC] hover:bg-[#000000] dark:bg-[#EDEDEC] dark:text-[#1b1b18] dark:hover:bg-[#ffffff]">
                                Skontaktuj się ze mną
                            </Button>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="border-t border-[#19140035] bg-[#FDFDFC] px-6 py-8 text-center text-sm text-[#1b1b18]/50 lg:px-8 dark:border-[#3E3E3A] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]/50">
                    <p>© 2024 Yukifolf. Wszystkie prawa zastrzeżone.</p>
                </footer>
            </div>
        </>
    );
}
