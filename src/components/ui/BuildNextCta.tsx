import { InView } from "@/components/fx/InView";
import { PlanetMoon } from "@/components/fx/PlanetMoon";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";

type BuildNextCtaProps = {
  primaryHref?: string;
  primaryLabel?: string;
  primaryExternal?: boolean;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function BuildNextCta({
  primaryHref = "/services",
  primaryLabel = "Explore Services",
  primaryExternal = false,
  secondaryHref = "/portfolio",
  secondaryLabel = "View Our Work",
}: BuildNextCtaProps = {}) {
  return (
    <section className="bg-canopux-black pb-24 pt-8 sm:pb-32">
      <div className="container-page">
        <SectionReveal>
          <div className="group relative overflow-hidden rounded-[2rem] p-px">
            <InView className="absolute inset-0">
            <span
              className="absolute -inset-[60%] animate-orbit-spin-slow bg-[conic-gradient(from_0deg,transparent_0deg,rgba(59,130,246,0.9)_40deg,transparent_90deg,transparent_200deg,rgba(255,255,255,0.5)_240deg,transparent_290deg)] motion-reduce:animate-none"
            />
            </InView>
            <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-[#0b0b0d] px-7 py-12 sm:px-12 sm:py-16 lg:px-16">
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-faint opacity-60 [mask-image:radial-gradient(ellipse_at_80%_50%,black,transparent_70%)]" />
              <div className="pointer-events-none absolute right-[11%] top-1/2 hidden w-44 -translate-y-1/2 lg:block">
                <PlanetMoon />
              </div>
              <div className="relative max-w-2xl">
                <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] text-canopux-white sm:text-5xl lg:text-6xl">
                  Build what&apos;s next.
                </h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-canopux-silver sm:text-lg">
                  From ambitious ideas to production-ready software, we design,
                  build, and scale digital products that create lasting impact.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button
                    href={primaryHref}
                    external={primaryExternal || undefined}
                    className="w-full rounded-full sm:w-auto"
                  >
                    {primaryLabel}
                    <span aria-hidden>→</span>
                  </Button>
                  <Button
                    href={secondaryHref}
                    variant="secondary"
                    className="w-full rounded-full sm:w-auto"
                  >
                    {secondaryLabel}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
