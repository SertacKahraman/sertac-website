import React, { useEffect, useRef } from 'react';

export const DotCanvas: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const canvas = canvasRef.current;
        if (!container || !canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let dots: Array<{ ox: number; oy: number; x: number; y: number; vx: number; vy: number; glow: number }> = [];
        let ripples: Array<{ x: number; y: number; time: number }> = [];
        let mouse = { x: -9999, y: -9999, inside: false };
        let width = 0;
        let height = 0;
        let time = 0;
        let animId: number;

        const getDotColor = () => ({ r: 175, g: 180, b: 190 });

        const resize = () => {
            const rect = container.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            canvas.width = Math.max(1, Math.round(width * dpr));
            canvas.height = Math.max(1, Math.round(height * dpr));
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            dots = [];
            const spacing = 10;
            const cols = Math.floor(width / spacing);
            const rows = Math.floor(height / spacing);
            const startX = (width - (cols - 1) * spacing) / 2;
            const startY = (height - (rows - 1) * spacing) / 2;

            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const ox = startX + c * spacing;
                    const oy = startY + r * spacing;
                    dots.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0, glow: 0 });
                }
            }
        };

        let lastTime = performance.now();
        const animate = (now: number) => {
            const dt = Math.min(0.05, (now - lastTime) / 1000);
            lastTime = now;
            time += dt;

            ctx.clearRect(0, 0, width + 10, height + 10);
            const color = getDotColor();
            const damping = Math.pow(0.85, 60 * dt);

            for (let i = ripples.length - 1; i >= 0; i--) {
                ripples[i].time += dt;
                if (ripples[i].time > 1.7) ripples.splice(i, 1);
            }

            for (let i = 0; i < dots.length; i++) {
                const dot = dots[i];
                let fx = 0;
                let fy = 0;
                let targetGlow = 0;

                if (mouse.inside) {
                    const dx = dot.ox - mouse.x;
                    const dy = dot.oy - mouse.y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < 13000) {
                        const dist = Math.sqrt(distSq) || 1;
                        const factor = (1 - dist / 114) * 38;
                        fx += (dx / dist) * factor;
                        fy += (dy / dist) * factor;
                        targetGlow = 1 - dist / 114;
                    }
                }

                for (let r = 0; r < ripples.length; r++) {
                    const rip = ripples[r];
                    const dx = dot.ox - rip.x;
                    const dy = dot.oy - rip.y;
                    const dist = Math.sqrt(dx * dx + dy * dy) || 1;
                    const diff = Math.abs(dist - 220 * rip.time);
                    if (diff < 34) {
                        const intensity = (1 - diff / 34) * (1 - rip.time / 1.7);
                        targetGlow = Math.max(targetGlow, intensity);
                        fx += (dx / dist) * intensity * 20;
                        fy += (dy / dist) * intensity * 20;
                    }
                }

                fx += (dot.ox - dot.x) * 7.5;
                fy += (dot.oy - dot.y) * 7.5;

                dot.vx = (dot.vx + fx * dt) * damping;
                dot.vy = (dot.vy + fy * dt) * damping;
                dot.x += dot.vx * dt * 60;
                dot.y += dot.vy * dt * 60;

                const maxDisp = 6.5;
                const cdx = dot.x - dot.ox;
                const cdy = dot.y - dot.oy;
                const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
                if (cdist > maxDisp) {
                    dot.x = dot.ox + (cdx / cdist) * maxDisp;
                    dot.y = dot.oy + (cdy / cdist) * maxDisp;
                    dot.vx *= 0.6;
                    dot.vy *= 0.6;
                }

                dot.glow += (targetGlow - dot.glow) * (1 - Math.pow(0.85, 60 * dt));

                const wave = (Math.sin(0.8 * time + 0.015 * dot.ox + 0.02 * dot.oy) + 1) * 0.05;
                const alpha = Math.min(0.82, 0.32 + wave + 0.42 * dot.glow);
                const radius = 1.3 + dot.glow * 0.5;

                ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
                ctx.beginPath();
                ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
                ctx.fill();
            }

            animId = requestAnimationFrame(animate);
        };

        const handlePointerMove = (e: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
            mouse.inside = true;
        };

        const handlePointerDown = (e: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            const px = e.clientX - rect.left;
            const py = e.clientY - rect.top;
            ripples.push({ x: px, y: py, time: 0 });
        };

        const handlePointerLeave = () => {
            mouse.inside = false;
        };

        resize();
        window.addEventListener('resize', resize);
        container.addEventListener('pointermove', handlePointerMove, { passive: true });
        container.addEventListener('pointerdown', handlePointerDown, { passive: true });
        container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
        animId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('resize', resize);
            container.removeEventListener('pointermove', handlePointerMove);
            container.removeEventListener('pointerdown', handlePointerDown);
            container.removeEventListener('pointerleave', handlePointerLeave);
            cancelAnimationFrame(animId);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="screen-line-bottom h-24 w-full sm:h-32 relative overflow-hidden select-none cursor-crosshair"
            aria-hidden="true"
        >
            <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
        </div>
    );
};
