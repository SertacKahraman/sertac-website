import React, { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink, Maximize2, Lock, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Project } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { TranslationKey } from '../../data/translations';
import { ImageLightbox } from '../ui/ImageLightbox';
import { TechIcon } from '../ui/TechIcon';

interface ProjectDetailModalProps {
    isOpen: boolean;
    project: Project;
    initialImageIndex?: number;
    onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
    isOpen,
    project,
    initialImageIndex = 0,
    onClose,
}) => {
    const { t, language } = useLanguage();
    const [activeImg, setActiveImg] = useState(initialImageIndex);
    const [lightboxOpen, setLightboxOpen] = useState(false);

    const hasMultiple = project.images.length > 1;

    useEffect(() => {
        if (isOpen) {
            setActiveImg(initialImageIndex);
        }
    }, [isOpen, initialImageIndex]);

    const handlePrev = useCallback(
        (e?: React.MouseEvent) => {
            e?.stopPropagation();
            if (!hasMultiple) return;
            setActiveImg((prev) => (prev - 1 + project.images.length) % project.images.length);
        },
        [hasMultiple, project.images.length]
    );

    const handleNext = useCallback(
        (e?: React.MouseEvent) => {
            e?.stopPropagation();
            if (!hasMultiple) return;
            setActiveImg((prev) => (prev + 1) % project.images.length);
        },
        [hasMultiple, project.images.length]
    );

    useEffect(() => {
        if (!isOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e: KeyboardEvent) => {
            if (lightboxOpen) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
            } else if (e.key === 'ArrowLeft' && hasMultiple) {
                e.preventDefault();
                handlePrev();
            } else if (e.key === 'ArrowRight' && hasMultiple) {
                e.preventDefault();
                handleNext();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, lightboxOpen, hasMultiple, onClose, handlePrev, handleNext]);

    if (!isOpen) return null;

    const safeIdx = Math.min(Math.max(activeImg, 0), project.images.length - 1);

    return createPortal(
        <>
            <div
                role="dialog"
                aria-modal="true"
                aria-label={project.title}
                className="pm-backdrop"
                onClick={(e) => {
                    e.stopPropagation();
                    onClose();
                }}
            >
                <div className="pm-sheet" onClick={(e) => e.stopPropagation()}>
                    {/* Left: Visual Media Pane */}
                    <div
                        className={`pm-hero ${project.bgClass}`}
                        onClick={() => setLightboxOpen(true)}
                        role="button"
                        tabIndex={0}
                        aria-label={language === 'tr' ? 'Görseli tam ekran aç' : 'Open fullscreen preview'}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setLightboxOpen(true);
                            }
                        }}
                    >
                        <div className="pm-hero-media">
                            <img
                                key={project.images[safeIdx]}
                                src={project.images[safeIdx]}
                                alt={`${project.title} ${hasMultiple ? safeIdx + 1 : ''}`}
                                className={
                                    project.type === 'mobile-multi'
                                        ? 'pm-hero-img pm-hero-img-mobile'
                                        : project.isAvatar
                                          ? 'pm-hero-img pm-hero-img-avatar'
                                          : 'pm-hero-img pm-hero-img-desktop'
                                }
                            />
                        </div>

                        {hasMultiple && (
                            <>
                                <button
                                    type="button"
                                    onClick={handlePrev}
                                    className="pm-hero-arrow pm-hero-arrow-left"
                                    aria-label="Önceki görsel"
                                >
                                    <ChevronLeft style={{ width: 16, height: 16 }} />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    className="pm-hero-arrow pm-hero-arrow-right"
                                    aria-label="Sonraki görsel"
                                >
                                    <ChevronRight style={{ width: 16, height: 16 }} />
                                </button>

                                <div className="pm-hero-dots" onClick={(e) => e.stopPropagation()}>
                                    {project.images.map((img, i) => (
                                        <button
                                            key={img + i}
                                            type="button"
                                            onClick={() => setActiveImg(i)}
                                            className={`pm-hero-dot ${i === safeIdx ? 'active' : ''}`}
                                            aria-label={`Görsel ${i + 1}`}
                                        />
                                    ))}
                                </div>
                            </>
                        )}

                        <span className="pm-hero-expand" aria-hidden="true">
                            <Maximize2 style={{ width: 12, height: 12 }} />
                            <span>{language === 'tr' ? 'Büyüt' : 'Expand'}</span>
                        </span>
                    </div>

                    {/* Right: Clean Info Pane */}
                    <div className="pm-content">
                        <div className="pm-info-body">
                            <div className="pm-top-bar">
                                <h2 className="pm-title">{project.title}</h2>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onClose();
                                    }}
                                    className="pm-close-btn"
                                    aria-label="Kapat"
                                >
                                    <X style={{ width: 15, height: 15 }} />
                                </button>
                            </div>

                            <p className="pm-meta">{project.status[language]}</p>

                            <p className="pm-overview">
                                {t(project.descKey as TranslationKey)}
                            </p>

                            <div className="pm-tech-row">
                                {project.tech.map((tech) => (
                                    <span key={tech} className="pm-tech-pill">
                                        <TechIcon name={tech} sizeClass="size-3.5" />
                                        <span>{tech}</span>
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="pm-links">
                            {project.storeUrl && (
                                <a
                                    href={project.storeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="pm-btn pm-btn-primary"
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ width: 13, height: 13 }}>
                                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.65 1.35-.58.66-.99 1.73-.88 2.76 1.01.08 2.01-.51 2.61-1.26z" />
                                    </svg>
                                    <span>App Store</span>
                                </a>
                            )}
                            {project.playStoreUrl && (
                                <a
                                    href={project.playStoreUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="pm-btn"
                                >
                                    <svg style={{ width: 13, height: 13 }} viewBox="0 0 24 24">
                                        <path fill="#4285F4" d="M3.609 1.814C3.218 2.227 3 2.87 3 3.73v16.54c0 .86.218 1.503.609 1.916l.102.095 9.274-9.274v-.22L3.711 1.719l-.102.095z" />
                                        <path fill="#FBBC04" d="M16.077 15.875l-3.092-3.092v-.22l3.092-3.092.07.04 3.666 2.083c1.047.595 1.047 1.569 0 2.164l-3.666 2.083-.07.034z" />
                                        <path fill="#EA4335" d="M12.985 12.563l-9.274 9.274c.435.461 1.157.518 1.968.058l10.398-5.91-3.092-3.422z" />
                                        <path fill="#34A853" d="M12.985 11.437l3.092-3.422L5.679 2.105C4.868 1.645 4.146 1.702 3.711 2.163l9.274 9.274z" />
                                    </svg>
                                    <span>Play Store</span>
                                </a>
                            )}
                            {project.liveUrl && !project.storeUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="pm-btn pm-btn-primary"
                                >
                                    <span>{language === 'tr' ? 'Siteyi Aç' : 'Visit'}</span>
                                    <ArrowUpRight style={{ width: 14, height: 14 }} />
                                </a>
                            )}
                            {project.githubUrl && !project.isPrivate && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={!project.liveUrl && !project.storeUrl ? 'pm-btn pm-btn-primary' : 'pm-btn'}
                                >
                                    <svg style={{ width: 13, height: 13 }} viewBox="0 0 496 512" fill="currentColor" aria-hidden="true">
                                        <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8z" />
                                    </svg>
                                    <span>GitHub</span>
                                </a>
                            )}
                            {project.legalUrl && (
                                <a
                                    href={project.legalUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="pm-btn"
                                >
                                    <span>Legal</span>
                                    <ExternalLink style={{ width: 11, height: 11, opacity: 0.6 }} />
                                </a>
                            )}
                            {project.isPrivate && (
                                <span className="pm-private">
                                    <Lock style={{ width: 12, height: 12 }} />
                                    <span>{language === 'tr' ? 'Özel' : 'Private'}</span>
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <ImageLightbox
                isOpen={lightboxOpen}
                images={project.images}
                currentIndex={safeIdx}
                title={project.title}
                onClose={() => setLightboxOpen(false)}
                onChangeIndex={setActiveImg}
            />
        </>,
        document.body
    );
};
