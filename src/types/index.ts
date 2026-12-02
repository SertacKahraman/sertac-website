export type Language = 'tr' | 'en';

export interface Project {
    id: string;
    title: string;
    descKey: string;
    status: {
        tr: string;
        en: string;
    };
    bgClass: string;
    liveUrl?: string;
    githubUrl?: string;
    storeUrl?: string;
    playStoreUrl?: string;
    legalUrl?: string;
    isPrivate?: boolean;
    isAvatar?: boolean;
    featured?: boolean;
    type: 'mobile-multi' | 'desktop';
    images: string[];
    tech: string[];
}
