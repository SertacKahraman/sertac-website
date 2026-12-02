import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { projects } from '../../data/projects';
import { TranslationKey } from '../../data/translations';
import {
    Search,
    Home,
    FolderGit2,
    Mail,
    FileText,
    Globe,
    X,
    ArrowRight,
    CornerDownLeft,
    Copy,
    Check,
    ExternalLink,
    Sparkles,
    SearchX
} from 'lucide-react';

interface CommandPaletteProps {
    isOpen: boolean;
    onClose: () => void;
    onNavigate: (path: string) => void;
}

interface CommandItem {
    id: string;
    group: 'pages' | 'projects' | 'actions';
    title: string;
    subtitle?: string;
    badge?: string;
    icon: React.ReactNode;
    action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onNavigate }) => {
    const { t, language, toggleLanguage } = useLanguage();
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [copiedEmail, setCopiedEmail] = useState(false);
    const listRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-focus input on open
    useEffect(() => {
        if (isOpen) {
            setQuery('');
            setSelectedIndex(0);
            const timer = setTimeout(() => inputRef.current?.focus(), 50);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    // Build items list
    const pages: CommandItem[] = [
        {
            id: 'page-home',
            group: 'pages',
            title: t('cmd_home'),
            subtitle: '/',
            icon: <Home className="size-4 shrink-0" />,
            action: () => {
                onNavigate('/');
                onClose();
            }
        },
        {
            id: 'page-projects',
            group: 'pages',
            title: t('cmd_projects'),
            subtitle: '/projects',
            badge: `${projects.length}`,
            icon: <FolderGit2 className="size-4 shrink-0" />,
            action: () => {
                onNavigate('/projects');
                onClose();
            }
        },
        {
            id: 'page-contact',
            group: 'pages',
            title: t('cmd_contact'),
            subtitle: '/contact',
            icon: <Mail className="size-4 shrink-0" />,
            action: () => {
                onNavigate('/contact');
                onClose();
            }
        },
        {
            id: 'page-resume',
            group: 'pages',
            title: t('cmd_resume'),
            subtitle: language === 'tr' ? 'sertac-kahraman-cv-tr.pdf' : 'sertac-kahraman-cv-en.pdf',
            badge: 'PDF',
            icon: <FileText className="size-4 shrink-0" />,
            action: () => {
                const fileName = language === 'tr' ? 'sertac-kahraman-cv-tr.pdf' : 'sertac-kahraman-cv-en.pdf';
                window.open(`/docs/${fileName}`, '_blank');
                onClose();
            }
        }
    ];

    const actions: CommandItem[] = [
        {
            id: 'action-lang',
            group: 'actions',
            title: t('cmd_lang_toggle'),
            subtitle: language === 'tr' ? 'Türkçe → English' : 'English → Türkçe',
            badge: language.toUpperCase(),
            icon: <Globe className="size-4 shrink-0" />,
            action: () => {
                toggleLanguage();
                onClose();
            }
        },
        {
            id: 'action-email',
            group: 'actions',
            title: copiedEmail ? t('cmd_email_copied') : t('cmd_copy_email'),
            subtitle: 'sertackahraman2@gmail.com',
            icon: copiedEmail ? <Check className="size-4 shrink-0 text-emerald-500" /> : <Copy className="size-4 shrink-0" />,
            action: () => {
                navigator.clipboard.writeText('sertackahraman2@gmail.com');
                setCopiedEmail(true);
                setTimeout(() => {
                    setCopiedEmail(false);
                    onClose();
                }, 600);
            }
        }
    ];

    const projectItems: CommandItem[] = projects.map((p) => {
        return {
            id: `project-${p.id}`,
            group: 'projects',
            title: p.title,
            subtitle: p.tech.slice(0, 3).join(' · '),
            badge: p.featured ? 'Featured' : undefined,
            icon: <Sparkles className="size-4 shrink-0 text-neutral-400" />,
            action: () => {
                if (p.liveUrl || p.storeUrl || p.githubUrl) {
                    window.open(p.liveUrl || p.storeUrl || p.githubUrl, '_blank');
                } else {
                    onNavigate('/projects');
                }
                onClose();
            }
        };
    });

    // Filtering logic
    const q = query.trim().toLowerCase();
    const filterFn = (item: CommandItem) => {
        if (!q) return true;
        return (
            item.title.toLowerCase().includes(q) ||
            (item.subtitle && item.subtitle.toLowerCase().includes(q))
        );
    };

    const filteredPages = pages.filter(filterFn);
    const filteredProjects = projectItems.filter((item) => {
        if (!q) return true;
        const projectObj = projects.find((p) => `project-${p.id}` === item.id);
        const matchesTech = projectObj?.tech.some((tc) => tc.toLowerCase().includes(q));
        const descText = projectObj ? t(projectObj.descKey as TranslationKey) : '';
        const matchesDesc = descText.toLowerCase().includes(q);
        return filterFn(item) || matchesTech || matchesDesc;
    });
    const filteredActions = actions.filter(filterFn);

    const allFilteredItems = [
        ...filteredPages,
        ...filteredProjects,
        ...filteredActions
    ];

    // Reset selection on query change
    useEffect(() => {
        setSelectedIndex(0);
    }, [query]);

    // Keyboard navigation (ArrowDown, ArrowUp, Enter, Escape, Cmd+K)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (isOpen) onClose();
            }
            if (!isOpen) return;

            if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex((prev) => (allFilteredItems.length ? (prev + 1) % allFilteredItems.length : 0));
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex((prev) => (allFilteredItems.length ? (prev - 1 + allFilteredItems.length) % allFilteredItems.length : 0));
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (allFilteredItems[selectedIndex]) {
                    allFilteredItems[selectedIndex].action();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose, allFilteredItems, selectedIndex]);

    // Scroll active item into view
    useEffect(() => {
        const activeEl = listRef.current?.querySelector(`[data-index="${selectedIndex}"]`);
        if (activeEl) {
            activeEl.scrollIntoView({ block: 'nearest' });
        }
    }, [selectedIndex]);

    if (!isOpen) return null;

    let runningIndex = 0;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Command Menu"
            className="cmd-backdrop"
            onClick={onClose}
        >
            <div
                className="cmd-modal"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Search Input Bar */}
                <div className="cmd-header">
                    <Search
                        className="shrink-0 transition-colors duration-200"
                        style={{
                            width: 17,
                            height: 17,
                            color: query ? 'inherit' : 'var(--muted-foreground, #71717a)'
                        }}
                    />
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t('cmd_placeholder')}
                        className="cmd-input"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery('')}
                            className="p-1 rounded-md text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                            title="Temizle"
                        >
                            <X style={{ width: 14, height: 14 }} />
                        </button>
                    )}
                    <kbd className="hidden sm:inline-flex">ESC</kbd>
                </div>

                {/* Items List */}
                <div ref={listRef} className="cmd-body">
                    {allFilteredItems.length === 0 ? (
                        <div className="cmd-empty">
                            <SearchX style={{ width: 32, height: 32 }} className="text-neutral-400 dark:text-neutral-600 mb-2 stroke-[1.5]" />
                            <div className="cmd-empty-title">
                                {t('cmd_no_results')}
                            </div>
                            <div className="cmd-empty-sub">
                                {t('cmd_no_results_sub')}
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Group: Pages */}
                            {filteredPages.length > 0 && (
                                <div className="cmd-group">
                                    <div className="cmd-group-label">
                                        {t('cmd_group_pages')}
                                    </div>
                                    {filteredPages.map((item) => {
                                        const currentIndex = runningIndex++;
                                        const isSelected = selectedIndex === currentIndex;
                                        return (
                                            <div
                                                key={item.id}
                                                data-index={currentIndex}
                                                onClick={item.action}
                                                onMouseEnter={() => setSelectedIndex(currentIndex)}
                                                className={`cmd-item ${isSelected ? 'active' : ''}`}
                                            >
                                                <div className="cmd-item-left">
                                                    <span className="cmd-item-icon">
                                                        {item.icon}
                                                    </span>
                                                    <span className="cmd-item-title">
                                                        {item.title}
                                                    </span>
                                                    {item.subtitle && (
                                                        <span className="cmd-item-subtitle hidden sm:inline">
                                                            {item.subtitle}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="cmd-item-right">
                                                    {item.badge && (
                                                        <span className="cmd-badge">
                                                            {item.badge}
                                                        </span>
                                                    )}
                                                    <ArrowRight className="cmd-item-arrow" style={{ width: 14, height: 14 }} />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {/* Group: Projects */}
                            {filteredProjects.length > 0 && (
                                <div className="cmd-group">
                                    <div className="cmd-group-label">
                                        {t('cmd_group_projects')}
                                    </div>
                                    {filteredProjects.map((item) => {
                                        const currentIndex = runningIndex++;
                                        const isSelected = selectedIndex === currentIndex;
                                        return (
                                            <div
                                                key={item.id}
                                                data-index={currentIndex}
                                                onClick={item.action}
                                                onMouseEnter={() => setSelectedIndex(currentIndex)}
                                                className={`cmd-item ${isSelected ? 'active' : ''}`}
                                            >
                                                <div className="cmd-item-left">
                                                    <span className="cmd-item-icon">
                                                        {item.icon}
                                                    </span>
                                                    <span className="cmd-item-title">
                                                        {item.title}
                                                    </span>
                                                    {item.subtitle && (
                                                        <span className="cmd-item-subtitle hidden sm:inline">
                                                            · {item.subtitle}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="cmd-item-right">
                                                    {item.badge && (
                                                        <span className="cmd-badge">
                                                            {item.badge}
                                                        </span>
                                                    )}
                                                    <ExternalLink className="cmd-item-arrow" style={{ width: 14, height: 14 }} />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {/* Group: Quick Actions */}
                            {filteredActions.length > 0 && (
                                <div className="cmd-group">
                                    <div className="cmd-group-label">
                                        {t('cmd_group_actions')}
                                    </div>
                                    {filteredActions.map((item) => {
                                        const currentIndex = runningIndex++;
                                        const isSelected = selectedIndex === currentIndex;
                                        return (
                                            <div
                                                key={item.id}
                                                data-index={currentIndex}
                                                onClick={item.action}
                                                onMouseEnter={() => setSelectedIndex(currentIndex)}
                                                className={`cmd-item ${isSelected ? 'active' : ''}`}
                                            >
                                                <div className="cmd-item-left">
                                                    <span className="cmd-item-icon">
                                                        {item.icon}
                                                    </span>
                                                    <span className="cmd-item-title">
                                                        {item.title}
                                                    </span>
                                                    {item.subtitle && (
                                                        <span className="cmd-item-subtitle hidden sm:inline">
                                                            {item.subtitle}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="cmd-item-right">
                                                    {item.badge && (
                                                        <span className="cmd-badge capitalize">
                                                            {item.badge}
                                                        </span>
                                                    )}
                                                    <CornerDownLeft className="cmd-item-arrow" style={{ width: 14, height: 14 }} />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </>
                    )}
                </div>

                {/* Minimalist Bottom Status / Shortcuts Bar */}
                <div className="cmd-footer">
                    <div className="cmd-footer-shortcuts">
                        <span className="inline-flex items-center gap-1">
                            <kbd>↑↓</kbd>
                            <span>{t('cmd_hint_navigate')}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <kbd>↵</kbd>
                            <span>{t('cmd_hint_select')}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <kbd>esc</kbd>
                            <span>{t('cmd_hint_close')}</span>
                        </span>
                    </div>
                    <div className="hidden sm:block font-mono text-[10px] opacity-70">
                        {allFilteredItems.length} {language === 'tr' ? 'sonuç' : 'results'}
                    </div>
                </div>
            </div>
        </div>
    );
};

