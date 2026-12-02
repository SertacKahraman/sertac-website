import React, { useState, Suspense, lazy } from 'react';
import { Maximize2 } from 'lucide-react';
import { Project } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { TranslationKey } from '../../data/translations';
import { TechIcon } from '../ui/TechIcon';

const ImageLightbox = lazy(() =>
    import('../ui/ImageLightbox').then((m) => ({ default: m.ImageLightbox }))
);
const ProjectDetailModal = lazy(() =>
    import('./ProjectDetailModal').then((m) => ({ default: m.ProjectDetailModal }))
);

interface ProjectCardProps {
    project: Project;
    headingLevel?: 'h2' | 'h3';
    priority?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
    project,
    headingLevel = 'h3',
    priority = false,
}) => {
    const HeadingTag = headingLevel;
    const { t } = useLanguage();
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [detailOpen, setDetailOpen] = useState(false);

    const openLightbox = (index = 0) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
    };

    const handleOpenDetail = (imgIndex = 0) => {
        setLightboxIndex(imgIndex);
        setDetailOpen(true);
    };

    const actionBtnClass = "focus-visible:ring-ring/50 bg-background border-border text-foreground inline-flex items-center rounded-md border text-xs font-medium whitespace-nowrap outline-none transition-colors select-none hover:border-neutral-400 focus-visible:ring-[3px] dark:hover:border-neutral-600 gap-1 px-1.5 py-0.5";

    return (
        <>
        <div
            className="group/card relative flex flex-1 flex-col gap-2 cursor-pointer"
            onClick={() => handleOpenDetail(0)}
        >
            {/* Project Media Card */}
            <div
                onClick={(e) => {
                    e.stopPropagation();
                    handleOpenDetail(0);
                }}
                className={`project-card-media project-card-zoomable group/media ${project.bgClass}`}
            >
                <button
                    type="button"
                    className="project-media-zoom-badge"
                    aria-label={`${project.title} görselini büyüt`}
                    onClick={(e) => {
                        e.stopPropagation();
                        openLightbox(0);
                    }}
                >
                    <Maximize2 style={{ width: 13, height: 13 }} />
                </button>

                {project.isAvatar ? (
                    <div className="desktop-screen-wrapper">
                        <img
                            alt={project.title}
                            loading={priority ? 'eager' : 'lazy'}
                            fetchPriority={priority ? 'high' : undefined}
                            decoding="async"
                            width={160}
                            height={160}
                            className="avatar-item"
                            style={{ color: 'transparent' }}
                            src={project.images[0]}
                        />
                    </div>
                ) : project.type === 'mobile-multi' ? (
                    <div className="mobile-screens-wrapper">
                        {project.images.map((img, i) => (
                            <img
                                key={i}
                                alt={`${project.title} ${i + 1}`}
                                loading={priority ? 'eager' : 'lazy'}
                                fetchPriority={priority && i === 0 ? 'high' : undefined}
                                decoding="async"
                                width={420}
                                height={909}
                                className="mobile-screen-item"
                                style={{ color: 'transparent' }}
                                src={img}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleOpenDetail(i);
                                }}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="desktop-screen-wrapper">
                        <img
                            alt={project.title}
                            loading={priority ? 'eager' : 'lazy'}
                            fetchPriority={priority ? 'high' : undefined}
                            decoding="async"
                            width={960}
                            height={540}
                            className="desktop-screen-item"
                            style={{ color: 'transparent' }}
                            src={project.images[0]}
                        />
                    </div>
                )}
            </div>

            {/* Header: Title & Action Buttons */}
            <div className="flex items-center justify-between gap-3">
                <HeadingTag className="min-w-0 truncate text-[15px] leading-snug font-semibold">
                    <a
                        href={`/projects/${project.id}`}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleOpenDetail();
                        }}
                        className="hover:text-primary group-hover/card:underline underline-offset-4 focus-visible:ring-ring/50 rounded-sm outline-none transition-colors focus-visible:ring-[3px]"
                    >
                        {project.title}
                    </a>
                </HeadingTag>

                <div
                    className="flex shrink-0 items-center gap-1.5"
                    onClick={(e) => e.stopPropagation()}
                >
                    {project.storeUrl && (
                        <a
                            href={project.storeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} — App Store`}
                            className={actionBtnClass}
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-3 shrink-0">
                                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.65 1.35-.58.66-.99 1.73-.88 2.76 1.01.08 2.01-.51 2.61-1.26z" />
                            </svg>
                            App Store
                        </a>
                    )}
                    {project.playStoreUrl && (
                        <a
                            href={project.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} — Play Store`}
                            className={actionBtnClass}
                        >
                            <svg className="size-3 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                                <path fill="#4285F4" d="M3.609 1.814C3.218 2.227 3 2.87 3 3.73v16.54c0 .86.218 1.503.609 1.916l.102.095 9.274-9.274v-.22L3.711 1.719l-.102.095z" />
                                <path fill="#FBBC04" d="M16.077 15.875l-3.092-3.092v-.22l3.092-3.092.07.04 3.666 2.083c1.047.595 1.047 1.569 0 2.164l-3.666 2.083-.07.034z" />
                                <path fill="#EA4335" d="M12.985 12.563l-9.274 9.274c.435.461 1.157.518 1.968.058l10.398-5.91-3.092-3.422z" />
                                <path fill="#34A853" d="M12.985 11.437l3.092-3.422L5.679 2.105C4.868 1.645 4.146 1.702 3.711 2.163l9.274 9.274z" />
                            </svg>
                            Play Store
                        </a>
                    )}
                    {project.legalUrl && (
                        <a
                            href={project.legalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} — Legal`}
                            className={actionBtnClass}
                        >
                            Legal
                        </a>
                    )}
                    {project.liveUrl && !project.storeUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} — Live`}
                            className={actionBtnClass}
                        >
                            Live
                        </a>
                    )}
                    {project.isPrivate && (
                        <span className="focus-visible:ring-ring/50 bg-background border-border text-muted-foreground inline-flex items-center rounded-md border text-xs font-medium whitespace-nowrap outline-none transition-colors select-none gap-1 px-1.5 py-0.5">
                            🔒 Private
                        </span>
                    )}
                    {project.githubUrl && !project.isPrivate && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} — Code`}
                            className={actionBtnClass}
                        >
                            <svg viewBox="0 0 496 512" fill="currentColor" aria-hidden="true" className="size-3 shrink-0">
                                <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
                            </svg>
                            Code
                        </a>
                    )}
                </div>
            </div>

            {/* Description */}
            <p className="text-muted-foreground truncate text-[13px] leading-snug">
                <span>{t(project.descKey as TranslationKey)}</span>
            </p>

            {/* Tech Stack Pills */}
            <ul className="flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                    <li key={item} className="flex">
                        <span className="focus-visible:ring-ring/50 bg-background border-border text-foreground inline-flex items-center rounded-md border font-medium whitespace-nowrap outline-none transition-colors select-none hover:border-neutral-400 focus-visible:ring-[3px] dark:hover:border-neutral-600 gap-1 px-1.5 py-0.5 text-[11px]">
                            <TechIcon name={item} sizeClass="size-3" />
                            {item}
                        </span>
                    </li>
                ))}
            </ul>
        </div>

        {/* Fullscreen Image Lightbox (lazy-loaded on open) */}
        {lightboxOpen && (
            <Suspense fallback={null}>
                <ImageLightbox
                    isOpen={lightboxOpen}
                    images={project.images}
                    currentIndex={lightboxIndex}
                    title={project.title}
                    onClose={() => setLightboxOpen(false)}
                    onChangeIndex={setLightboxIndex}
                />
            </Suspense>
        )}

        {/* Project Detail Popup Modal (lazy-loaded on open) */}
        {detailOpen && (
            <Suspense fallback={null}>
                <ProjectDetailModal
                    isOpen={detailOpen}
                    project={project}
                    initialImageIndex={lightboxIndex}
                    onClose={() => setDetailOpen(false)}
                />
            </Suspense>
        )}
        </>
    );
};
