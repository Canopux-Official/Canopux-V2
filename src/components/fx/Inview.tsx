"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export function InView({ children, className = "", style, decorative = true }: { children: ReactNode; className?: string; style?: CSSProperties; decorative?: boolean }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => el.setAttribute("data-paused", entry.isIntersecting ? "false" : "true"),
            { rootMargin: "120px" },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} aria-hidden={decorative || undefined} className={className} style={style}>
            {children}
        </div>
    );
}