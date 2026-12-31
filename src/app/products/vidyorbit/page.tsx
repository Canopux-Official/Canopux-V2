

import { Button } from "@/components/ui/Button";
import { ScreenShowcase } from "@/components/vidyorbit/ScreenShowCase";
import { VideoShowcase } from "@/components/vidyorbit/VideoShowCase";
import { vidyorbit } from "@/content/vidyorbit";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import Image from "next/image";

export const metadata = buildMetadata({
    title: "Vidyorbit, Student Management Software",
    description:
        "Vidyorbit by Canopux keeps attendance, marks, fees, notices, and study material in one place for coaching institutes.",
    path: "/products/vidyorbit",
    keywords: ["Vidyorbit", "student management system", "coaching institute software"],
});

const heading = "font-display text-2xl font-semibold tracking-[-0.03em] sm:text-4xl";
const section = "container-page border-t border-canopux-line py-16 sm:py-24";

export default function VidyorbitPage() {
    return (
        <div className="bg-canopux-black">
            <header className="relative isolate overflow-hidden">
                <Image
                    src="/vidyorbit/symbol.png"
                    alt=""
                    aria-hidden
                    width={298}
                    height={256}
                    priority
                    className="pointer-events-none absolute -right-12 top-20 -z-10 w-56 animate-float opacity-[0.07] motion-reduce:animate-none sm:-right-16 sm:top-24 sm:w-[26rem] sm:opacity-10 lg:right-0 lg:w-[34rem]"
                />
                <div className="container-page pb-16 pt-32 sm:pb-24 sm:pt-44">
                    <Image src="/vidyorbit/logo.png" alt="Vidyorbit" width={1461} height={256} priority className="h-auto w-44 sm:w-56" />
                    <h1 className="display-title mt-5 max-w-4xl">Run your coaching institute from one register.</h1>
                    <p className="section-lead">
                        Built for coaching institutes teaching classes 9–12 and droppers
                        preparing for JEE, NEET, CUET, board exams and competitive exams. Attendance, marks,
                        fees, notices, and study material stay in one place, and every student
                        can see their own.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Button href={vidyorbit.url} external>Visit Vidyorbit ↗</Button>
                        <Button href={siteConfig.whatsappUrl} external variant="secondary">Talk to us</Button>
                    </div>
                    <p className="eyebrow mt-8">Launch date: {vidyorbit.launchDate || "To be announced"}</p>
                </div>
            </header>

            <section className={section}>
                <p className="eyebrow mb-4">21+ modules</p>
                <h2 className={heading}>You do it once. Your students see it immediately.</h2>
                <p className="section-lead">
                    Here are some of the highlights. Vidyorbit includes 21+ modules to run your institute.
                </p>
                <dl className="mt-10">
                    {vidyorbit.features.map((feature) => (
                        <div key={feature.title} className="grid gap-2 border-t border-canopux-line py-6 md:grid-cols-[1fr_2fr] md:gap-10">
                            <dt className="font-display text-lg font-semibold">{feature.title}</dt>
                            <dd className="max-w-measure text-canopux-silver">{feature.text}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className={section}>
                <h2 className={heading}>Inside the product</h2>

                <ScreenShowcase shots={vidyorbit.screenshots} />

            </section>

            <section className={section}>
                <h2 className={heading}>See it working</h2>
                <VideoShowcase videos={vidyorbit.videos} />
            </section>

            <section className={section}>
                <h2 className={heading}>Your institute’s name, not ours.</h2>
                <p className="section-lead">
                    Every institute gets its own web address
                    (yourname.vidyorbit.canopux.org), custom logo, brand colors, and an
                    editable public website with courses, faculty, and results.
                </p>
            </section>

            <section className={section}>
                <h2 className={heading}>Simple pricing. Every feature, in every plan.</h2>
                <p className="mt-8 font-display text-4xl font-semibold sm:text-6xl">₹799<span className="text-lg text-canopux-silver"> / month onwards</span></p>
                <p className="section-lead">
                    Plans differ only by active student count, starting at ₹799/month for
                    up to 100 active students, with a 7-day free trial. Works in any
                    browser on phones and computers, with role-based admin access and
                    email OTP security.
                </p>
                <Button href={vidyorbit.url} external className="mt-8 w-full sm:w-auto">Start on the website ↗</Button>
                <p className="mt-10 text-body-sm text-canopux-silver">
                    Vidyorbit is made by Canopux. “Vidya” means learning, and the orbit comes from our planet.
                </p>
            </section>
        </div>
    );
}