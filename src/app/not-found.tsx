import Link from "next/link";
import { FlowField } from "@/components/fx/FlowField";
import { PlanetMoon } from "@/components/fx/PlanetMoon";
import { Button } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Page not found",
  description: `The page you requested does not exist on ${siteConfig.name}. Explore services, products, work, or contact us on WhatsApp.`,
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-canopux-black">
      <div className="absolute inset-0 opacity-70">
        <FlowField />
      </div>
      <div className="hero-stagger container-page relative py-32 text-center">
        <div aria-hidden className="flex items-center justify-center gap-[0.32em] sm:gap-[0.4em] font-display text-[7rem] font-semibold leading-none tracking-[-0.06em] text-canopux-white sm:text-[13rem]">
          <span>4</span>
          <PlanetMoon className="w-[0.72em]" />
          <span>4</span>
        </div>
        <h1 className="mt-6 font-display text-3xl font-semibold tracking-[-0.04em] text-canopux-white sm:text-5xl">
          This page drifted out of orbit.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-canopux-silver sm:text-lg">
          The address may be mistyped or the page may have moved. Pick a destination below.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-2">
          {siteConfig.nav.filter((item) => item.href !== "/").map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex rounded-full border border-white/15 px-4 py-2 text-[13px] text-canopux-white/80 transition-colors hover:border-white/40 hover:bg-white/[0.06] hover:text-canopux-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
