import React, { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageLightboxProps {
    isOpen: boolean;
    images: string[];
    currentIndex: number;
    title: string;
    onClose: () => void;
    onChangeIndex: (index: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
    isOpen,
    images,
    currentIndex,
    title,
    onClose,
    onChangeIndex,
}) => {
    const hasMultiple = images.length > 1;

    const handlePrev = useCallback(
        (e?: React.MouseEvent) => {
            e?.stopPropagation();
            if (!hasMultiple) return;
            onChangeIndex((currentIndex - 1 + images.length) % images.length);
        },
        [currentIndex, images.length, hasMultiple, onChangeIndex]
    );

    const handleNext = useCallback(
        (e?: React.MouseEvent) => {
            e?.stopPropagation();
            if (!hasMultiple) return;
            onChangeIndex((currentIndex + 1) % images.length);
        },
        [currentIndex, images.length, hasMultiple, onChangeIndex]
    );

    useEffect(() => {
        if (!isOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e: KeyboardEvent) => {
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
    }, [isOpen, hasMultiple, onClose, handlePrev, handleNext]);

    if (!isOpen || images.length === 0) return null;

    const safeIndex = Math.min(Math.max(currentIndex, 0), images.length - 1);

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} preview`}
            className="lightbox-backdrop"
            onClick={(e) => {
                e.stopPropagation();
                onClose();
            }}
        >
            {/* Top Bar */}
            <div className="lightbox-topbar" onClick={(e) => e.stopPropagation()}>
                <div className="lightbox-title-wrap">
                    <span className="lightbox-title">{title}</span>
                    {hasMultiple && (
                        <span className="lightbox-counter">
                            {safeIndex + 1} / {images.length}
                        </span>
                    )}
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    className="lightbox-icon-btn"
                    aria-label="Kapat"
                >
                    <X style={{ width: 18, height: 18 }} />
                </button>
            </div>

            {/* Navigation Arrows */}
            {hasMultiple && (
                <>
                    <button
                        type="button"
                        onClick={handlePrev}
                        className="lightbox-nav-btn lightbox-nav-prev"
                        aria-label="Önceki görsel"
                    >
                        <ChevronLeft style={{ width: 22, height: 22 }} />
                    </button>
                    <button
                        type="button"
                        onClick={handleNext}
                        className="lightbox-nav-btn lightbox-nav-next"
                        aria-label="Sonraki görsel"
                    >
                        <ChevronRight style={{ width: 22, height: 22 }} />
                    </button>
                </>
            )}

            {/* Main Image Container */}
            <div
                className="lightbox-stage"
                onClick={(e) => {
                    e.stopPropagation();
                    onClose();
                }}
            >
                <img
                    key={images[safeIndex]}
                    src={images[safeIndex]}
                    alt={`${title} ${hasMultiple ? `(${safeIndex + 1}/${images.length})` : ''}`}
                    className="lightbox-img"
                    onClick={(e) => e.stopPropagation()}
                />
            </div>

            {/* Bottom Indicators for multi-image projects */}
            {hasMultiple && (
                <div className="lightbox-dots" onClick={(e) => e.stopPropagation()}>
                    {images.map((img, idx) => (
                        <button
                            key={img + idx}
                            type="button"
                            onClick={() => onChangeIndex(idx)}
                            className={`lightbox-dot ${idx === safeIndex ? 'active' : ''}`}
                            aria-label={`Görsel ${idx + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>,
        document.body
    );
};
