import { InView } from "@/components/fx/InView";
import { ServiceObject } from "@/components/fx/ServiceObject";
import { serviceCategories } from "@/content/services";

const FACE = 13;

export function ServicePrism({ className = "" }: { className?: string }) {
  const sides = serviceCategories.length;
  const apothem = FACE / 2 / Math.tan(Math.PI / sides) + 0.35;
  return (
    <InView className={`relative h-[24rem] w-[30rem] select-none [perspective:90rem] ${className}`}>
      <div className="absolute inset-x-[12%] bottom-0 h-14 rounded-[50%] bg-black/80 blur-2xl" />
      <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: `translateZ(${-apothem}rem) rotateX(-13deg)` }}>
        <div className="absolute left-1/2 top-1/2 h-0 w-0 animate-prism-turn [transform-style:preserve-3d]">
          {serviceCategories.map((category, index) => (
            <div
              key={category.id}
              className="absolute -top-[8.5rem] h-[17rem] [transform-style:preserve-3d]"
              style={{ width: `${FACE}rem`, left: `${-FACE / 2}rem`, transform: `rotateY(${(index * 360) / sides}deg) translateZ(${apothem.toFixed(2)}rem)` }}
            >
              <div className="absolute inset-0 rounded-2xl border border-white/10 bg-[#0a0a0c] [backface-visibility:hidden] [transform:rotateY(180deg)]" />
              <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/20 bg-[linear-gradient(160deg,#1d1e22,#0c0c0e)] p-5 [backface-visibility:hidden]">
                <ServiceObject id={category.id} still className="mx-auto text-[17px]" />
                <span className="font-display text-xl font-semibold leading-tight tracking-[-0.03em] text-canopux-white">{category.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </InView>
  );
}
