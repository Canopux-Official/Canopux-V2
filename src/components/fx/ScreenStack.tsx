"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { InView } from "@/components/fx/InView";

type Screen = { src: string; alt: string };

export function ScreenStack({ screens, className = "" }: { screens: Screen[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--ry", `${-22 + px * 14}deg`);
    el.style.setProperty("--rx", `${14 - py * 10}deg`);
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "-22deg");
    el.style.setProperty("--rx", "14deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`relative aspect-[4/3] select-none [--rx:14deg] [--ry:-22deg] ${className}`}
    >
      <InView decorative={false} className="absolute inset-0">
      <div className="absolute inset-0 animate-float [perspective:1600px]">
        <div
          className="absolute inset-0 transition-transform duration-500 ease-out [transform-style:preserve-3d]"
          style={{ transform: "rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(3deg)" }}
        >
          {screens.map((screen, index) => {
            return (
              <div
                key={screen.src}
                className="absolute bottom-[4%] left-0 right-[18%] top-[26%] overflow-hidden rounded-xl border border-white/15 bg-black shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
                style={{
                  transform: `translate3d(${index * 10}%, ${index * -15}%, ${index * -110}px)`,
                  filter: `brightness(${1 - index * 0.25})`,
                }}
              >
                <div className="flex h-5 items-center gap-1.5 border-b border-white/10 bg-[#111] px-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                </div>
                <div className="relative h-[calc(100%-1.25rem)]">
                  <Image src={screen.src} alt={screen.alt} fill sizes="(max-width: 1024px) 80vw, 40vw" className="object-cover object-top" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </InView>
      <div className="absolute inset-x-[10%] bottom-0 h-10 rounded-[50%] bg-black/70 blur-2xl" />
    </div>
  );
}
