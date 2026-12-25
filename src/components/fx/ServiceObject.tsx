import type { ReactNode } from "react";
import { InView } from "@/components/fx/InView";

type BoxProps = {
  size: [number, number, number];
  at?: [number, number, number];
  tone?: "dark" | "light" | "signal" | "glass";
  children?: ReactNode;
};

const tones = {
  dark: { top: "#4a4c52", front: "#26282c", side: "#121316", edge: "rgba(255,255,255,0.16)" },
  light: { top: "#ffffff", front: "#d2d4d8", side: "#84878d", edge: "rgba(255,255,255,0.3)" },
  signal: { top: "#8ab4fb", front: "#3b82f6", side: "#1d4fa8", edge: "rgba(255,255,255,0.25)" },
  glass: { top: "rgba(255,255,255,0.07)", front: "rgba(255,255,255,0.03)", side: "rgba(255,255,255,0.02)", edge: "rgba(255,255,255,0.35)" },
};

function Box({ size: [w, h, d], at: [x, y, z] = [0, 0, 0], tone = "dark", children }: BoxProps) {
  const color = tones[tone];
  const face = (width: number, height: number, turn: string, depth: number, background: string, content?: ReactNode) => (
    <span
      className="absolute block"
      style={{
        width: `${width}em`,
        height: `${height}em`,
        left: `${-width / 2}em`,
        top: `${-height / 2}em`,
        background,
        boxShadow: `inset 0 0 0 1px ${color.edge}`,
        transform: `${turn} translateZ(${depth / 2}em)`,
      }}
    >
      {content}
    </span>
  );
  return (
    <span
      className="absolute left-1/2 top-1/2 block h-0 w-0 transition-transform duration-500 ease-out [transform-style:preserve-3d]"
      style={{ transform: `translate3d(calc(${x}em * var(--spread)), calc(${y}em * var(--spread)), calc(${z}em * var(--spread)))` }}
    >
      {face(w, h, "rotateY(180deg)", d, color.side)}
      {face(d, h, "rotateY(-90deg)", w, color.side)}
      {face(w, d, "rotateX(-90deg)", h, color.side)}
      {face(d, h, "rotateY(90deg)", w, color.side)}
      {face(w, d, "rotateX(90deg)", h, color.top)}
      {face(w, h, "rotateY(0deg)", d, color.front, children)}
    </span>
  );
}

function Lights() {
  return (
    <span className="absolute inset-0 flex items-center gap-[0.3em] px-[0.4em]">
      <span className="h-[0.28em] w-[0.28em] rounded-full bg-canopux-signal" />
      <span className="h-[0.28em] w-[0.28em] rounded-full bg-white/70" />
      <span className="ml-auto h-[0.14em] w-[1.4em] bg-white/25" />
    </span>
  );
}

const objects: Record<string, ReactNode> = {
  "branding-digital-design": (
    <>
      <Box size={[4.4, 0.35, 4.4]} at={[0, 1.4, 0]} />
      <Box size={[4.4, 0.35, 4.4]} at={[0, 0, 0]} tone="signal" />
      <Box size={[4.4, 0.35, 4.4]} at={[0, -1.4, 0]} tone="light" />
    </>
  ),
  "web-mobile-development": (
    <>
      <Box size={[5.4, 3.8, 0.35]} at={[-0.4, -0.2, -0.6]}>
        <span className="absolute inset-x-0 top-0 h-[0.6em] bg-white/20" />
        <span className="absolute left-[0.5em] top-[1.2em] h-[0.4em] w-[2.6em] bg-white/80" />
        <span className="absolute left-[0.5em] top-[1.9em] h-[0.2em] w-[2em] bg-white/35" />
        <span className="absolute left-[0.5em] top-[2.6em] h-[0.55em] w-[1.2em] bg-canopux-signal" />
      </Box>
      <Box size={[1.5, 2.8, 0.3]} at={[1.9, 0.6, 1.2]} tone="light">
        <span className="absolute inset-[0.14em] bg-[#0d0d0f]" />
        <span className="absolute inset-x-[0.35em] top-[0.5em] h-[0.7em] bg-canopux-signal" />
        <span className="absolute inset-x-[0.35em] top-[1.45em] h-[0.16em] bg-white/50" />
      </Box>
    </>
  ),
  "backend-systems-security": (
    <>
      <Box size={[4.4, 1.15, 3.4]} at={[0, 1.4, 0]}><Lights /></Box>
      <Box size={[4.4, 1.15, 3.4]} at={[0, 0, 0]}><Lights /></Box>
      <Box size={[4.4, 1.15, 3.4]} at={[0, -1.4, 0]}><Lights /></Box>
    </>
  ),
  "integrations-automation": (
    <>
      <Box size={[5.4, 0.16, 0.16]} tone="light" />
      <Box size={[0.16, 0.16, 5.4]} tone="light" />
      <Box size={[0.16, 3.6, 0.16]} tone="light" />
      <Box size={[1.7, 1.7, 1.7]} tone="signal" />
      <Box size={[1.1, 1.1, 1.1]} at={[-2.7, 0, 0]} />
      <Box size={[1.1, 1.1, 1.1]} at={[2.7, 0, 0]} />
      <Box size={[1.1, 1.1, 1.1]} at={[0, 0, -2.7]} />
      <Box size={[1.1, 1.1, 1.1]} at={[0, 0, 2.7]} />
      <Box size={[1.1, 1.1, 1.1]} at={[0, -1.9, 0]} tone="light" />
    </>
  ),
  "marketing-analytics-growth": (
    <>
      <Box size={[6, 0.3, 2]} at={[0, 2.05, 0]} />
      <Box size={[0.95, 1, 0.95]} at={[-2.1, 1.4, 0]} />
      <Box size={[0.95, 1.9, 0.95]} at={[-0.7, 0.95, 0]} />
      <Box size={[0.95, 2.8, 0.95]} at={[0.7, 0.5, 0]} tone="light" />
      <Box size={[0.95, 4, 0.95]} at={[2.1, -0.1, 0]} tone="signal" />
    </>
  ),
  "artificial-intelligence": (
    <>
      <Box size={[1.7, 1.7, 1.7]} tone="signal" />
      <Box size={[4, 4, 4]} tone="glass" />
      {[-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => (
        <Box key={`${x}${y}${z}`} size={[0.5, 0.5, 0.5]} at={[x * 2, y * 2, z * 2]} tone="light" />
      ))))}
    </>
  ),
};

const rigid = new Set(["marketing-analytics-growth"]);

export function ServiceObject({ id, className = "", still = false }: { id: string; className?: string; still?: boolean }) {
  const object = objects[id];
  if (!object) return null;
  return (
    <InView
      className={`relative h-[8em] w-[9em] select-none [--spread:1] [perspective:42em] ${rigid.has(id) ? "" : "group-hover:[--spread:1.22]"} ${className}`}
    >
      <span className={`absolute inset-0 block [transform-style:preserve-3d] [transform:rotateX(-24deg)_rotateY(-32deg)] ${still ? "" : "animate-object-sway"}`}>
        {object}
      </span>
    </InView>
  );
}
