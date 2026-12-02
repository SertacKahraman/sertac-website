import React, { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface ContributionDay {
    date: string; // YYYY-MM-DD
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionResponse {
    total: Record<string, number>;
    contributions: ContributionDay[];
}

interface CachedData {
    total: number;
    contributions: ContributionDay[];
    fetchedAt: number;
}

const GITHUB_USERNAME = 'SertacKahraman';
const API_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
const CACHE_KEY = `gh_contrib_cache_${GITHUB_USERNAME}_v1`;

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_TR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

function parseIsoDate(dateStr: string): Date {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d);
}

function formatTooltipDate(dateStr: string, lang: 'tr' | 'en'): string {
    const date = parseIsoDate(dateStr);
    return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(date);
}

function formatTooltipText(day: ContributionDay, lang: 'tr' | 'en'): string {
    const formattedDate = formatTooltipDate(day.date, lang);
    if (lang === 'tr') {
        return day.count === 0
            ? `Katkı yok · ${formattedDate}`
            : `${day.count} katkı · ${formattedDate}`;
    }
    if (day.count === 0) return `No contributions on ${formattedDate}`;
    if (day.count === 1) return `1 contribution on ${formattedDate}`;
    return `${day.count} contributions on ${formattedDate}`;
}

export const GithubActivity: React.FC = () => {
    const { t, language } = useLanguage();
    const [contributions, setContributions] = useState<ContributionDay[]>(() => {
        try {
            const raw = localStorage.getItem(CACHE_KEY);
            if (raw) {
                const parsed: CachedData = JSON.parse(raw);
                if (Array.isArray(parsed.contributions) && parsed.contributions.length > 0) {
                    return parsed.contributions;
                }
            }
        } catch {
            // ignore storage errors
        }
        return [];
    });
    const [totalCount, setTotalCount] = useState<number | null>(() => {
        try {
            const raw = localStorage.getItem(CACHE_KEY);
            if (raw) {
                const parsed: CachedData = JSON.parse(raw);
                if (typeof parsed.total === 'number') return parsed.total;
            }
        } catch {
            // ignore storage errors
        }
        return null;
    });
    const [isLoading, setIsLoading] = useState<boolean>(contributions.length === 0);
    const [hasError, setHasError] = useState<boolean>(false);

    const [tooltip, setTooltip] = useState<{ text: string; x: number; y: number; visible: boolean }>({
        text: '',
        x: 0,
        y: 0,
        visible: false,
    });

    useEffect(() => {
        let cancelled = false;

        async function fetchContributions() {
            try {
                const res = await fetch(API_URL, { cache: 'no-store' });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data: ContributionResponse = await res.json();

                if (cancelled) return;
                if (Array.isArray(data.contributions) && data.contributions.length > 0) {
                    const total =
                        typeof data.total?.lastYear === 'number'
                            ? data.total.lastYear
                            : data.contributions.reduce((sum, d) => sum + d.count, 0);

                    setContributions(data.contributions);
                    setTotalCount(total);
                    setHasError(false);

                    try {
                        const payload: CachedData = {
                            total,
                            contributions: data.contributions,
                            fetchedAt: Date.now(),
                        };
                        localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
                    } catch {
                        // ignore quota errors
                    }
                }
            } catch {
                if (!cancelled && contributions.length === 0) {
                    setHasError(true);
                }
            } finally {
                if (!cancelled) setIsLoading(false);
            }
        }

        fetchContributions();
        return () => {
            cancelled = true;
        };
    }, []);

    // Group contributions into Sunday-start week columns (matching GitHub's exact grid)
    const { weeks, monthLabels, svgWidth } = useMemo(() => {
        if (contributions.length === 0) {
            return { weeks: [] as (ContributionDay | null)[][], monthLabels: [] as { label: string; x: number }[], svgWidth: 633 };
        }

        const weekCols: (ContributionDay | null)[][] = [];
        let currentWeek: (ContributionDay | null)[] = new Array(7).fill(null);

        contributions.forEach((day, idx) => {
            const dow = parseIsoDate(day.date).getDay(); // 0 = Sun ... 6 = Sat
            if (idx > 0 && dow === 0) {
                weekCols.push(currentWeek);
                currentWeek = new Array(7).fill(null);
            }
            currentWeek[dow] = day;
        });

        if (currentWeek.some((d) => d !== null)) {
            weekCols.push(currentWeek);
        }

        const monthNames = language === 'tr' ? MONTHS_TR : MONTHS_EN;
        const labels: { label: string; x: number }[] = [];
        let lastMonth = -1;

        weekCols.forEach((week, colIdx) => {
            const firstDay = week.find((d) => d !== null);
            if (!firstDay) return;
            const month = parseIsoDate(firstDay.date).getMonth();
            if (month !== lastMonth) {
                const x = colIdx * 12;
                // Avoid cramped label overlap on the very first column if the next month starts immediately
                const prev = labels[labels.length - 1];
                if (!prev || x - prev.x >= 36) {
                    labels.push({ label: monthNames[month], x });
                } else if (colIdx === 1) {
                    labels[labels.length - 1] = { label: monthNames[month], x };
                }
                lastMonth = month;
            }
        });

        const width = Math.max(weekCols.length * 12 - 3, 120);
        return { weeks: weekCols, monthLabels: labels, svgWidth: width };
    }, [contributions, language]);

    const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
        const target = e.target as SVGElement;
        if (target && target.tagName === 'rect') {
            const tip = target.getAttribute('data-tip');
            if (tip) {
                const container = document.getElementById('github-activity-box');
                if (!container) return;
                const box = container.getBoundingClientRect();
                setTooltip({
                    text: tip,
                    x: e.clientX - box.left,
                    y: e.clientY - box.top - 10,
                    visible: true,
                });
            }
        }
    };

    const handlePointerLeave = () => {
        setTooltip((prev) => ({ ...prev, visible: false }));
    };

    const summaryText = useMemo(() => {
        if (totalCount === null) return t('activity_summary');
        return language === 'tr'
            ? `Son 1 yılda ${totalCount} katkı`
            : `${totalCount} contributions in the last year`;
    }, [totalCount, language, t]);

    return (
        <section aria-labelledby="activity" className="activity-section w-full">
            <div className="screen-line-bottom relative flex w-full items-center justify-between gap-4 px-4 py-1">
                <h2 id="activity" className="scroll-mt-20 text-xl font-normal tracking-tight sm:text-2xl">
                    {t('activity_title')}
                </h2>
                <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-neutral-400 hover:text-foreground font-mono transition-colors"
                >
                    @{GITHUB_USERNAME} ↗
                </a>
            </div>

            <div className="relative px-4 py-5" id="github-activity-box">
                {tooltip.visible && (
                    <div
                        id="activity-tooltip"
                        style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
                        className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-full rounded-md bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 px-2.5 py-1 text-xs font-medium font-mono whitespace-nowrap shadow-lg transition-opacity duration-150"
                    >
                        {tooltip.text}
                    </div>
                )}

                <div className="flex w-max max-w-full flex-col gap-2 mx-auto font-mono text-[11px]">
                    <div className="max-w-full overflow-x-auto overflow-y-hidden no-scrollbar" onPointerLeave={handlePointerLeave}>
                        {isLoading ? (
                            <div
                                className="flex items-center justify-center text-xs text-muted-foreground"
                                style={{ width: 633, height: 100 }}
                            >
                                {language === 'tr' ? 'GitHub aktivitesi yükleniyor…' : 'Loading GitHub activity…'}
                            </div>
                        ) : hasError && weeks.length === 0 ? (
                            <div
                                className="flex items-center justify-center text-xs text-muted-foreground"
                                style={{ width: 633, height: 100 }}
                            >
                                {language === 'tr'
                                    ? 'GitHub aktivitesi şu an alınamadı.'
                                    : 'Could not load GitHub activity right now.'}
                            </div>
                        ) : (
                            <svg
                                className="block overflow-visible"
                                height="100"
                                viewBox={`0 0 ${svgWidth} 100`}
                                width={svgWidth}
                                onPointerMove={handlePointerMove}
                            >
                                <title>Contribution Graph</title>
                                <g className="fill-neutral-600 dark:fill-neutral-300 font-mono select-none" fontSize="10">
                                    {monthLabels.map((m) => (
                                        <text key={`${m.label}-${m.x}`} x={m.x} y="11" className="fill-current">
                                            {m.label}
                                        </text>
                                    ))}
                                </g>
                                {weeks.map((week, colIdx) =>
                                    week.map((day, rowIdx) => {
                                        if (!day) return null;
                                        return (
                                            <rect
                                                key={day.date}
                                                className="contrib-cell transition-all duration-100 hover:stroke-1 hover:stroke-foreground"
                                                data-count={day.count}
                                                data-date={day.date}
                                                data-level={day.level}
                                                data-tip={formatTooltipText(day, language)}
                                                height="9"
                                                width="9"
                                                rx="2"
                                                ry="2"
                                                x={colIdx * 12}
                                                y={19 + rowIdx * 12}
                                            />
                                        );
                                    })
                                )}
                            </svg>
                        )}
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-muted-foreground px-1">
                        <span>{summaryText}</span>
                        <div className="flex items-center gap-1.5">
                            <span>{t('activity_less')}</span>
                            <div className="flex gap-1">
                                <span className="contrib-legend-swatch" data-level="0" />
                                <span className="contrib-legend-swatch" data-level="1" />
                                <span className="contrib-legend-swatch" data-level="2" />
                                <span className="contrib-legend-swatch" data-level="3" />
                                <span className="contrib-legend-swatch" data-level="4" />
                            </div>
                            <span>{t('activity_more')}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
