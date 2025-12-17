import { Head } from '@inertiajs/react';

interface Link {
    id: string;
    title: string;
    url: string;
    icon?: string;
    color?: string;
}

interface Props {
    links: Link[];
}

export default function Links({ links }: Props) {
    return (
        <>
            <Head title="Links" />
            <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-neutral-950 p-4">
                {/* Animated Background */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="animate-blob absolute -top-40 -right-40 h-80 w-80 rounded-full bg-yellow-600/10 blur-3xl" />
                    <div className="animate-blob animation-delay-2000 absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-yellow-700/10 blur-3xl" />
                    <div className="animate-blob animation-delay-4000 absolute top-1/2 left-1/2 h-80 w-80 rounded-full bg-yellow-500/10 blur-3xl" />
                </div>

                {/* Content */}
                <div className="relative z-10 w-full max-w-md">
                    {/* Profile Section */}
                    <div className="mb-12 text-center">
                        <div className="mx-auto mb-6 flex h-28 w-28 animate-pulse items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-600 via-yellow-700 to-yellow-800 text-5xl shadow-2xl">
                            👨‍💻
                        </div>
                        <h1 className="mb-2 bg-gradient-to-r from-yellow-50 via-yellow-100 to-yellow-200 bg-clip-text text-4xl font-bold text-transparent">
                            Wojciech Szyjka
                        </h1>
                        <p className="text-lg text-neutral-400">
                            Developer & Creator
                        </p>
                    </div>

                    {/* Links Section */}
                    <div className="space-y-3">
                        {links.map((link, index) => (
                            <a
                                key={link.id}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`group flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r ${link.color || 'from-yellow-600 to-yellow-700'} border border-yellow-500/20 p-4 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-yellow-500/40 hover:shadow-lg hover:shadow-yellow-600/20 active:scale-95`}
                                style={{
                                    animationDelay: `${index * 100}ms`,
                                    animation:
                                        'fadeInUp 0.6s ease-out forwards',
                                    opacity: 0,
                                }}
                            >
                                <span className="text-2xl transition-transform duration-300 group-hover:scale-125">
                                    {link.icon}
                                </span>
                                <span className="relative">
                                    {link.title}
                                    <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-white/30 transition-all duration-300 group-hover:w-full" />
                                </span>
                            </a>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="mt-12 text-center text-sm text-neutral-500">
                        <p>© 2024 Wojciech Szyjka. All rights reserved.</p>
                    </div>
                </div>
            </div>

            {/* Animations */}
            <style>{`
                @keyframes blob {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-blob {
                    animation: blob 7s infinite;
                }

                .animation-delay-2000 {
                    animation-delay: 2s;
                }

                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </>
    );
}
