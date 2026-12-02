import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';

interface NavbarProps {
    currentPath: string;
    onNavigate: (path: string) => void;
    onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate, onOpenCommandPalette }) => {
    const { t, language, toggleLanguage } = useLanguage();
    const { soundEnabled, toggleSound } = useSound();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const cvUrl = language === 'tr' ? '/docs/sertac-kahraman-cv-tr.pdf' : '/docs/sertac-kahraman-cv-en.pdf';

    return (
        <div className="bg-background sticky top-0 isolate z-50 w-full pt-1">
            <div className="mx-auto w-full px-4 md:max-w-[715px] md:px-0">
                <div className="screen-line-top screen-line-bottom relative mt-1 flex w-full items-center justify-between gap-2 px-4 py-1.5">
                    {/* Brand Logo with exact Pixelify Sans font */}
                    <a
                        className="focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-[3px] cursor-pointer"
                        href="/"
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/');
                        }}
                    >
                        <span className="font-pixel text-2xl leading-none tracking-wide uppercase">SERTAÇ</span>
                        <span className="sr-only">- home</span>
                    </a>

                    <div className="flex items-center gap-2 md:gap-4">
                        <nav aria-label="Main" className="hidden items-center gap-4 md:flex">
                            <a
                                className={`nav-link-center focus-visible:ring-ring/50 rounded-sm text-sm font-light outline-none focus-visible:ring-[3px] cursor-pointer ${
                                    currentPath.startsWith('/projects') ? 'is-active' : ''
                                }`}
                                href="/projects"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/projects');
                                }}
                            >
                                {t('nav_projects')}
                            </a>
                            <a
                                className={`nav-link-center focus-visible:ring-ring/50 rounded-sm text-sm font-light outline-none focus-visible:ring-[3px] cursor-pointer ${
                                    currentPath === '/contact' ? 'is-active' : ''
                                }`}
                                href="/contact"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/contact');
                                }}
                            >
                                {t('nav_contact')}
                            </a>
                            <a
                                className="nav-link-center focus-visible:ring-ring/50 rounded-sm text-sm font-light outline-none focus-visible:ring-[3px] cursor-pointer"
                                href={cvUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                CV
                            </a>
                            <button
                                type="button"
                                aria-label="Open command menu"
                                onClick={onOpenCommandPalette}
                                className="group text-muted-foreground hover:text-foreground hover:border-foreground/30 focus-visible:ring-ring/50 border-border bg-background inline-flex h-7 items-center gap-2 rounded-full border px-2.5 text-xs transition-all duration-200 outline-none focus-visible:ring-[3px] cursor-pointer hover:shadow-xs active:scale-95"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search size-3.5 transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <path d="m21 21-4.3-4.3"></path>
                                </svg>
                                <span>{t('nav_search')}</span>
                                <kbd className="bg-muted text-muted-foreground group-hover:text-foreground rounded px-1 py-px font-mono text-[10px] leading-4 border border-border/60 transition-colors duration-200">⌘K</kbd>
                            </button>
                        </nav>

                        <span className="bg-border hidden h-4 w-px md:block" aria-hidden="true"></span>

                        {/* Exact Utility Controls */}
                        <div className="flex h-8 items-center gap-0.5 rounded-full bg-black/5 p-0.5 dark:bg-neutral-800">
                            {/* Language Switcher */}
                            <button
                                type="button"
                                id="lang-toggle-btn"
                                aria-label="Dil Değiştir / Switch Language"
                                onClick={toggleLanguage}
                                className="focus-visible:ring-ring/50 text-foreground/80 hover:text-foreground flex h-7 items-center justify-center rounded-full px-2 text-[11px] font-semibold tracking-wider outline-none transition-all hover:bg-black/5 dark:hover:bg-white/10 focus-visible:ring-[3px] select-none cursor-pointer"
                            >
                                <span className="lang-text inline-flex items-center gap-1.5">
                                    <span className={language === 'tr' ? 'text-foreground font-bold' : 'text-neutral-400 font-normal'}>TR</span>
                                    <span className={language === 'en' ? 'text-foreground font-bold' : 'text-neutral-400 font-normal'}>EN</span>
                                </span>
                            </button>

                            {/* Sound Toggle */}
                            <button
                                type="button"
                                role="switch"
                                aria-checked={soundEnabled}
                                onClick={toggleSound}
                                aria-label="Mute interface sound"
                                className="focus-visible:ring-ring/50 text-foreground/75 flex size-7 cursor-pointer items-center justify-center rounded-full outline-none transition-colors hover:bg-black/5 focus-visible:ring-[3px] dark:hover:bg-white/10"
                            >
                                {soundEnabled ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-volume2 size-[14px]" aria-hidden="true">
                                        <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path>
                                        <path d="M16 9a5 5 0 0 1 0 6"></path>
                                        <path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path>
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-volume-x size-[14px] text-muted-foreground" aria-hidden="true">
                                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                                        <line x1="22" y1="9" x2="16" y2="15"></line>
                                        <line x1="16" y1="9" x2="22" y2="15"></line>
                                    </svg>
                                )}
                            </button>
                        </div>

                        {/* Mobile Menu Trigger */}
                        <div className="border-border border-l pl-1 md:hidden">
                            <button
                                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 size-8 rounded-full cursor-pointer"
                                aria-label="Open menu"
                                type="button"
                                onClick={() => setMobileMenuOpen((prev) => !prev)}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu size-[18px]" aria-hidden="true">
                                    <line x1="4" x2="20" y1="12" y2="12"></line>
                                    <line x1="4" x2="20" y1="6" y2="6"></line>
                                    <line x1="4" x2="20" y1="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-b border-border bg-background px-4 py-3 space-y-2">
                        <button
                            type="button"
                            onClick={() => {
                                onNavigate('/');
                                setMobileMenuOpen(false);
                            }}
                            className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        >
                            {t('nav_home')}
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                onNavigate('/projects');
                                setMobileMenuOpen(false);
                            }}
                            className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        >
                            {t('nav_projects')}
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                onNavigate('/contact');
                                setMobileMenuOpen(false);
                            }}
                            className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        >
                            {t('nav_contact')}
                        </button>
                        <a
                            href={cvUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block w-full text-left py-2 px-3 rounded-lg text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        >
                            CV
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};
