import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const INTERACTIVE_SELECTOR = [
    'a',
    'button',
    'select',
    'label',
    'input[type="button"]',
    'input[type="submit"]',
    'input[type="checkbox"]',
    'input[type="radio"]',
    '[role="button"]',
    '[role="switch"]',
    '[role="link"]',
    '.cursor-pointer',
    '.cmd-item',
    '.project-card-zoomable',
    '.pm-hero',
].join(', ');

const CURSOR_POS_KEY = 'custom_cursor_last_pos';
const HTML_ACTIVE_CLASS = 'has-custom-cursor';

const FollowerCursorInner: React.FC = () => {
    const cursorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mql = window.matchMedia('(hover: hover) and (pointer: fine)');
        const rootEl = document.documentElement;

        let isDesktop = mql.matches;
        let mouseX = -9999;
        let mouseY = -9999;
        let isVisible = false;
        let isPointer = false;
        let isPressed = false;
        let animId = 0;

        const savePosition = () => {
            if (!isVisible || mouseX < 0 || mouseY < 0) return;
            try {
                sessionStorage.setItem(CURSOR_POS_KEY, JSON.stringify({ x: mouseX, y: mouseY }));
            } catch {
                // ignore storage errors
            }
        };

        const setNativeSuppressed = (suppressed: boolean) => {
            if (suppressed) {
                if (!rootEl.classList.contains(HTML_ACTIVE_CLASS)) {
                    rootEl.classList.add(HTML_ACTIVE_CLASS);
                }
            } else if (rootEl.classList.contains(HTML_ACTIVE_CLASS)) {
                rootEl.classList.remove(HTML_ACTIVE_CLASS);
            }
        };

        const syncAttributes = () => {
            const node = cursorRef.current;
            if (!node) return;
            node.dataset.state = isPointer ? 'pointer' : 'default';
            node.dataset.pressed = isPressed ? 'true' : 'false';
        };

        const applyVisual = () => {
            const node = cursorRef.current;
            if (!node) {
                setNativeSuppressed(false);
                return;
            }
            const shouldShow = isDesktop && isVisible && mouseX > -1000 && mouseY > -1000;
            if (shouldShow) {
                node.style.transform = `translate3d(${mouseX.toFixed(1)}px, ${mouseY.toFixed(1)}px, 0)`;
                if (node.style.opacity !== '1') {
                    node.style.opacity = '1';
                }
                setNativeSuppressed(true);
            } else {
                if (node.style.opacity !== '0') {
                    node.style.opacity = '0';
                }
                setNativeSuppressed(false);
            }
        };

        const checkInteractive = (target: EventTarget | null) => {
            const el = target as HTMLElement | null;
            if (!el || typeof el.closest !== 'function') {
                isPointer = false;
            } else {
                isPointer = !!el.closest(INTERACTIVE_SELECTOR);
            }
            syncAttributes();
        };

        const hideCursor = () => {
            isVisible = false;
            isPointer = false;
            isPressed = false;
            syncAttributes();
            applyVisual();
        };

        const revealAt = (x: number, y: number, target?: EventTarget | null) => {
            if (!isDesktop) return;
            if (!Number.isFinite(x) || !Number.isFinite(y)) return;
            if (x < -10 || y < -10 || x > window.innerWidth + 10 || y > window.innerHeight + 10) return;

            mouseX = x;
            mouseY = y;
            isVisible = true;
            applyVisual();

            if (target) {
                checkInteractive(target);
            } else {
                const elUnder = document.elementFromPoint(x, y);
                if (elUnder) checkInteractive(elUnder);
            }
        };

        // Restore last cursor position across F5 refreshes on desktop
        if (isDesktop) {
            try {
                const saved = sessionStorage.getItem(CURSOR_POS_KEY);
                if (saved) {
                    const parsed = JSON.parse(saved);
                    if (
                        typeof parsed?.x === 'number' &&
                        typeof parsed?.y === 'number' &&
                        parsed.x >= 0 &&
                        parsed.y >= 0 &&
                        parsed.x <= window.innerWidth &&
                        parsed.y <= window.innerHeight
                    ) {
                        revealAt(parsed.x, parsed.y);
                    }
                }
            } catch {
                // ignore storage errors
            }
        }

        const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType === 'touch') {
                hideCursor();
                return;
            }
            if (!isDesktop && e.pointerType === 'mouse') {
                isDesktop = true;
            }
            revealAt(e.clientX, e.clientY, e.target);
        };

        const onMouseMove = (e: MouseEvent) => {
            revealAt(e.clientX, e.clientY, e.target);
        };

        const onMouseOver = (e: MouseEvent) => {
            if (!isDesktop) return;
            if (!isVisible && (e.clientX > 0 || e.clientY > 0)) {
                revealAt(e.clientX, e.clientY, e.target);
            } else if (isVisible) {
                checkInteractive(e.target);
            }
        };

        const onWheel = (e: WheelEvent) => {
            if (!isDesktop) return;
            if (e.clientX > 0 || e.clientY > 0) {
                revealAt(e.clientX, e.clientY);
            }
        };

        const onPointerDown = (e: PointerEvent) => {
            if (e.pointerType === 'touch') {
                hideCursor();
                return;
            }
            isPressed = true;
            revealAt(e.clientX, e.clientY, e.target);
            savePosition();
        };

        const onPointerUp = () => {
            isPressed = false;
            syncAttributes();
        };

        const onDocumentMouseOut = (e: MouseEvent) => {
            // Only hide when the pointer actually leaves the browser viewport
            if (e.relatedTarget === null) {
                hideCursor();
            }
        };

        const onDocumentMouseEnter = (e: MouseEvent) => {
            if (e.clientX > 0 || e.clientY > 0) {
                revealAt(e.clientX, e.clientY, e.target);
            }
        };

        const onWindowBlur = () => {
            hideCursor();
        };

        const onVisibilityChange = () => {
            if (document.hidden) {
                savePosition();
                hideCursor();
            }
        };

        const onMediaChange = (e: MediaQueryListEvent) => {
            isDesktop = e.matches;
            if (!isDesktop) {
                hideCursor();
            } else {
                applyVisual();
            }
        };

        const renderLoop = () => {
            applyVisual();
            animId = requestAnimationFrame(renderLoop);
        };

        // Use capture phase so modal/backdrop stopPropagation can never block cursor updates
        window.addEventListener('pointermove', onPointerMove, { passive: true, capture: true });
        window.addEventListener('mousemove', onMouseMove, { passive: true, capture: true });
        window.addEventListener('pointerdown', onPointerDown, { passive: true, capture: true });
        window.addEventListener('pointerup', onPointerUp, { passive: true, capture: true });
        window.addEventListener('wheel', onWheel, { passive: true, capture: true });
        document.addEventListener('mouseover', onMouseOver, { passive: true, capture: true });
        document.addEventListener('mouseout', onDocumentMouseOut);
        document.documentElement.addEventListener('mouseenter', onDocumentMouseEnter);
        window.addEventListener('blur', onWindowBlur);
        document.addEventListener('visibilitychange', onVisibilityChange);
        window.addEventListener('beforeunload', savePosition);
        window.addEventListener('pagehide', savePosition);
        mql.addEventListener('change', onMediaChange);

        animId = requestAnimationFrame(renderLoop);

        return () => {
            window.removeEventListener('pointermove', onPointerMove, true);
            window.removeEventListener('mousemove', onMouseMove, true);
            window.removeEventListener('pointerdown', onPointerDown, true);
            window.removeEventListener('pointerup', onPointerUp, true);
            window.removeEventListener('wheel', onWheel, true);
            document.removeEventListener('mouseover', onMouseOver, true);
            document.removeEventListener('mouseout', onDocumentMouseOut);
            document.documentElement.removeEventListener('mouseenter', onDocumentMouseEnter);
            window.removeEventListener('blur', onWindowBlur);
            document.removeEventListener('visibilitychange', onVisibilityChange);
            window.removeEventListener('beforeunload', savePosition);
            window.removeEventListener('pagehide', savePosition);
            mql.removeEventListener('change', onMediaChange);
            cancelAnimationFrame(animId);
            setNativeSuppressed(false);
        };
    }, []);

    if (typeof document === 'undefined') {
        return null;
    }

    return createPortal(
        <div
            id="cursor-container"
            aria-hidden="true"
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 2147483647,
                pointerEvents: 'none',
                overflow: 'visible',
            }}
        >
            <div
                ref={cursorRef}
                className="custom-cursor-root"
                data-state="default"
                data-pressed="false"
            >
                {/* Original Sharp Arrow Cursor */}
                <svg
                    className="custom-cursor-icon custom-cursor-idle"
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    fill="none"
                >
                    <path
                        d="M5 3 L23 14 L14 16 L11 24 Z"
                        fill="var(--foreground)"
                        stroke="var(--background)"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                    />
                </svg>

                {/* Authentic macOS / Apple Pointing Hand Cursor */}
                <svg
                    className="custom-cursor-icon custom-cursor-active"
                    width="30"
                    height="30"
                    viewBox="0 0 257 257"
                    fill="none"
                >
                    <path
                        d="M81.0183 180.026C77.6138 175.993 73.4782 167.747 66.1179 157.738C61.9463 152.076 51.6011 141.415 48.5203 136C45.8471 131.214 46.1348 129.069 46.7702 125.103C47.897 118.048 55.6169 112.555 63.8523 113.296C70.0737 113.847 75.3482 117.7 80.0953 121.34C86.5499 126.275 89.6466 134.286 93.087 141.647C93.8232 143.222 94.2708 143.773 94 142C93.1537 136.459 83.6081 86.5647 83.5009 86.0046L83.495 85.9739L78.7682 61.3943C77.1058 52.7503 80.7622 42.5647 89.5 41.4999C98.1629 40.4443 106.163 46.1267 108.449 54.549L113.464 73.0246C113.821 74.3406 114.109 75.6552 114.333 77.0004C115.57 84.443 119.843 110.194 119.996 111.929C119.97 110.998 119.827 103.622 119.701 97.0462C119.575 90.4682 123.421 85.5 130 85.5C146 85.5 152.62 94.02 152.62 98.5C152.62 92 161.371 87.4611 167 87.4611C175.32 87.4611 181.08 89.468 183 94.5C184.92 99.5319 185.899 113.5 186 114C186.298 115.47 186.93 106.506 191 103C197.838 97.1093 208.5 100.5 209.881 111C210.271 113.967 210.36 119.705 210.36 124.647C210.36 130.455 210.216 133.949 209.881 138.151C209.509 142.644 208.478 152.8 206.98 157.72C205.966 161.045 202.645 168.456 199.331 173.039C199.22 173.193 199.113 173.336 199 173.489C197.587 175.404 187.496 189.232 186.192 195.112C184.778 201.426 185.245 201.471 184.969 205.953C184.778 209.048 185.547 212.822 186.038 214.851C186.224 215.62 185.709 216.394 184.922 216.472C182.015 216.763 175.549 217.291 171.627 216.704C166.94 215.996 166.893 208.615 165.395 205.942C163.333 202.257 157.368 201.089 155.654 203.807C152.957 208.11 147.155 215.827 143.055 216.311C135.36 217.217 119.716 216.703 106.964 216.552C106.164 216.542 105.558 215.811 105.658 215.017C106.063 211.79 106.53 204.298 102.705 201.28C99.0493 198.37 94.7559 193.472 90.9918 190.372L81.0183 180.026Z"
                        fill="#ffffff"
                        stroke="#09090b"
                        strokeWidth="12"
                        strokeLinejoin="round"
                    />
                    <path d="M175 183L175 145" stroke="#09090b" strokeWidth="10" strokeLinecap="round" />
                    <path d="M152 182.899V144.92" stroke="#09090b" strokeWidth="10" strokeLinecap="round" />
                    <path d="M128.7 143.92V181.899" stroke="#09090b" strokeWidth="10" strokeLinecap="round" />
                </svg>
            </div>
        </div>,
        document.body
    );
};

export const FollowerCursor = React.memo(FollowerCursorInner);
