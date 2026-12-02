import React, { useState, useEffect, Suspense, lazy } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SoundProvider } from './context/SoundContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';

const ProjectsPage = lazy(() =>
    import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ContactPage = lazy(() =>
    import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

export const AppContent: React.FC = () => {
    const { language } = useLanguage();
    const [currentPath, setCurrentPath] = useState<string>(() => {
        if (typeof window !== 'undefined') {
            const p = window.location.pathname;
            if (p.startsWith('/projects')) return '/projects';
            if (p.startsWith('/contact')) return '/contact';
        }
        return '/';
    });

    useEffect(() => {
        const handlePopState = () => {
            const p = window.location.pathname;
            if (p.startsWith('/projects')) setCurrentPath('/projects');
            else if (p.startsWith('/contact')) setCurrentPath('/contact');
            else setCurrentPath('/');
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    // Dynamic localized document title & canonical URL per route
    useEffect(() => {
        if (currentPath === '/projects') {
            document.title = language === 'tr' ? 'Projeler | Sertaç Kahraman' : 'Projects | Sertaç Kahraman';
        } else if (currentPath === '/contact') {
            document.title = language === 'tr' ? 'İletişim | Sertaç Kahraman' : 'Contact | Sertaç Kahraman';
        } else {
            document.title = language === 'tr'
                ? 'Sertaç Kahraman | Yazılım Geliştirici'
                : 'Sertaç Kahraman | Software Developer';
        }

        const canonical = document.querySelector('link[rel="canonical"]');
        if (canonical) {
            const url = currentPath === '/'
                ? 'https://www.sertackahraman.com/'
                : `https://www.sertackahraman.com${currentPath}`;
            canonical.setAttribute('href', url);
        }
    }, [currentPath, language]);

    const navigate = (path: string) => {
        setCurrentPath(path);
        try {
            window.history.pushState(null, '', path);
        } catch {
            // ignore history errors
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <Layout currentPath={currentPath} onNavigate={navigate}>
            {currentPath === '/' ? (
                <HomePage onNavigate={navigate} />
            ) : (
                <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
                    {currentPath === '/projects' && <ProjectsPage onNavigate={navigate} />}
                    {currentPath === '/contact' && <ContactPage onNavigate={navigate} />}
                </Suspense>
            )}
        </Layout>
    );
};

export const App: React.FC = () => {
    return (
        <LanguageProvider>
            <SoundProvider>
                <AppContent />
            </SoundProvider>
        </LanguageProvider>
    );
};

export default App;
