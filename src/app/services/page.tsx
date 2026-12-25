import { HeroIndex } from "@/components/fx/HeroIndex";
import { ServiceObject } from "@/components/fx/ServiceObject";
import { ServicePrism } from "@/components/fx/ServicePrism";
import { Button } from "@/components/ui/Button";
import { MediaBleed } from "@/components/ui/MediaBleed";
import { BuildNextCta } from "@/components/ui/BuildNextCta";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { TechStackGrid } from "@/components/services/TechStackGrid";
import { ProcessTimeline } from "@/components/fx/ProcessTimeline";
import { Spotlight } from "@/components/fx/Spotlight";
import {
  JsonLd,
  breadcrumbJsonLd,
  serviceListJsonLd,
} from "@/components/seo/JsonLd";
import { serviceCategories } from "@/content/services";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Services, Branding, Web, Apps, Automation & AI",
  description:
    "Canopux services for small businesses: branding and design, web and mobile development, backend security, integrations, marketing analytics, and AI solutions.",
  path: "/services",
  keywords: [
    "small business web development",
    "e-commerce development",
    "SEO GA4",
    "AI automation services",
    "brand identity design",
    "software company Bhubaneswar",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={serviceListJsonLd(
          serviceCategories.map((category) => ({
            name: category.title,
            description: category.intro,
            path: `/services#${category.id}`,
            serviceType: category.title,
          })),
        )}
      />

      <section>
        <MediaBleed
          label="services hero"
          alt="Placeholder full-bleed hero for Canopux services"
          aspect="tall"
          kenBurns
          overlay="heavy"
          tone="dark"
          src='/bg-image/service comp.avif'
        >
          <div className="hero-stagger container-page flex min-h-[100svh] flex-col justify-center pb-16 pt-24 sm:pb-20 sm:pt-28 md:pb-32">
            <p className="eyebrow">Our services</p>
            <h1 className="mt-5 max-w-2xl">
              <span className="block font-display text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-canopux-white sm:text-5xl lg:text-6xl">
                Services
              </span>
              <span className="mt-5 block max-w-xl text-base leading-relaxed text-canopux-silver sm:text-lg">
                for every stage of growth.
              </span>
            </h1>
            <div className="mt-8">
              <Button href={siteConfig.whatsappUrl} external>
                Start your project
                <span aria-hidden className="text-base leading-none">
                  →
                </span>
              </Button>
            </div>
          </div>
          <div className="pointer-events-none absolute right-[4%] top-[46%] hidden -translate-y-1/2 lg:block xl:right-[8%]">
            <ServicePrism className="" />
          </div>
          <HeroIndex items={serviceCategories.slice(0, 4).map((category) => ({ label: "Service", value: category.title, href: `#${category.id}` }))} />
        </MediaBleed>
      </section>

      <section className="bg-canopux-black pb-20 pt-12 sm:pb-24 sm:pt-16 lg:pt-24">
        <div className="container-page">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {serviceCategories.map((category, index) => (
              <SectionReveal key={category.id} delay={(index % 3) * 100}>
                <Spotlight>
                <article
                  id={category.id}
                  className="group relative scroll-mt-28 flex h-full min-h-[22rem] flex-col overflow-hidden rounded-3xl border border-white/[0.06] bg-[#111113] p-6 transition-colors duration-300 hover:bg-[#151517] sm:min-h-[24rem] sm:p-8"
                >
                  <ServiceObject id={category.id} className="-ml-4 mb-6 text-[13px]" />
                  <h2 className="font-display text-xl font-semibold tracking-[-0.03em] text-canopux-white sm:text-2xl">
                    {category.title}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-canopux-silver">
                    {category.intro}
                  </p>

                  <ul className="mb-6 mt-6 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <li
                        key={item.title}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[13px] text-canopux-white/90 transition-colors hover:border-white/30 hover:bg-white/[0.07]"
                      >
                        {item.title}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-white/10 pt-6">
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] text-canopux-silver transition-colors hover:text-canopux-white"
                    >
                      Discuss this service
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </a>
                  </div>
                </article>
                </Spotlight>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-canopux-line bg-canopux-black">
        <div className="container-page relative pt-20 pb-20 sm:pt-28 sm:pb-24">
          <SectionReveal>
            <p className="eyebrow">How we work</p>
            <h2 className="section-title mt-3 sm:mt-4">
              <span className="block">From first call</span>
              <span className="block">to launch day.</span>
            </h2>
          </SectionReveal>
          <div className="mt-14 sm:mt-16">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      <TechStackGrid />

      <BuildNextCta
        primaryHref={siteConfig.whatsappUrl}
        primaryLabel="Start a Project"
        primaryExternal
        secondaryHref="/portfolio"
        secondaryLabel="View Our Work"
      />
    </>
  );
}
