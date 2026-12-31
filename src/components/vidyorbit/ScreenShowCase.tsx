"use client";

import Image from "next/image";
import { useState } from "react";

type Shot = { label: string; src: string };

/** One large stage, numbered tabs underneath. */
export function ScreenShowcase({ shots }: { shots: Shot[] }) {
    const [active, setActive] = useState(0);
    const shot = shots[active];

    return (
        <div className="mt-10">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-2 sm:p-4">
                <div className="relative aspect-[2880/1570] w-full overflow-hidden rounded-xl bg-canopux-graphite">
                    {shot.src ? (
                        <a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${shot.label} full size`}>
                            <Image
                                key={shot.src}
                                src={shot.src}
                                alt={`Vidyorbit ${shot.label}`}
                                fill

                                sizes="(max-width: 1152px) 100vw, 1100px"
                                className="animate-fade-rise object-contain"
                            />
                        </a>
                    ) : (
                        <p className="eyebrow absolute inset-0 flex items-center justify-center px-4 text-center">
                            Screenshot: {shot.label}
                        </p>
                    )}
                </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-x-3 md:grid-cols-4">
                {shots.map((item, i) => (
                    <button
                        key={item.label}
                        type="button"
                        aria-pressed={i === active}
                        onClick={() => setActive(i)}
                        className={`border-t-2 py-4 text-left transition-colors ${i === active
                            ? "border-canopux-signal text-white"
                            : "border-canopux-line text-canopux-silver hover:text-white"
                            }`}
                    >
                        <span className="block font-mono text-[11px]">0{i + 1}</span>
                        <span className="mt-1 block font-display text-sm font-semibold sm:text-base">{item.label}</span>
                    </button>
                ))}
                <a
                    href="https://vidyorbit.canopux.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eyebrow mt-4 block py-3 hover:text-white"
                >
                    + Many more screens inside Vidyorbit ↗
                </a>
            </div>
        </div>
    );
}