"use client";

import { useEffect, useRef, useState } from "react";

type Video = { title: string; url: string };

function parse(url: string) {
    const yt = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
    if (yt) return { type: "frame", src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&mute=1&playsinline=1` };
    const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
    if (drive) return { type: "frame", src: `https://drive.google.com/file/d/${drive[1]}/preview` };
    if (url.includes("res.cloudinary.com") && url.includes("/video/upload/")) {
        const file = url.split("?")[0].replace(/\.\w+$/, "");
        return { type: "video", src: file.replace("/video/upload/", "/video/upload/q_auto/") + ".mp4" };
    }
    return { type: url ? "video" : "none", src: url };
}

/** Playlist on the left, large auto-playing screen on the right. */
export function VideoShowcase({ videos }: { videos: Video[] }) {
    const [active, setActive] = useState(0);
    const [visible, setVisible] = useState(false);
    const stage = useRef<HTMLDivElement>(null);
    const player = useRef<HTMLVideoElement>(null);
    const video = videos[active];
    const media = parse(video.url);

    // Play only while the screen is in view (saves mobile data).
    useEffect(() => {
        if (!stage.current) return;
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
        observer.observe(stage.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const el = player.current;
        if (!el) return;
        if (visible) el.play().catch(() => { });
        else el.pause();
    }, [visible, active]);

    return (
        <div className="mt-10 grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-6">
            <div
                ref={stage}
                className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-canopux-graphite lg:order-2"
            >
                {media.type === "video" ? (
                    <video
                        key={media.src}
                        ref={player}
                        src={media.src}
                        muted
                        controls
                        playsInline
                        preload="metadata"
                        onEnded={() => setActive((active + 1) % videos.length)}
                        className="absolute inset-0 h-full w-full object-contain"
                    />
                ) : media.type === "frame" && visible ? (
                    <iframe
                        key={media.src}
                        src={media.src}
                        title={video.title}
                        allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full"
                    />
                ) : (
                    <p className="eyebrow absolute inset-0 flex items-center justify-center">
                        {media.type === "none" ? "Video coming soon" : video.title}
                    </p>
                )}
            </div>

            <ol className="flex gap-2 overflow-x-auto lg:order-1 lg:flex-col lg:overflow-visible">
                {videos.map((item, i) => (
                    <li key={item.title} className="shrink-0 lg:shrink">
                        <button
                            type="button"
                            aria-pressed={i === active}
                            onClick={() => setActive(i)}
                            className={`w-44 rounded-lg border p-4 text-left transition-colors lg:w-full ${i === active
                                ? "border-white bg-white text-black"
                                : "border-canopux-line text-canopux-silver hover:border-white/40 hover:text-white"
                                }`}
                        >
                            <span className="block font-mono text-[11px]">0{i + 1}</span>
                            <span className="mt-1 block text-sm font-semibold">{item.title}</span>
                        </button>
                    </li>
                ))}
            </ol>
        </div>
    );
}