import React, { createContext, useContext, useEffect, useState } from 'react';

interface SoundContextType {
    soundEnabled: boolean;
    toggleSound: () => void;
    playClick: () => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
        try {
            return localStorage.getItem('ui-sound') !== 'off';
        } catch (e) {
            return true;
        }
    });

    const [audio] = useState(() => {
        if (typeof window !== 'undefined') {
            const a = new Audio('/sounds/click.mp3');
            a.volume = 0.3;
            return a;
        }
        return null;
    });

    const playClick = () => {
        if (!soundEnabled || !audio) return;
        try {
            audio.currentTime = 0;
            audio.play().catch(() => {});
        } catch (e) {}
    };

    const toggleSound = () => {
        setSoundEnabled(prev => {
            const next = !prev;
            try {
                localStorage.setItem('ui-sound', next ? 'on' : 'off');
            } catch (e) {}
            if (next && audio) {
                try {
                    audio.currentTime = 0;
                    audio.play().catch(() => {});
                } catch (e) {}
            }
            return next;
        });
    };

    // Attach global click sound listener to clickable interactive elements
    useEffect(() => {
        const handlePointerDown = (e: PointerEvent) => {
            const target = e.target as HTMLElement | null;
            if (!target) return;
            const clickable = target.closest('a[href], button, summary, [role="button"], [role="switch"], input[type="submit"]');
            if (clickable && !clickable.hasAttribute('disabled')) {
                playClick();
            }
        };

        document.addEventListener('pointerdown', handlePointerDown, true);
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown, true);
        };
    }, [soundEnabled, audio]);

    return (
        <SoundContext.Provider value={{ soundEnabled, toggleSound, playClick }}>
            {children}
        </SoundContext.Provider>
    );
};

export const useSound = () => {
    const context = useContext(SoundContext);
    if (!context) throw new Error('useSound must be used within SoundProvider');
    return context;
};
