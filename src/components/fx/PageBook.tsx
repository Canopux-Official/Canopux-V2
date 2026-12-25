import { InView } from "@/components/fx/InView";

const lines = [88, 96, 72, 92, 84, 60];

function Leaf({ flip = false }: { flip?: boolean }) {
  return (
    <span
      className={`absolute inset-0 block p-[1em] ${flip ? "bg-[linear-gradient(270deg,#a9abb0,#e4e5e8_22%,#f4f4f2)]" : "bg-[linear-gradient(90deg,#a9abb0,#e4e5e8_22%,#f4f4f2)]"}`}
    >
      <span className="block h-[0.9em] w-[62%] bg-[#17181a]" />
      <span className="mt-[0.8em] block h-[3.6em] w-full bg-[linear-gradient(135deg,#26282c,#3b82f6)]" />
      {lines.map((width, index) => (
        <span key={index} className="mt-[0.55em] block h-[0.26em] bg-black/25" style={{ width: `${width}%` }} />
      ))}
    </span>
  );
}

export function PageBook({ className = "" }: { className?: string }) {
  return (
    <InView className={`relative h-[24em] w-[32em] select-none [perspective:80em] ${className}`}>
      <div className="absolute inset-x-[8%] bottom-[8%] h-[5em] rounded-[50%] bg-black/80 blur-2xl" />
      <div className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d] [transform:rotateX(48deg)_rotateZ(-16deg)]">
        <span className="absolute -left-[11.5em] -top-[7.5em] block h-[15em] w-[23em] rounded-[0.4em] border border-white/20 bg-[#1b1c20] [transform:translateZ(-0.8em)]" />
        {[0.65, 0.5, 0.35, 0.2].map((depth) => (
          <span key={depth} className="absolute -left-[11em] -top-[7em] block h-[14em] w-[22em] border border-black/20 bg-[#c9cbd0]" style={{ transform: `translateZ(${-depth}em)` }} />
        ))}
        <span className="absolute -left-[11em] -top-[7em] block h-[14em] w-[11em]"><Leaf flip /></span>
        <span className="absolute -top-[7em] left-0 block h-[14em] w-[11em]"><Leaf /></span>
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="absolute -top-[7em] left-0 block h-[14em] w-[11em] origin-left animate-page-turn [transform-style:preserve-3d]"
            style={{ animationDelay: `${index * -3}s` }}
          >
            <span className="absolute inset-0 block [backface-visibility:hidden]"><Leaf /></span>
            <span className="absolute inset-0 block [backface-visibility:hidden] [transform:rotateY(180deg)]"><Leaf flip /></span>
          </span>
        ))}
      </div>
    </InView>
  );
}
