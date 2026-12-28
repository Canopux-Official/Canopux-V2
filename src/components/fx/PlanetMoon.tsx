import { InView } from "./Inview";


const SAMPLES = 72;
const RADIUS = 86;
const FLATTEN = 0.3;
const ROLL = (-16 * Math.PI) / 180;

const transformFrames = Array.from({ length: SAMPLES + 1 }, (_, index) => {
    const t = (index / SAMPLES) * Math.PI * 2;
    const x = Math.sin(t) * RADIUS;
    const y = Math.cos(t) * RADIUS * FLATTEN;
    const px = x * Math.cos(ROLL) - y * Math.sin(ROLL);
    const py = x * Math.sin(ROLL) + y * Math.cos(ROLL);
    const scale = 1 + Math.cos(t) * 0.14;
    return `${((index / SAMPLES) * 100).toFixed(3)}%{transform:translate(${px.toFixed(2)}cqw,${py.toFixed(2)}cqw) scale(${scale.toFixed(3)})}`;
}).join("");

const css = `@keyframes moon-path{${transformFrames}}@keyframes moon-depth{0%,25%{z-index:3}25.01%,75%{z-index:1}75.01%,100%{z-index:3}}.moon{transform:translate(${(RADIUS * Math.cos(ROLL)).toFixed(2)}cqw,${(RADIUS * Math.sin(ROLL)).toFixed(2)}cqw);z-index:3;animation:moon-path 14s linear infinite,moon-depth 14s step-end infinite}@media (prefers-reduced-motion:reduce){.moon{animation:none}}`;

function OrbitHalf({ side }: { side: "back" | "front" }) {
    return (
        <span
            className={`absolute left-1/2 top-1/2 rounded-[50%] border border-white/45 ${side === "front" ? "z-[3] [clip-path:inset(50%_-2%_-2%_-2%)]" : "z-[1] [clip-path:inset(-2%_-2%_50%_-2%)]"}`}
            style={{ width: `${RADIUS * 2}%`, height: `${RADIUS * 2 * FLATTEN}%`, transform: "translate(-50%, -50%) rotate(-16deg)" }}
        />
    );
}

export function PlanetMoon({ className = "" }: { className?: string }) {
    return (
        <InView className={`relative isolate aspect-square [container-type:inline-size] ${className}`}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <OrbitHalf side="back" />
            <span className="absolute inset-0 z-[2] rounded-full bg-[radial-gradient(circle_at_32%_28%,#ffffff_0%,#a6a8ac_16%,#3a3c41_48%,#08080a_82%)] shadow-[0_0_60px_4px_rgba(255,255,255,0.08)]" />
            <OrbitHalf side="front" />
            <span className="moon absolute left-[43%] top-[43%] h-[14%] w-[14%] rounded-full bg-[radial-gradient(circle_at_32%_28%,#ffffff_0%,#c9cbd0_24%,#5a5d63_60%,#17181a_92%)]" />
        </InView>
    );
}