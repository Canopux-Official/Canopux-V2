"use client";

import { useEffect, useRef, useState } from "react";

/** Scrolling list on the left, auto-playing screen with pause / play on the right. */
export function VideoShowcase({ videos }: { videos: { title: string; url: string }[] }) {
    const list = videos;
    const menu = useRef<HTMLOListElement>(null);
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [visible, setVisible] = useState(false);
    const player = useRef<HTMLVideoElement>(null);

    const url = list[active]?.url ?? "";
    const src = url.includes("/video/upload/")
        ? url.split("?")[0].replace(/\.\w+$/, "").replace("/video/upload/", "/video/upload/q_auto/") + ".mp4"
        : url;

    // Keep the playing video visible in the list, without moving the page.
    useEffect(() => {
        const box = menu.current;
        const item = box?.children[active] as HTMLElement | undefined;
        if (box && item) box.scrollTo({ top: item.offsetTop, left: item.offsetLeft, behavior: "smooth" });
    }, [active]);

    // Play only while on screen.
    useEffect(() => {
        const el = player.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const el = player.current;
        if (!el) return;
        if (visible && !paused) el.play().catch(() => { });
        else el.pause();
    }, [visible, paused, src]);

    return (
        <div className="mt-10">
            <div className="grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-6">
                <div className="relative min-w-0 lg:order-1">
                    <ol ref={menu} className="slim-scroll pb-2 lg:pb-0 relative flex gap-2 overflow-x-auto lg:absolute lg:inset-0 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:pr-2">
                        {list.map((item, i) => (
                            <li key={item.title} className="w-44 shrink-0 lg:h-[calc((100%-1.5rem)/4)] lg:w-full">
                                <button
                                    type="button"
                                    aria-pressed={i === active}
                                    onClick={() => {
                                        setActive(i);
                                        setPaused(false);
                                    }}
                                    className={`flex h-full w-full flex-col justify-center rounded-lg border px-4 py-3 text-left transition-colors ${i === active
                                        ? "border-white bg-white text-black"
                                        : "border-canopux-line text-canopux-silver hover:border-white/40 hover:text-white"
                                        }`}
                                >
                                    <span className="font-mono text-[11px]">{String(i + 1).padStart(2, "0")}</span>
                                    <span className="mt-1 text-sm font-semibold">{item.title}</span>
                                </button>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-canopux-graphite lg:order-2">
                    <video
                        ref={player}
                        src={src || undefined}
                        muted
                        playsInline
                        preload="metadata"
                        loop={list.length === 1}
                        onEnded={() => setActive((active + 1) % list.length)}
                        aria-label={list[active]?.title}
                        className="h-full w-full object-contain"
                    />
                    {src ? (
                        <button
                            type="button"
                            onClick={() => setPaused(!paused)}
                            aria-label={paused ? "Play video" : "Pause video"}
                            className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white hover:bg-black"
                        >
                            {paused ? "▶" : "❚❚"}
                        </button>
                    ) : (
                        <p className="eyebrow absolute inset-0 flex items-center justify-center">Video coming soon</p>
                    )}
                </div>
            </div>
            <a href="https://vidyorbit.canopux.org/" target="_blank" rel="noopener noreferrer" className="eyebrow mt-3 block py-2 text-right hover:text-white">
                + More
            </a>
        </div>
    );
}