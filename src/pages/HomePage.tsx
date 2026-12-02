import React from 'react';
import { DotCanvas } from '../components/home/DotCanvas';
import { Hero } from '../components/home/Hero';
import { Experience } from '../components/home/Experience';
import { GithubActivity } from '../components/home/GithubActivity';
import { Skills } from '../components/home/Skills';
import { VarliqShowcase } from '../components/home/VarliqShowcase';
import { ProjectCard } from '../components/projects/ProjectCard';
import { projects } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';

interface HomePageProps {
    onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
    const { t } = useLanguage();

    const featuredProjects = projects.slice(0, 4);

    return (
        <div>
            {/* 1. Interactive dot matrix canvas */}
            <DotCanvas />

            {/* 2. Hero: Avatar, roles, ticker, bio, email, socials */}
            <Hero />

            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />

            {/* 3. Experience & Education */}
            <Experience />

            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />

            {/* 4. GitHub Contributions Activity */}
            <GithubActivity />

            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />

            {/* 5. Featured Projects (2x2 Grid) */}
            <section aria-labelledby="projects">
                <div className="screen-line-bottom relative flex w-full items-center justify-between gap-4 px-4 py-1">
                    <h2
                        id="projects"
                        className="scroll-mt-20 text-xl font-normal tracking-tight sm:text-2xl"
                    >
                        {t('projects_title')}
                    </h2>
                </div>
                <div className="relative">
                    <div
                        aria-hidden="true"
                        className="bg-border pointer-events-none absolute top-0 bottom-0 left-1/2 z-0 hidden w-px sm:block"
                    />
                    <div className="relative grid grid-cols-1 sm:grid-cols-2">
                        {featuredProjects[0] && (
                            <div className="relative flex flex-col p-4">
                                <ProjectCard project={featuredProjects[0]} />
                            </div>
                        )}
                        <div
                            aria-hidden="true"
                            className="screen-line-top screen-line-bottom block h-3 sm:hidden"
                        />
                        {featuredProjects[1] && (
                            <div className="relative flex flex-col p-4">
                                <ProjectCard project={featuredProjects[1]} />
                            </div>
                        )}
                        <div
                            aria-hidden="true"
                            className="screen-line-top screen-line-bottom col-span-2 hidden h-3 sm:block"
                        />
                        <div
                            aria-hidden="true"
                            className="screen-line-top screen-line-bottom block h-3 sm:hidden"
                        />
                        {featuredProjects[2] && (
                            <div className="relative flex flex-col p-4">
                                <ProjectCard project={featuredProjects[2]} />
                            </div>
                        )}
                        <div
                            aria-hidden="true"
                            className="screen-line-top screen-line-bottom block h-3 sm:hidden"
                        />
                        {featuredProjects[3] && (
                            <div className="relative flex flex-col p-4">
                                <ProjectCard project={featuredProjects[3]} />
                            </div>
                        )}
                    </div>
                </div>

                {/* See All Projects Button */}
                <div className="screen-line-top screen-line-bottom relative flex w-full items-center justify-center gap-2 px-4 py-2.5 mt-1 bg-neutral-100/40 dark:bg-transparent transition-colors">
                    <button
                        type="button"
                        onClick={() => onNavigate('/projects')}
                        data-slot="button"
                        className="group inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px] bg-white text-neutral-800 border border-neutral-200/90 hover:bg-neutral-50 hover:border-neutral-300 shadow-xs hover:shadow-sm dark:bg-neutral-100 dark:text-neutral-900 dark:border-transparent dark:hover:bg-white h-8.5 rounded-md gap-2 px-4 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <span>{t('projects_see_all')}</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-move-right size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                        >
                            <path d="M18 8L22 12L18 16" />
                            <path d="M2 12H22" />
                        </svg>
                    </button>
                </div>
            </section>

            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />

            {/* 6. Skills & Technologies */}
            <Skills />

            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />

            {/* 7. Öne Çıkan · VARLIQ Showcase (Single-row card) */}
            <VarliqShowcase />

            {/* 8. Contact Call To Action */}
            <div
                id="contact"
                className="screen-line-top relative flex w-full flex-col items-center px-5 py-6 sm:px-10"
            >
                <p className="mb-4 text-center text-sm opacity-70 md:text-base">
                    {t('contact_cta_desc')}
                </p>
                <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="contact-cta-btn focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                >
                    <span className="contact-cta-inner">
                        <span className="contact-cta-avatar">
                            <img
                                alt="Sertaç Kahraman"
                                loading="lazy"
                                width="20"
                                height="20"
                                decoding="async"
                                className="size-full object-cover"
                                src="/images/profile/sertac_photo.webp"
                            />
                        </span>
                        <span
                            aria-hidden="true"
                            className="contact-cta-plus-box"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="contact-cta-icon"
                            >
                                <path d="M5 12h14" />
                                <path d="M12 5v14" />
                            </svg>
                        </span>
                        <span className="contact-cta-text">
                            {t('btn_contact')}
                        </span>
                    </span>
                </button>
            </div>
        </div>
    );
};
