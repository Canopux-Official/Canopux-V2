"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/** Auto-changing screenshots. The frame takes the shape of your image. */
export function ScreenSlider({ shots }: { shots: { label: string; src: string }[] }) {
    const slides = shots.filter((shot) => shot.src);
    const [active, setActive] = useState(0);

    useEffect(() => {
        if (slides.length < 2) return;
        const timer = window.setTimeout(() => setActive((active + 1) % slides.length), 3500);
        return () => window.clearTimeout(timer);
    }, [active, slides.length]);

    return (
        <div>
            <div
                className="relative aspect-[2880/1570] w-full overflow-hidden rounded-xl border border-white/10 bg-canopux-graphite"
            >
                {slides.length === 0 ? (
                    <p className="eyebrow absolute inset-0 flex items-center justify-center">Screenshots coming soon</p>
                ) : (
                    slides.map((shot, i) => (
                        <Image
                            key={shot.label}
                            src={shot.src}
                            alt={`Vidyorbit ${shot.label}`}
                            fill
                            sizes="(max-width: 1152px) 100vw, 1100px"
                            className={`object-contain transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
                        />
                    ))
                )}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-2">
                {slides.map((shot, i) => (
                    <button key={shot.label} type="button" aria-label={`Show ${shot.label}`} onClick={() => setActive(i)} className="py-3">
                        <span className={`block h-0.5 w-8 ${i === active ? "bg-white" : "bg-white/25"}`} />
                    </button>
                ))}
                <p className="eyebrow ml-2">{slides[active]?.label}</p>
            </div>
        </div>
    );
}