"use client";

import { useState } from "react";

/** Turns a YouTube or Drive share link into an embeddable one. */
function toEmbed(url: string) {
    const youtube = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
    if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1`;
    const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
    if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
    return null;
}

export function VideoCard({ title, url }: { title: string; url: string }) {
    const [playing, setPlaying] = useState(false);
    const embed = toEmbed(url);
    const isCloudinary = url.includes("res.cloudinary.com") && url.includes("/video/upload/");
    const file = url.split("?")[0].replace(/\.\w+$/, "");
    const videoSrc = file.replace("/video/upload/", "/video/upload/q_auto/") + ".mp4";
    const poster = file.replace("/video/upload/", "/video/upload/so_1,q_auto/") + ".jpg";

    return (
        <figure>
            <div className="relative aspect-video overflow-hidden border border-canopux-line bg-canopux-graphite">
                {isCloudinary ? (
                    <video
                        src={videoSrc}
                        poster={poster}
                        controls
                        playsInline
                        preload="none"
                        aria-label={title}
                        className="absolute inset-0 h-full w-full object-contain"
                    />
                ) : playing && embed ? (
                    <iframe
                        src={embed}
                        title={title}
                        allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full"
                    />
                ) : embed ? (
                    <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        className="eyebrow absolute inset-0 flex items-center justify-center hover:bg-white/5"
                    >
                        ▶ Play video
                    </button>
                ) : url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="eyebrow absolute inset-0 flex items-center justify-center">
                        Watch video ↗
                    </a>
                ) : (
                    <p className="eyebrow absolute inset-0 flex items-center justify-center">Video coming soon</p>
                )}
            </div>
            <figcaption className="mt-3 text-body-sm text-canopux-silver">{title}</figcaption>
        </figure>
    );
}