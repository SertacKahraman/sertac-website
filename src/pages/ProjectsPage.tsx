import React, { useState, useMemo } from 'react';
import { projects } from '../data/projects';
import { ProjectCard } from '../components/projects/ProjectCard';
import { useLanguage } from '../context/LanguageContext';

interface ProjectsPageProps {
    onNavigate: (path: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
    const { t, language } = useLanguage();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProjects = useMemo(() => {
        if (!searchQuery.trim()) return projects;
        const q = searchQuery.toLowerCase();
        return projects.filter((project) => {
            return (
                project.title.toLowerCase().includes(q) ||
                project.tech.some((tc) => tc.toLowerCase().includes(q))
            );
        });
    }, [searchQuery]);

    return (
        <div>
            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />

            {/* Title Header */}
            <div className="screen-line-bottom relative w-full px-4 py-1">
                <p className="text-xl font-medium text-neutral-400 sm:text-2xl">
                    {t('projects_page_title')}
                </p>
            </div>
            <h1 className="screen-line-bottom relative px-4 py-1.5 text-xl font-semibold tracking-tight text-balance sm:text-2xl">
                {t('projects_page_subtitle')}
            </h1>

            {/* Back Button & Search Bar */}
            <div className="screen-line-bottom relative flex items-center justify-between gap-3 p-2">
                <button
                    type="button"
                    onClick={() => onNavigate('/')}
                    className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 inline-flex h-7 shrink-0 items-center gap-2 rounded-md px-1 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] cursor-pointer"
                >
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
                        className="lucide lucide-arrow-left size-4"
                        aria-hidden="true"
                    >
                        <path d="m12 19-7-7 7-7" />
                        <path d="M19 12H5" />
                    </svg>
                    <span>{t('nav_home')}</span>
                </button>

                <div className="group border-input focus-within:border-ring focus-within:ring-ring/50 relative flex h-9 w-48 sm:w-64 items-center rounded-lg border bg-background/50 backdrop-blur-xs transition-all duration-200 focus-within:ring-[3px]">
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
                        className="lucide lucide-search text-muted-foreground ml-2.5 size-4 shrink-0 transition-transform duration-200 group-focus-within:scale-110"
                        aria-hidden="true"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                    <input
                        type="text"
                        placeholder={t('search_projects_ph')}
                        aria-label="Search projects"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="placeholder:text-muted-foreground h-9 w-full min-w-0 flex-1 bg-transparent px-2.5 text-sm outline-none"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            aria-label="Clear search"
                            className="mr-2 rounded p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />

            {/* Projects Grid with center divider and horizontal screen-lines */}
            <div className="relative">
                <div
                    aria-hidden="true"
                    className="bg-border pointer-events-none absolute top-0 bottom-0 left-1/2 z-0 hidden w-px sm:block"
                />
                <div className="relative grid grid-cols-1 sm:grid-cols-2">
                    {filteredProjects.map((project, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <React.Fragment key={project.id}>
                                <div className="relative flex flex-col p-4">
                                    <ProjectCard project={project} headingLevel="h2" priority={index === 0} />
                                </div>
                                {/* Mobile line divider after each item except last */}
                                {index < filteredProjects.length - 1 && (
                                    <div
                                        aria-hidden="true"
                                        className="screen-line-top screen-line-bottom block h-3 sm:hidden"
                                    />
                                )}
                                {/* Desktop line divider after every 2 items (i.e. after each row) */}
                                {!isEven && index < filteredProjects.length - 1 && (
                                    <div
                                        aria-hidden="true"
                                        className="screen-line-top screen-line-bottom col-span-2 hidden h-3 sm:block"
                                    />
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>

            {/* Empty State */}
            {filteredProjects.length === 0 && (
                <div className="py-16 text-center flex flex-col items-center justify-center">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-neutral-300 dark:text-neutral-700 mb-2.5"
                    >
                        <circle cx="10" cy="10" r="7" />
                        <line x1="21" y1="21" x2="15" y2="15" />
                        <line x1="8" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="8" x2="8" y2="12" />
                    </svg>
                    <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        {language === 'tr'
                            ? 'Aramanıza uygun proje bulunamadı'
                            : 'No projects found matching your search'}
                    </p>
                    <p className="text-xs text-neutral-400 mt-1">
                        {language === 'tr'
                            ? 'Farklı bir anahtar kelime veya teknoloji adı deneyebilirsiniz.'
                            : 'Try searching with different keywords or tech stacks.'}
                    </p>
                </div>
            )}
        </div>
    );
};
