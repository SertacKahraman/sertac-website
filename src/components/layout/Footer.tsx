import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC = () => {
    const { t, language } = useLanguage();

    return (
        <footer>
            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />
            <div className="flex flex-col items-center justify-center py-6">
                <p className="text-foreground/70 text-center text-sm">
                    {language === 'tr' ? (
                        <>
                            <a
                                href="https://github.com/SertacKahraman"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-foreground/90 link-underline font-semibold"
                            >
                                Sertaç Kahraman
                            </a>{' '}
                            {t('footer_designed')}
                        </>
                    ) : (
                        <>
                            {t('footer_designed')}{' '}
                            <a
                                href="https://github.com/SertacKahraman"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-foreground/90 link-underline font-semibold"
                            >
                                Sertaç Kahraman
                            </a>
                        </>
                    )}
                    <br />
                    {t('footer_built')}
                </p>
            </div>
            <div aria-hidden="true" className="bg-border h-px w-full shrink-0" />
            <div className="screen-line-bottom relative w-full py-2">
                <div className="flex w-full items-center justify-center bg-center bg-[length:10px_10px] px-1.5 bg-[radial-gradient(var(--dot)_1px,transparent_0)] [--dot:color-mix(in_oklab,var(--color-zinc-400)_60%,transparent)] dark:[--dot:color-mix(in_oklab,var(--color-zinc-600)_60%,transparent)] mask-x-from-95% mask-y-from-90% h-28 min-h-20 sm:h-32" />
            </div>
        </footer>
    );
};
