import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FollowerCursor } from '../ui/FollowerCursor';
import { useLanguage } from '../../context/LanguageContext';
import { Search } from 'lucide-react';

const CommandPalette = lazy(() =>
    import('../ui/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);

interface LayoutProps {
    currentPath: string;
    onNavigate: (path: string) => void;
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentPath, onNavigate, children }) => {
    const { t } = useLanguage();
    const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setCommandPaletteOpen((prev) => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col relative selection:bg-neutral-200 dark:selection:bg-neutral-800">
            {/* Desktop Follower Cursor */}
            <FollowerCursor />

            {/* Global Command Palette (lazy-loaded on first open) */}
            {commandPaletteOpen && (
                <Suspense fallback={null}>
                    <CommandPalette
                        isOpen={commandPaletteOpen}
                        onClose={() => setCommandPaletteOpen(false)}
                        onNavigate={onNavigate}
                    />
                </Suspense>
            )}

            {/* Navbar */}
            <Navbar
                currentPath={currentPath}
                onNavigate={onNavigate}
                onOpenCommandPalette={() => setCommandPaletteOpen(true)}
            />

            {/* Main Central Container with Architectural Side Guidelines */}
            <div className="mx-auto w-full px-4 md:max-w-[715px] md:px-0 flex-1 flex flex-col">
                <div className="relative flex-1 flex flex-col">
                    {/* Left and Right Subtle Guidelines for Desktop */}
                    <div
                        aria-hidden="true"
                        className="border-border pointer-events-none absolute top-0 bottom-0 z-0 hidden border-r md:-left-6 md:block md:w-6 opacity-60"
                    />
                    <div
                        aria-hidden="true"
                        className="border-border pointer-events-none absolute top-0 bottom-0 z-0 hidden border-l md:-right-6 md:block md:w-6 opacity-60"
                    />

                    {/* Content View */}
                    <main id="main" className="relative z-10 flex-1 flex flex-col">
                        {children}
                    </main>

                    {/* Footer */}
                    <Footer />
                </div>
            </div>

            {/* Mobile Floating Quick Search Button */}
            <div className="fixed inset-x-0 bottom-6 z-40 mx-auto w-fit md:hidden">
                <button
                    type="button"
                    onClick={() => setCommandPaletteOpen(true)}
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background/95 px-5 py-2 text-sm font-medium shadow-lg backdrop-blur-md transition-all active:scale-95 hover:border-foreground/30 cursor-pointer"
                >
                    <Search className="size-4 text-muted-foreground transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                    <span>{t('nav_search')}</span>
                    <kbd className="rounded border border-border/60 bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground group-hover:text-foreground transition-colors duration-200">
                        ⌘K
                    </kbd>
                </button>
            </div>
        </div>
    );
};
