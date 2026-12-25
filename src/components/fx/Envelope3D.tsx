import { InView } from "@/components/fx/InView";

export function Envelope3D({ className = "" }: { className?: string }) {
  return (
    <InView className={`relative h-[24em] w-[28em] select-none [perspective:70em] ${className}`}>
      <div className="absolute inset-x-[14%] bottom-[2%] h-[3em] rounded-[50%] bg-black/80 blur-2xl" />
      <div className="absolute left-[4em] top-[9em] h-[13em] w-[20em] animate-envelope-sway [transform-style:preserve-3d] [transform:rotateX(8deg)_rotateY(-20deg)]">
        <span className="absolute inset-0 block rounded-[0.5em] border border-white/20 bg-[#141518] [transform:translateZ(-0.2em)]" />
        <span className="absolute inset-x-[1em] bottom-[0.6em] top-[1.6em] block animate-letter-rise rounded-[0.3em] bg-[linear-gradient(170deg,#ffffff,#dcdde1)] p-[1.4em]">
          <span className="block font-display text-[1.35em] font-semibold leading-tight tracking-[-0.03em] text-canopux-black">Hi Canopux,</span>
          <span className="mt-[0.4em] block text-[0.95em] leading-snug text-canopux-black/65">we have an idea we want to build.</span>
          <span className="mt-[1em] block h-[0.22em] w-[86%] bg-black/15" />
          <span className="mt-[0.6em] block h-[0.22em] w-[70%] bg-black/15" />
        </span>
        <span className="absolute inset-0 block bg-[linear-gradient(165deg,#3a3c42,#1b1c20_70%)] [clip-path:polygon(0_0,50%_52%,100%_0,100%_100%,0_100%)] [transform:translateZ(0.25em)]" />
        <span className="absolute inset-0 block bg-[linear-gradient(180deg,#4a4c52,#26282c)] [clip-path:polygon(0_100%,50%_44%,100%_100%)] [transform:translateZ(0.28em)]" />
        <span className="absolute inset-x-0 top-0 block h-[7.6em] origin-top animate-flap-open [transform-style:preserve-3d] [transform:translateZ(0.34em)_rotateX(1deg)]">
          <span className="absolute inset-0 block bg-[linear-gradient(180deg,#3c3e44,#5a5d63)] [backface-visibility:hidden] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
          <span className="absolute inset-0 block bg-[linear-gradient(180deg,#202125,#33353a)] [backface-visibility:hidden] [clip-path:polygon(0_100%,100%_100%,50%_0)] [transform:rotateX(180deg)]" />
          <span className="absolute left-1/2 top-[5.1em] block h-[1.8em] w-[1.8em] rounded-full bg-[radial-gradient(circle_at_32%_28%,#a9c8ff,#3b82f6_55%,#1d4fa8)] [backface-visibility:hidden] [transform:translateX(-50%)_translateZ(0.05em)]" />
        </span>
      </div>
    </InView>
  );
}
