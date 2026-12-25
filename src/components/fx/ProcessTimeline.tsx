"use client";

import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/content/process";

export function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const ratio = (vh * 0.75 - rect.top) / (rect.height || 1);
      setProgress(Math.max(0, Math.min(1, ratio)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const activeIndex = Math.min(processSteps.length - 1, Math.floor(progress * processSteps.length));

  return (
    <ol ref={ref} className="relative grid gap-5 lg:grid-cols-4 lg:gap-6">
      <span aria-hidden className="absolute left-[19px] top-0 h-full w-px bg-white/10 lg:left-0 lg:top-[19px] lg:h-px lg:w-full" />
      <span
        aria-hidden
        className="absolute left-[19px] top-0 w-px origin-top bg-gradient-to-b from-canopux-signal to-canopux-white lg:hidden"
        style={{ height: `${progress * 100}%` }}
      />
      <span
        aria-hidden
        className="absolute left-0 top-[19px] hidden h-px bg-gradient-to-r from-canopux-signal to-canopux-white lg:block"
        style={{ width: `${progress * 100}%` }}
      />
      {processSteps.map((step, index) => {
        const reached = progress > 0 && index <= activeIndex;
        return (
          <li key={step.title} className="relative pl-14 lg:pl-0 lg:pt-14">
            <span
              className={`absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border font-mono text-[11px] tracking-[0.1em] transition-all duration-500 ${
                reached
                  ? "border-canopux-signal bg-canopux-signal text-canopux-white shadow-[0_0_24px_4px_rgba(59,130,246,0.45)]"
                  : "border-white/20 bg-canopux-black text-canopux-silver"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div
              className={`h-full rounded-2xl border p-6 transition-colors duration-500 ${
                reached ? "border-white/15 bg-white/[0.04]" : "border-white/[0.06] bg-transparent"
              }`}
            >
              <h3 className="font-display text-2xl font-semibold uppercase tracking-[-0.02em] text-canopux-white">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-canopux-silver">{step.summary}</p>
              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                {step.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-canopux-white/80">
                    <span aria-hidden className="h-1 w-1 rounded-full bg-canopux-signal" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
