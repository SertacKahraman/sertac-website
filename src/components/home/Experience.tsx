import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const Experience: React.FC = () => {
    const { t } = useLanguage();

    const orduSvg = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMTAuODUgMjY2LjMiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPgogICAgPGc+CiAgICAgICAgPHBhdGggZmlsbD0iIzRiNGU2OSIgZD0iTTM2LjQzLDk2YTY4LjQ2LDY4LjQ2LDAsMCwxLDMzLjUtNjEuNThWOTNjLS4zMSwxOC43NywxNS40MiwzNC44NCwzNC43OSwzNC44NGEzNC44MSwzNC44MSwwLDAsMCwyNS40My0xMUEzNS4zOCwzNS4zOCwwLDAsMCwxMzkuNjMsOTNWMzQuNDJDMTYxLjUxLDQ3LjczLDE3NC40Myw3MS42NCwxNzMsOTZjLTEuMzEsMzkuNDQtMzQuNjEsNjYuMzMtNjguMjksNjUuODlDNjYuMjEsMTYxLjksMzcuMjcsMTMxLDM2LjQzLDk2WiIvPgogICAgICAgIDxwYXRoIGZpbGw9IiNiN2E2N2QiIGQ9Ik0xMjQuNjEsMTguNjFhMy4zMywzLjMzLDAsMCwwLTMuMzMsMy4zM1Y5Mi41MWExNy4xNCwxNy4xNCwwLDAsMS0xNS4xNCwxNywxNy40NCwxNy40NCwwLDAsMS0xMC40Ny0yLjY1LjE4LjE4LDAsMCwwLS4yNS4yNWM0LjQsNiwxNi40NSwxMS4zNywyNy44MSw1LjUyYTIzLjMxLDIzLjMxLDAsMCwwLDEyLjM0LTIwLjE1di02MWEuMTguMTgsMCwwLDEsLjE3LS4xOGg3Ljc4YS4xNy4xNywwLDAsMCwuMTgtLjE3VjE4Ljc5YS4xOC4xOCwwLDAsMC0uMTgtLjE4WiIvPgogICAgICAgIDxwYXRoIGZpbGw9IiNiN2E2N2QiIGQ9Ik04OC4zNSw5Ni41M1YyMS45NEEzLjMzLDMuMzMsMCwwLDAsODUsMTguNjFINjYuMDlhLjIxLjIxLDAsMCwwLS4yMS4yMVYzMS4xNGEuMjEuMjEsMCwwLDAsLjIxLjIxaDcuNjlhLjIxLjIxLDAsMCwxLC4yMS4yMVY5Mi45NGEzMC43MSwzMC43MSwwLDAsMCwzMC43MywzMC43MywzMC41MiwzMC41MiwwLDAsMCwyMS42OS05LC4yMS4yMSwwLDAsMC0uMjktLjNBMjMuMTEsMjMuMTEsMCwwLDEsODguMzUsOTYuNTRaIi8+CiAgICAgICAgPGNpcmNsZSBmaWxsPSIjYjdhNjdkIiBjeD0iMTA0LjgzIiBjeT0iMTIuNTUiIHI9IjEyLjQzIi8+CiAgICAgICAgPGcgZmlsbD0iIzRiNGU2OSI+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik01My43MSwyMDUuNTNjMCwxNS45LTEwLjI5LDI1Ljc2LTI2LjQxLDI1Ljc2Uy44OSwyMjEuNDMuODksMjA1LjUzczEwLjI5LTI1Ljc3LDI2LjQxLDI1Ljc3UzUzLjcxLDE4OS42Miw1My43MSwyMDUuNTNabS0xMSwwYzAtMTQuMDYtNS45My0yMi43OS0xNS4zOS0yMi43OXMtMTUuNCw4LjczLTE1LjQsMjIuNzksNS45MywyMi43OCwxNS40LDIyLjc4UzQyLjY5LDIxOS41OCw0Mi42OSwyMDUuNTNaIi8+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik04MC4zOSwxODAuNzVjOC4xMywwLDE2LDMuNDksMTYsMTMuMzUsMCw2LTMuMzcsMTIuNjUtMTEsMTMuNDUsMi44NCwxLDUuMzYsMy43OSw2Ljg1LDYuMjcuMjEuMzQsNC4yMyw3LjA3LDYuNzYsMTAuNCwyLjg5LDMuODgsNC44MSw1LjMxLDguMzEsNS4zN3YuNzFoLTYuNTRjLTcuMzQsMC0xMi42OC0xLjY4LTE1Ljc2LTcuMzQtMS42NC0zLTQuNjYtMTAtNS42LTEyLjEyLTEuMy0zLTIuOC00LjQ2LTQuNTQtNC43N3YtLjY4aDJjMy42MSwwLDcuMjgtMiw4LjQ3LTguMThhMTQuOTQsMTQuOTQsMCwwLDAsLjI1LTMuNDNjLS4yNy02Ljc3LTMuNTEtOS44LTcuOTEtOS45MS0xLjc4LS4wOC00LjI1LDAtNS4xLDB2NDEuMjlhNC40Myw0LjQzLDAsMCwwLDQuMzIsNC40NWguODN2LjcxSDU3LjM1di0uNzFoLjg1YTQuNDIsNC40MiwwLDAsMCw0LjMtNC40MlYxODUuOWE0LjQsNC40LDAsMCwwLTQuMjktNC40NGgtLjg2di0uNzFaIi8+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0xMzEuNzksMTgwLjc2YzE1Ljg2LDAsMjUuNzQsOS40OCwyNS43NCwyNC43OXMtOS44OCwyNC43NS0yNS43NCwyNC43NUgxMDcuNDR2LS43MWguODVhNC40Miw0LjQyLDAsMCwwLDQuMy00LjQ0VjE4NS41MWE0LjIzLDQuMjMsMCwwLDAtNC4yOC00aC0uODRsMC0uNzFabS05LjEyLDQ2LjUzSDEzMWM5LjYyLDAsMTUuNjEtOC4zMywxNS42MS0yMS43NHMtNi0yMS44MS0xNS42MS0yMS44MWgtOC4zWiIvPgogICAgICAgICAgICA8cGF0aCBkPSJNMjEwLjcyLDE4MC43NXYuNzFoLTEuMDlhMy41LDMuNSwwLDAsMC0zLjU1LDMuMzR2MjcuNTZjMCwxMS42My03LjIzLDE4LjkzLTE5LjMxLDE4LjkzLTE0LjM4LDAtMjEuODgtNy4yNS0yMS44OC0xOC44VjE4NWEzLjUsMy41LDAsMCwwLTMuNTUtMy41aC0xLjA5di0uNzFoMTkuMzR2LjcxSDE3OC41YTMuNDgsMy40OCwwLDAsMC0zLjU0LDMuNHYyN2MwLDEwLjA3LDUsMTYuMzMsMTMsMTYuMzMsOC4yLDAsMTMuMzEtNS45MSwxMy4zMy0xNS40MVYxODQuODdhMy41LDMuNSwwLDAsMC0zLjU1LTMuNDFoLTEuMDl2LS43MVoiLz4KICAgICAgICA8L2c+CiAgICAgICAgPGcgZmlsbD0iI2I3YTY3ZCI+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0yNC4yOSwyNDF2LjM1aC0uNThBMS44LDEuOCwwLDAsMCwyMS44NSwyNDNWMjU3YzAsNS41My0zLjgsOS4yMi05LjUxLDkuMjJTMi41NiwyNjIuNTIsMi41NiwyNTdWMjQzLjFBMS43OSwxLjc5LDAsMCwwLC43LDI0MS4zNUguMTJWMjQxSDcuMjl2LjM1SDYuNzFhMS44LDEuOCwwLDAsMC0xLjg2LDEuN3YxMy40NmMwLDUuMTMsMyw4LjU2LDcuNDksOC41Niw0LjcxLDAsNy44NS0zLjI0LDcuODYtOC4xMVYyNDMuMDVhMS43OSwxLjc5LDAsMCwwLTEuODYtMS43aC0uNThWMjQxWiIvPgogICAgICAgICAgICA8cGF0aCBkPSJNNTAuNDksMjQxdi4zNWgtLjY1YTIuMTgsMi4xOCwwLDAsMC0yLjE4LDIuMTF2MTguMjJhMzYuMiwzNi4yLDAsMCwwLC4zMiw0LjVoLS4zMkwyOC40MywyNDUuNjd2MTcuNTVhMi4xOCwyLjE4LDAsMCwwLDIuMTgsMi4xMWguNjV2LjM2SDI0di0uMzZoLjY1YTIuMTcsMi4xNywwLDAsMCwyLjE4LTIuMTNWMjQ0Ljg4YTMxLjIsMzEuMiwwLDAsMC0uMzItNC40MWguMzRMNDYuMDYsMjYxVjI0My40OWEyLjE4LDIuMTgsMCwwLDAtMi4xOC0yLjE0aC0uNjVWMjQxWiIvPgogICAgICAgICAgICA8cGF0aCBkPSJNNTkuMDgsMjY1LjY4SDUxLjM2di0uMzVoLjQ1YTIuMjUsMi4yNSwwLDAsMCwyLjI1LTIuMjJWMjQzLjU1YTIuMjUsMi4yNSwwLDAsMC0yLjI1LTIuMmgtLjQ1VjI0MWg3Ljcydi4zNWgtLjQ0YTIuMjYsMi4yNiwwLDAsMC0yLjI2LDIuMTl2MTkuNTdhMi4yNiwyLjI2LDAsMCwwLDIuMjYsMi4yMmguNDRaIi8+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=";
    const freelanceSvg = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIj4KICAgIDxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiByeD0iMjAiIGZpbGw9IiMwOTBkMTYiLz4KICAgIDwhLS0gVGVybWluYWwgd2luZG93IGhlYWRlciAtLT4KICAgIDxyZWN0IHg9IjEwIiB5PSIxNCIgd2lkdGg9IjgwIiBoZWlnaHQ9IjcyIiByeD0iMTAiIGZpbGw9IiMxNDFhMjkiIHN0cm9rZT0iIzI1MzA0NyIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgICA8Y2lyY2xlIGN4PSIyMiIgY3k9IjI0IiByPSIzLjUiIGZpbGw9IiNlZjQ0NDQiLz4KICAgIDxjaXJjbGUgY3g9IjMyIiBjeT0iMjQiIHI9IjMuNSIgZmlsbD0iI2Y1OWUwYiIvPgogICAgPGNpcmNsZSBjeD0iNDIiIGN5PSIyNCIgcj0iMy41IiBmaWxsPSIjMTBiOTgxIi8+CiAgICA8IS0tIENvZGUgcHJvbXB0IC0tPgogICAgPHBhdGggZD0iTTI0IDQ2IEwzNiA1NiBMMjQgNjYiIHN0cm9rZT0iIzM4YmRmOCIgc3Ryb2tlLXdpZHRoPSI0LjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPgogICAgPGxpbmUgeDE9IjQ0IiB5MT0iNjYiIHgyPSI2OCIgeTI9IjY2IiBzdHJva2U9IiMzNGQzOTkiIHN0cm9rZS13aWR0aD0iNC41IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPC9zdmc+";

    return (
        <section aria-labelledby="experience" className="w-full">
            <div className="screen-line-bottom relative flex w-full items-center justify-between gap-4 px-4 py-1 pb-2">
                <h2
                    id="experience"
                    className="scroll-mt-20 text-xl font-normal tracking-tight sm:text-2xl"
                >
                    {t('exp_title')}
                </h2>
            </div>
            <ul className="space-y-5 px-4 py-5 sm:px-6">
                {/* 1. Selçuk University */}
                <li className="flex items-center gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center select-none rounded-[10px] bg-white border border-border/60 p-1 shadow-xs overflow-hidden">
                        <img
                            alt="Selçuk University"
                            loading="lazy"
                            width="40"
                            height="40"
                            decoding="async"
                            className="size-full object-contain"
                            style={{ color: 'transparent' }}
                            src="/images/logos/selcuk.webp"
                        />
                    </span>
                    <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                            <h3 className="text-foreground min-w-0 truncate text-[15px] leading-snug font-semibold">
                                <a
                                    href="https://www.selcuk.edu.tr"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link-underline focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-[3px]"
                                >
                                    Selçuk University
                                </a>
                            </h3>
                            <p className="text-muted-foreground shrink-0 text-xs tabular-nums">
                                <span>{t('exp_edu_date')}</span>
                            </p>
                        </div>
                        <p className="text-muted-foreground truncate text-[13px] leading-snug">
                            <span>{t('exp_edu_desc')}</span>
                        </p>
                    </div>
                </li>

                {/* 2. Ordu University */}
                <li className="flex items-center gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center select-none rounded-[10px] bg-white border border-border/60 p-0.5 shadow-xs overflow-hidden">
                        <img
                            alt="Ordu University"
                            loading="lazy"
                            width="40"
                            height="40"
                            decoding="async"
                            className="size-full object-contain"
                            style={{ color: 'transparent' }}
                            src={orduSvg}
                        />
                    </span>
                    <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                            <h3 className="text-foreground min-w-0 truncate text-[15px] leading-snug font-semibold">
                                <a
                                    href="https://www.odu.edu.tr"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link-underline focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-[3px]"
                                >
                                    Ordu University
                                </a>
                            </h3>
                            <p className="text-muted-foreground shrink-0 text-xs tabular-nums">
                                <span>{t('exp_intern_date')}</span>
                            </p>
                        </div>
                        <p className="text-muted-foreground truncate text-[13px] leading-snug">
                            <span>{t('exp_intern_desc')}</span>
                        </p>
                    </div>
                </li>

                {/* 3. Freelance Web Developer */}
                <li className="flex items-center gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center select-none rounded-[10px] bg-white border border-border/60 p-0.5 shadow-xs overflow-hidden">
                        <img
                            alt="Freelance Web Developer"
                            loading="lazy"
                            width="40"
                            height="40"
                            decoding="async"
                            className="size-full object-contain"
                            style={{ color: 'transparent' }}
                            src={freelanceSvg}
                        />
                    </span>
                    <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                            <h3 className="text-foreground min-w-0 truncate text-[15px] leading-snug font-semibold">
                                <a
                                    href="https://github.com/SertacKahraman"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link-underline focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-[3px]"
                                >
                                    {t('exp_freelance_title')}
                                </a>
                            </h3>
                            <p className="text-muted-foreground shrink-0 text-xs tabular-nums">
                                <span>{t('exp_freelance_date')}</span>
                            </p>
                        </div>
                        <p className="text-muted-foreground truncate text-[13px] leading-snug">
                            <span>{t('exp_freelance_desc')}</span>
                        </p>
                    </div>
                </li>
            </ul>
        </section>
    );
};
