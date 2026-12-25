import { InView } from "@/components/fx/InView";
import { techStack } from "@/content/techStack";

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...techStack].reverse() : techStack;
  return (
    <div className="flex w-max gap-3 group-hover/marquee:[animation-play-state:paused] animate-marquee" style={reverse ? { animationDirection: "reverse" } : undefined}>
      {[...items, ...items].map((item, index) => (
        <span
          key={`${item.id}-${index}`}
          className="flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 transition-colors hover:border-white/30 hover:bg-white/[0.07] [&_svg]:h-5 [&_svg]:w-5"
        >
          {item.icon}
          <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-canopux-white/85">
            {item.name}
          </span>
        </span>
      ))}
    </div>
  );
}

export function TechMarquee() {
  return (
    <InView decorative={false} className="group/marquee mask-fade-x flex flex-col gap-3 overflow-hidden">
      <Row />
      <Row reverse />
    </InView>
  );
}
