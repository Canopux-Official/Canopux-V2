
import { Button } from "@/components/ui/Button";
import { vidyorbit } from "@/content/vidyorbit";
import { ScreenSlider } from "../vidyorbit/ScreenSlider";


export function VidyorbitLaunch() {
    return (
        <section className="border-b border-canopux-line bg-canopux-black">
            <div className="container-page py-20 sm:py-28">
                <p className="eyebrow">Now launched · Our first product</p>
                <h2 className="display-title mt-5 max-w-4xl">
                    Vidyorbit. Run your coaching institute from one register.
                </h2>
                <p className="section-lead">
                    Student management software for coaching institutes teaching classes
                    9–12 and droppers preparing for JEE, NEET, CUET, board exams and competitive exams.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button href="/products/vidyorbit">Explore Vidyorbit →</Button>
                    <Button href={vidyorbit.url} external variant="secondary">
                        Visit website ↗
                    </Button>
                </div>
                <div className="mt-12 sm:mt-16">
                    <ScreenSlider shots={vidyorbit.screenshots} />
                </div>
                <ul className="mt-10 grid border-t border-canopux-line sm:grid-cols-5">
                    {vidyorbit.features.map((feature) => (
                        <li key={feature.title} className="border-b border-canopux-line py-4 font-mono text-[11px] uppercase tracking-[0.16em] sm:border-b-0 sm:pr-4">
                            {feature.title}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}