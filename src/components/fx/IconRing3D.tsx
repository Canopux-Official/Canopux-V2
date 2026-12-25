import { InView } from "@/components/fx/InView";
import { techStack } from "@/content/techStack";

export function IconRing3D({ className = "", count = 12 }: { className?: string; count?: number }) {
  const items = techStack.slice(0, count);
  const step = 360 / items.length;
  return (
    <InView className={`relative h-56 select-none [perspective:1100px] ${className}`}>
      <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(-14deg)]">
        <div className="absolute left-1/2 top-1/2 h-0 w-0 animate-spin-y [animation-duration:36s] [transform-style:preserve-3d]">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="absolute -left-10 -top-10 h-20 w-20 rounded-2xl border border-white/15 bg-[#0d0d0f]/90 [transform-style:preserve-3d]"
              style={{ transform: `rotateY(${index * step}deg) translateZ(12rem)` }}
            >
              <span className="flex h-full w-full flex-col items-center justify-center gap-1.5 [backface-visibility:hidden] [&_svg]:h-6 [&_svg]:w-6">
              {item.icon}
              <span className="max-w-[4.5rem] truncate font-mono text-[8px] uppercase tracking-[0.12em] text-canopux-silver">{item.name}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-[15%] bottom-2 h-6 rounded-[50%] bg-white/[0.05] blur-xl" />
    </InView>
  );
}
