import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const VarliqShowcase: React.FC = () => {
    const { t } = useLanguage();

    const appStoreUrl = 'https://apps.apple.com/tn/app/varliq-varl%C4%B1k-takip-ve-y%C3%B6net/id6801467610';
    const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.varliq.app';

    return (
        <section aria-labelledby="varliq-showcase" className="relative">
            {/* Section Header */}
            <div className="screen-line-bottom relative flex w-full items-center justify-between gap-4 px-4 py-1">
                <h2
                    id="varliq-showcase"
                    className="scroll-mt-20 text-xl font-normal tracking-tight sm:text-2xl"
                >
                    {t('varliq_featured_title')}
                </h2>
                <span className="text-xs text-muted-foreground font-normal">
                    {t('varliq_badge')}
                </span>
            </div>

            {/* Showcase Strip */}
            <div className="relative px-4 py-5 sm:px-6 sm:py-6">
                {/* Subtle Ambient Glow */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-8 -left-8 size-60 rounded-full bg-blue-500/5 blur-3xl dark:bg-blue-600/10"
                />

                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
                    {/* Left: App Logo + Title & Short Description */}
                    <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                        {/* 54px Squircle App Icon */}
                        <a
                            href={appStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="VARLIQ App Store sayfası"
                            className="group block shrink-0 overflow-hidden rounded-[14px] border border-border/80 shadow-xs hover:scale-105 transition-transform"
                            style={{
                                width: '54px',
                                height: '54px',
                                minWidth: '54px',
                                minHeight: '54px',
                                display: 'block'
                            }}
                            title="VARLIQ - App Store"
                        >
                            <img
                                alt="VARLIQ"
                                src="/images/logos/varliq_icon.webp"
                                width="54"
                                height="54"
                                className="w-full h-full object-cover"
                                style={{
                                    width: '54px',
                                    height: '54px',
                                    objectFit: 'cover',
                                    display: 'block'
                                }}
                            />
                        </a>

                        {/* Title & Short Description */}
                        <div className="flex flex-col min-w-0">
                            <div className="flex items-center gap-2">
                                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                                    VARLIQ
                                </h3>
                                <span className="inline-flex items-center rounded-md border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800/80 px-2 py-0.5 text-[11px] font-medium text-neutral-700 dark:text-neutral-300">
                                    {t('varliq_badge').split('·')[0].trim()}
                                </span>
                            </div>

                            <p className="mt-1 text-xs sm:text-[13px] text-muted-foreground leading-snug">
                                {t('varliq_live_desc')}
                            </p>
                        </div>
                    </div>

                    {/* Right: Store Badges side-by-side */}
                    <div className="store-buttons-container">
                        {/* Google Play */}
                        <a
                            href={playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="store-btn store-btn-google"
                            aria-label="VARLIQ — Google Play Store"
                        >
                            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path fill="#4285F4" d="M3.609 1.814C3.218 2.227 3 2.87 3 3.73v16.54c0 .86.218 1.503.609 1.916l.102.095 9.274-9.274v-.22L3.711 1.719l-.102.095z" />
                                <path fill="#FBBC04" d="M16.077 15.875l-3.092-3.092v-.22l3.092-3.092.07.04 3.666 2.083c1.047.595 1.047 1.569 0 2.164l-3.666 2.083-.07.034z" />
                                <path fill="#EA4335" d="M12.985 12.563l-9.274 9.274c.435.461 1.157.518 1.968.058l10.398-5.91-3.092-3.422z" />
                                <path fill="#34A853" d="M12.985 11.437l3.092-3.422L5.679 2.105C4.868 1.645 4.146 1.702 3.711 2.163l9.274 9.274z" />
                            </svg>
                            <div className="btn-content">
                                <span className="btn-subtext">GET IT ON</span>
                                <span className="btn-title">Google Play</span>
                            </div>
                        </a>

                        {/* App Store */}
                        <a
                            href={appStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="store-btn store-btn-apple"
                            aria-label="VARLIQ — Apple App Store"
                        >
                            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path
                                    fill="#FFFFFF"
                                    d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.65 1.35-.58.66-.99 1.73-.88 2.76 1.01.08 2.01-.51 2.61-1.26z"
                                />
                            </svg>
                            <div className="btn-content">
                                <span className="btn-subtext">Download on the</span>
                                <span className="btn-title">App Store</span>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
