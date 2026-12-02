import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const Hero: React.FC = () => {
    const { t, roles } = useLanguage();
    const [useRealPhoto, setUseRealPhoto] = useState(true);
    const [roleIndex, setRoleIndex] = useState(0);
    const [isExiting, setIsExiting] = useState(false);

    // Ticker animation for rotating roles with smooth slide & fade
    useEffect(() => {
        let timeoutId: number;
        const interval = setInterval(() => {
            setIsExiting(true);
            timeoutId = window.setTimeout(() => {
                setRoleIndex((prev) => (prev + 1) % roles.length);
                setIsExiting(false);
            }, 240);
        }, 3200);

        return () => {
            clearInterval(interval);
            clearTimeout(timeoutId);
        };
    }, [roles.length]);

    const toggleAvatar = () => {
        setUseRealPhoto((prev) => !prev);
    };

    return (
        <div>
            {/* Header section with photo, name, and role */}
            <header className="flex w-full items-start">
                <div className="p-3 sm:p-4">
                    <div className="flex w-fit flex-col items-center gap-2">
                        <button
                            type="button"
                            onClick={toggleAvatar}
                            className="border-border w-fit rounded-[8px] border p-[2.7px] dark:border-neutral-700 cursor-pointer"
                            title="Fotoğrafı Değiştir / Toggle Avatar"
                        >
                            <div className="border-border relative box-border size-14 overflow-hidden rounded-[7px] border bg-neutral-200 p-0.5 select-none sm:size-20 md:size-21 dark:bg-neutral-800">
                                <img
                                    alt="Sertaç Kahraman - Full Stack Developer"
                                    width="84"
                                    height="84"
                                    fetchPriority="high"
                                    decoding="async"
                                    className="box-border size-full scale-110 rounded-[5px] object-cover transition-opacity duration-300"
                                    style={{ color: 'transparent' }}
                                    src={useRealPhoto ? '/images/profile/sertac_photo.webp' : '/images/profile/sertacresim.webp'}
                                />
                            </div>
                        </button>
                    </div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-0 py-3 pr-2 sm:pt-4">
                    <h1 className="text-xl font-medium text-neutral-700 md:text-2xl dark:text-neutral-50">
                        Sertaç Kahraman
                    </h1>
                    <p className="flex min-h-6 w-full items-center text-sm font-medium text-neutral-500/80 md:text-base dark:text-neutral-400">
                        <span aria-live="off" className="block w-full min-w-0">
                            <span className="sr-only">{roles.join(' · ')}</span>
                            <span aria-hidden="true" className="relative block w-full overflow-hidden align-bottom h-6 md:h-7">
                                <span className="invisible block whitespace-nowrap pr-2">
                                    {roles.reduce((a, b) => (b.length > a.length ? b : a), '')}
                                </span>
                                <span
                                    key={roleIndex}
                                    className={`absolute inset-0 flex items-center whitespace-nowrap will-change-transform will-change-opacity ${
                                        isExiting ? 'role-slide-out' : 'role-slide-in'
                                    }`}
                                >
                                    {roles[roleIndex % roles.length]}
                                </span>
                            </span>
                        </span>
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                        <a
                            href="mailto:sertackahraman2@gmail.com"
                            className="focus-visible:ring-ring/50 bg-foreground text-background inline-flex items-center justify-center gap-[5px] overflow-hidden rounded-md border border-transparent px-2 py-1 text-xs leading-4 font-medium whitespace-nowrap outline-none transition-opacity hover:opacity-90 focus-visible:ring-[3px]"
                        >
                            <span className="pointer-events-none inline-flex items-center gap-[5px]">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail size-3.5 shrink-0" aria-hidden="true">
                                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                </svg>
                                <span>{t('btn_email')}</span>
                            </span>
                        </a>
                    </div>
                </div>
            </header>

            <div aria-hidden="true" className="bg-border h-px w-full shrink-0"></div>

            {/* About Section */}
            <section aria-labelledby="about">
                <div className="screen-line-bottom relative flex w-full items-center justify-between gap-4 px-4 py-1">
                    <h2 id="about" className="scroll-mt-20 text-xl font-normal tracking-tight sm:text-2xl">
                        {t('about_title')}
                    </h2>
                </div>
                <div className="px-5 py-5 sm:px-6 sm:py-6">
                    <ul className="list-disc space-y-2.5 pl-4 text-base leading-relaxed font-normal text-neutral-800 dark:text-neutral-300">
                        <li dangerouslySetInnerHTML={{ __html: t('about_p1') }} />
                        <li dangerouslySetInnerHTML={{ __html: t('about_p2') }} />
                        <li dangerouslySetInnerHTML={{ __html: t('about_p3') }} />
                    </ul>
                </div>
            </section>

            <div aria-hidden="true" className="bg-border h-px w-full shrink-0"></div>

            {/* Connect Section */}
            <section aria-labelledby="connect">
                <div className="screen-line-bottom relative flex w-full items-center justify-between gap-4 px-4 py-1">
                    <h2 id="connect" className="scroll-mt-20 text-xl font-normal tracking-tight sm:text-2xl">
                        {t('connect_title')}
                    </h2>
                </div>
                <ul className="grid grid-cols-3 gap-2 px-4 py-5 sm:px-5 md:grid-cols-6">
                    {/* GitHub */}
                    <li className="flex min-w-0">
                        <a
                            href="https://github.com/SertacKahraman"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-visible:ring-ring/50 bg-foreground text-background inline-flex items-center justify-center gap-[5px] overflow-hidden rounded-md border border-transparent px-2 py-1 text-xs leading-4 font-medium whitespace-nowrap outline-none transition-opacity hover:opacity-90 focus-visible:ring-[3px] w-full"
                        >
                            <svg viewBox="0 0 496 512" fill="currentColor" aria-hidden="true" className="size-3.5 shrink-0">
                                <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"></path>
                            </svg>
                            <span className="truncate">GitHub</span>
                        </a>
                    </li>

                    {/* LinkedIn */}
                    <li className="flex min-w-0">
                        <a
                            href="https://www.linkedin.com/in/serta%C3%A7-kahraman-7b6459294/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-visible:ring-ring/50 bg-foreground text-background inline-flex items-center justify-center gap-[5px] overflow-hidden rounded-md border border-transparent px-2 py-1 text-xs leading-4 font-medium whitespace-nowrap outline-none transition-opacity hover:opacity-90 focus-visible:ring-[3px] w-full"
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-3.5 shrink-0">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path>
                            </svg>
                            <span className="truncate">LinkedIn</span>
                        </a>
                    </li>

                    {/* Gmail */}
                    <li className="flex min-w-0">
                        <a
                            href="mailto:sertackahraman2@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-visible:ring-ring/50 bg-foreground text-background inline-flex items-center justify-center gap-[5px] overflow-hidden rounded-md border border-transparent px-2 py-1 text-xs leading-4 font-medium whitespace-nowrap outline-none transition-opacity hover:opacity-90 focus-visible:ring-[3px] w-full"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail size-3.5 shrink-0" aria-hidden="true">
                                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                            </svg>
                            <span className="truncate">Gmail</span>
                        </a>
                    </li>
                </ul>
            </section>
        </div>
    );
};
