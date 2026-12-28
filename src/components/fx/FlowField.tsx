"use client";

import { useEffect, useRef } from "react";

const SEED = 2023;
const TAU = Math.PI * 2;

function mulberry32(seed: number) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function makeNoise(rand: () => number) {
    const perm = new Uint8Array(512);
    const base = Array.from({ length: 256 }, (_, i) => i);
    for (let i = 255; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [base[i], base[j]] = [base[j], base[i]];
    }
    for (let i = 0; i < 512; i++) perm[i] = base[i & 255];
    const grad = (h: number) => (perm[h] / 255) * 2 - 1;
    const fade = (t: number) => t * t * (3 - 2 * t);
    return (x: number, y: number) => {
        const xi = Math.floor(x) & 255;
        const yi = Math.floor(y) & 255;
        const xf = x - Math.floor(x);
        const yf = y - Math.floor(y);
        const u = fade(xf);
        const v = fade(yf);
        const aa = grad(perm[xi] + yi);
        const ba = grad(perm[xi + 1] + yi);
        const ab = grad(perm[xi] + yi + 1);
        const bb = grad(perm[xi + 1] + yi + 1);
        const top = aa + u * (ba - aa);
        const bottom = ab + u * (bb - ab);
        return top + v * (bottom - top);
    };
}

type Particle = { x: number; y: number; px: number; py: number; life: number; tint: number };

export function FlowField({ className = "" }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const rand = mulberry32(SEED);
        const noise = makeNoise(rand);
        const pointer = { x: -9999, y: -9999 };
        let width = 0;
        let height = 0;
        let particles: Particle[] = [];
        let raf = 0;
        let visible = true;
        let time = 0;

        const spawn = (p: Particle) => {
            p.x = rand() * width;
            p.y = rand() * height;
            p.px = p.x;
            p.py = p.y;
            p.life = 80 + rand() * 220;
            p.tint = rand();
        };

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.round(Math.min(2600, Math.max(600, (width * height) / 520)) * (width < 640 ? 0.55 : 1));
            particles = Array.from({ length: count }, () => {
                const p = { x: 0, y: 0, px: 0, py: 0, life: 0, tint: 0 };
                spawn(p);
                return p;
            });
            ctx.clearRect(0, 0, width, height);
        };

        const step = (draw: boolean) => {
            time += 1;
            const scale = 0.0017;
            const drift = time * 0.0009;
            ctx.globalCompositeOperation = "destination-out";
            ctx.fillStyle = "rgba(0,0,0,0.055)";
            ctx.fillRect(0, 0, width, height);
            ctx.globalCompositeOperation = "source-over";
            ctx.lineWidth = 0.8;

            for (const p of particles) {
                const angle = noise(p.x * scale + drift, p.y * scale - drift * 0.6) * TAU * 1.4 + 0.35;
                let vx = Math.cos(angle) * 1.15;
                let vy = Math.sin(angle) * 1.15;
                const dx = p.x - pointer.x;
                const dy = p.y - pointer.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 220 && dist > 0.01) {
                    const push = (1 - dist / 220) * 2.6;
                    vx += (dx / dist) * push;
                    vy += (dy / dist) * push;
                }
                p.px = p.x;
                p.py = p.y;
                p.x += vx;
                p.y += vy;
                p.life -= 1;

                if (draw) {
                    ctx.strokeStyle =
                        p.tint > 0.86 ? "rgba(255,255,255,0.45)" : p.tint > 0.55 ? "rgba(166,168,172,0.4)" : "rgba(255,255,255,0.3)";
                    ctx.beginPath();
                    ctx.moveTo(p.px, p.py);
                    ctx.lineTo(p.x, p.y);
                    ctx.stroke();
                }

                if (p.life <= 0 || p.x < -10 || p.x > width + 10 || p.y < -10 || p.y > height + 10) spawn(p);
            }
        };

        const loop = () => {
            raf = 0;
            if (!visible || document.hidden) return;
            step(true);
            raf = requestAnimationFrame(loop);
        };

        const start = () => {
            if (!raf && !reduced) raf = requestAnimationFrame(loop);
        };

        resize();
        if (reduced) {
            for (let i = 0; i < 90; i++) step(true);
        } else {
            start();
        }

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) start();
        });
        observer.observe(canvas);

        const onPointer = (event: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            pointer.x = event.clientX - rect.left;
            pointer.y = event.clientY - rect.top;
        };
        const onLeave = () => {
            pointer.x = -9999;
            pointer.y = -9999;
        };
        const onVisibility = () => {
            if (!document.hidden) start();
        };
        let resizeTimer = 0;
        const onResize = () => {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(() => {
                resize();
                if (reduced) for (let i = 0; i < 90; i++) step(true);
            }, 150);
        };

        window.addEventListener("pointermove", onPointer, { passive: true });
        document.addEventListener("pointerleave", onLeave);
        document.addEventListener("visibilitychange", onVisibility);
        window.addEventListener("resize", onResize);

        return () => {
            cancelAnimationFrame(raf);
            observer.disconnect();
            window.clearTimeout(resizeTimer);
            window.removeEventListener("pointermove", onPointer);
            document.removeEventListener("pointerleave", onLeave);
            document.removeEventListener("visibilitychange", onVisibility);
            window.removeEventListener("resize", onResize);
        };
    }, []);

    return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none block h-full w-full ${className}`} />;
}