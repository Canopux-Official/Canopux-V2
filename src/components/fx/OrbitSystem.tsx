import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { InView } from "@/components/fx/InView";
import { products } from "@/content/products";
import { techStack } from "@/content/techStack";

type Satellite = { key: string; label: string; node: ReactNode };

const TILT = 66;
const BASE_PERIOD = 26;
const BASE_RADIUS = 25;

function periodFor(radius: number) {
  return BASE_PERIOD * Math.pow(radius / BASE_RADIUS, 1.5);
}

function Orbit({ items, radius, phase = 0 }: { items: Satellite[]; radius: number; phase?: number }) {
  const period = `${periodFor(radius).toFixed(1)}s`;
  return (
    <div
      className="absolute rounded-full border border-white/[0.14] [transform-style:preserve-3d] animate-orbit-spin"
      style={{ inset: `${50 - radius}%`, animationDuration: period }}
    >
      {items.map((item, index) => {
        const angle = phase + (index / items.length) * Math.PI * 2;
        return (
          <div
            key={item.key}
            className="absolute [transform-style:preserve-3d]"
            style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
          >
            <div className="orbit-counter [transform-style:preserve-3d]" style={{ animationDuration: period }} title={item.label}>
              <div className="-translate-x-1/2 -translate-y-1/2">{item.node}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RingHalf({ side }: { side: "back" | "front" }) {
  const front = side === "front";
  return (
    <div
      className="absolute left-[31%] right-[31%] overflow-hidden"
      style={front ? { top: "50%", bottom: "31%" } : { top: "31%", bottom: "50%" }}
    >
      <div className="absolute inset-x-0 aspect-square" style={front ? { bottom: 0 } : { top: 0 }}>
        <div className="absolute inset-0 rounded-full border-[5px] border-white/[0.08] shadow-[0_0_0_1px_rgba(255,255,255,0.12),inset_0_0_0_1px_rgba(255,255,255,0.12)]" />
        <div className="absolute inset-[6.6%] rounded-full border border-white/25" />
      </div>
    </div>
  );
}

export function OrbitSystem({ className = "" }: { className?: string }) {
  const productSats: Satellite[] = products.map((product) => ({
    key: product.slug,
    label: product.title,
    node: (
      <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-black/85 py-1.5 pl-1.5 pr-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
        {product.logo ? (
          <span
            className={`flex h-7 w-7 items-center justify-center overflow-hidden rounded-full ${product.logoBg ? "p-1.5" : ""}`}
            style={product.logoBg ? { backgroundColor: product.logoBg } : undefined}
          >
            <Image
              src={product.logo}
              alt=""
              width={28}
              height={28}
              className={product.logoBg ? "h-4 w-auto" : "h-full w-full object-cover"}
            />
          </span>
        ) : null}
        <span className="font-sans text-[12px] font-semibold text-canopux-white">{product.title}</span>
      </span>
    ),
  }));

  const techIds = ["react", "nextjs", "nodejs", "mongodb", "typescript"];
  const techSats: Satellite[] = techStack
    .filter((item) => techIds.includes(item.id))
    .map((item) => ({
      key: item.id,
      label: item.name,
      node: (
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0d0d0f] shadow-[0_6px_24px_rgba(0,0,0,0.6)] [&_svg]:h-[18px] [&_svg]:w-[18px]">
          {item.icon}
        </span>
      ),
    }));

  return (
    <InView
      className={`relative aspect-[2/1] w-full select-none [perspective:1800px] ${className}`}
      style={{ "--orbit-tilt": `${TILT}deg` } as CSSProperties}
    >
      <div className="absolute left-1/2 top-1/2 h-[45%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-canopux-signal/20 blur-3xl" />
      <div className="absolute inset-x-0 top-1/2 aspect-square -translate-y-1/2 [transform-style:preserve-3d]">
      <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: `rotateX(${TILT}deg)` }}>
        <div className="absolute inset-[3%] rounded-full border border-dashed border-white/[0.05]" />
        <Orbit items={productSats} radius={44} phase={0.9} />
        <Orbit items={techSats} radius={BASE_RADIUS} phase={0.3} />

        <RingHalf side="back" />

        <div
          className="absolute inset-[37.5%] [transform-style:preserve-3d]"
          style={{ transform: `rotateX(-${TILT}deg)` }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-full">
            <div
              className="absolute inset-y-0 left-0 w-[200%] animate-planet-spin"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 9% 7% at 12% 36%, rgba(255,255,255,0.2), transparent 70%), radial-gradient(ellipse 15% 5% at 30% 63%, rgba(0,0,0,0.4), transparent 70%), radial-gradient(ellipse 7% 5% at 43% 26%, rgba(59,130,246,0.3), transparent 70%), radial-gradient(ellipse 9% 7% at 62% 36%, rgba(255,255,255,0.2), transparent 70%), radial-gradient(ellipse 15% 5% at 80% 63%, rgba(0,0,0,0.4), transparent 70%), radial-gradient(ellipse 7% 5% at 93% 26%, rgba(59,130,246,0.3), transparent 70%), linear-gradient(180deg, #74777d 0%, #3d3f44 20%, #5a5d63 36%, #2b2d31 54%, #4a4d53 72%, #1d1e21 100%)",
              }}
            />
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_28%,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.06)_30%,transparent_46%),radial-gradient(circle_at_74%_78%,rgba(0,0,0,0.94)_0%,rgba(0,0,0,0.72)_40%,transparent_72%)]" />
            <div className="absolute inset-0 rounded-full shadow-[inset_-16px_-20px_36px_rgba(0,0,0,0.85),inset_5px_5px_16px_rgba(255,255,255,0.12)]" />
          </div>
        </div>
      </div>
      </div>
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 w-[38%] -translate-x-1/2 -translate-y-1/2 [clip-path:inset(50%_-2%_-2%_-2%)]"
        style={{ aspectRatio: `1 / ${Math.cos((TILT * Math.PI) / 180).toFixed(4)}` }}
      >
        <div className="absolute inset-0 rounded-[50%] border-x-[5px] border-y-2 border-white/[0.1] shadow-[0_0_0_1px_rgba(255,255,255,0.12),inset_0_0_0_1px_rgba(255,255,255,0.12)]" />
        <div className="absolute inset-[6.6%] rounded-[50%] border border-white/30" />
      </div>
    </InView>
  );
}
