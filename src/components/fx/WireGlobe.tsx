import type { CSSProperties } from "react";
import { InView } from "@/components/fx/InView";

type WireGlobeProps = {
  className?: string;
  marker?: { lat: number; lon: number };
  meridians?: number;
  speed?: number;
};

const AXIAL_TILT = 23.4;

export function WireGlobe({ className = "", marker, meridians = 12, speed = 60 }: WireGlobeProps) {
  const latitudes = [-60, -40, -20, 0, 20, 40, 60];
  return (
    <InView className={`relative aspect-square select-none [container-type:inline-size] [perspective:3000px] ${className}`}>
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.10),rgba(255,255,255,0.02)_45%,transparent_70%)]" />
      <div
        className="absolute inset-0 [transform-style:preserve-3d]"
        style={{ transform: `rotateX(-12deg) rotateZ(${AXIAL_TILT}deg)` }}
      >
        <div
          className="absolute inset-0 animate-spin-y [transform-style:preserve-3d]"
          style={{ animationDuration: `${speed}s`, animationDelay: marker ? `${(-((330 - marker.lon) / 360) * speed).toFixed(2)}s` : undefined } as CSSProperties}
        >
          {Array.from({ length: meridians }, (_, index) => (
            <span
              key={`m-${index}`}
              className="absolute inset-0 rounded-full border border-white/[0.16]"
              style={{ transform: `rotateY(${(index * 180) / meridians}deg)` }}
            />
          ))}
          {latitudes.map((lat) => {
            const scale = Math.cos((lat * Math.PI) / 180);
            const offset = Math.sin((lat * Math.PI) / 180) * 50;
            return (
              <span
                key={`p-${lat}`}
                className={`absolute left-1/2 top-1/2 aspect-square rounded-full border ${lat === 0 ? "border-white/40" : "border-white/[0.14]"}`}
                style={{
                  width: `${scale * 100}%`,
                  transform: `translate(-50%, -50%) translateY(${(-offset).toFixed(2)}cqw) rotateX(90deg)`,
                }}
              />
            );
          })}
          {marker ? (
            <span
              className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]"
              style={{ transform: `rotateY(${marker.lon}deg) rotateX(${marker.lat}deg) translateZ(50cqw)` }}
            >
              <span className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full bg-canopux-white shadow-[0_0_14px_4px_rgba(255,255,255,0.55)]" />
              <span className="absolute -left-4 -top-4 h-8 w-8 animate-ping rounded-full border motion-reduce:animate-none border-white/50 [animation-duration:2.4s]" />
            </span>
          ) : null}
        </div>
      </div>
      <div className="absolute left-1/2 top-[-4%] h-[108%] w-px origin-center bg-gradient-to-b from-transparent via-white/20 to-transparent" style={{ transform: `translateX(-50%) rotateZ(${AXIAL_TILT}deg)` }} />
    </InView>
  );
}
