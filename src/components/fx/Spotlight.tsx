"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";

type SpotlightProps = {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
};

export function Spotlight({ children, className = "", tone = "dark" }: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || event.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--sy", `${event.clientY - rect.top}px`);
  };

  const glow =
    tone === "dark"
      ? "radial-gradient(420px circle at var(--sx) var(--sy), rgba(59,130,246,0.16), transparent 45%)"
      : "radial-gradient(420px circle at var(--sx) var(--sy), rgba(59,130,246,0.12), transparent 45%)";
  const ring =
    tone === "dark"
      ? "radial-gradient(260px circle at var(--sx) var(--sy), rgba(255,255,255,0.45), transparent 60%)"
      : "radial-gradient(260px circle at var(--sx) var(--sy), rgba(59,130,246,0.55), transparent 60%)";

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={`group/spot relative isolate h-full rounded-3xl [--sx:50%] [--sy:-20%] ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px -z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: ring,
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background: glow }}
      />
      {children}
    </div>
  );
}
