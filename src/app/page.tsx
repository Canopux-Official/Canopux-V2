import Link from "next/link";
import Image from "next/image";
import { SectionDivider } from "@/components/brand/MarkGlyph";
import { PartnersMarquee } from "@/components/home/PartnersMarquee";
import { CountUp } from "@/components/fx/CountUp";
import { WireGlobe } from "@/components/fx/WireGlobe";
import { IconRing3D } from "@/components/fx/IconRing3D";
import { WordReveal } from "@/components/fx/WordReveal";
import { Faq, faqJsonLd } from "@/components/fx/Faq";
import { OrbitSystem } from "@/components/fx/OrbitSystem";
import { ProcessTimeline } from "@/components/fx/ProcessTimeline";
import { ServiceObject } from "@/components/fx/ServiceObject";
import { Spotlight } from "@/components/fx/Spotlight";
import { TechMarquee } from "@/components/fx/TechMarquee";
import { Tilt } from "@/components/fx/Tilt";
import { JsonLd } from "@/components/seo/JsonLd";
import { partners } from "@/content/partners";
import { Button } from "@/components/ui/Button";
import { LiveTime } from "@/components/ui/LiveTime";
import { MediaBleed } from "@/components/ui/MediaBleed";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { serviceCategories } from "@/content/services";
import { caseStudies, featuredProduct } from "@/content/portfolio";
import { products } from "@/content/products";
import { getAllPosts } from "@/content/blog";
import { buildMetadata } from "@/lib/metadata";
import { pillars, siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: siteConfig.title,
  description:
    "Empowering small businesses with scalable digital solutions and intelligent automation, branding, web and mobile apps, analytics, and AI.",
  path: "/",
  absoluteTitle: true,
  keywords: [
    "Canopux",
    "small business digital solutions",
    "web development",
    "e-commerce",
    "AI automation",
    "SEO GA4",
    "Bhubaneswar",
  ],
});

export default function HomePage() {
  const featuredWork = caseStudies.slice(0, 4);
  const latestPosts = getAllPosts().slice(0, 2);

  return (
    <>
      <section className="relative">
        <MediaBleed
          label="hero celestial chart background"
          alt="Celestial star chart background for the Canopux hero"
          aspect="screen"
          kenBurns
          overlay="heavy"
          tone="dark"
          src="/globe-bg.webp"
          priority
          showPlaceholderBadge={false}
        >
          <div className="relative min-h-[100svh]">
            <div className="pointer-events-none absolute right-[-8%] top-1/2 hidden w-[min(32rem,72svh)] -translate-y-1/2 lg:block xl:right-[4%] xl:w-[min(42rem,74svh)]">
              <WireGlobe className="animate-fade-rise" />
            </div>
            <div className="container-page relative flex min-h-[100svh] flex-col justify-center pb-24 pt-24 sm:pb-32 sm:pt-28">
              <div className="w-full max-w-2xl animate-fade-rise">
                <a
                  href="https://vidyorbit.canopux.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-black/40 py-1.5 pl-1.5 pr-4 backdrop-blur-md transition-colors hover:border-white/35"
                >
                  <span className="shrink-0 rounded-full bg-canopux-white px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-canopux-black">
                    New
                  </span>
                  <span className="truncate text-[13px] text-canopux-white/85">
                    Vidyorbit, student management for coaching institutes
                  </span>
                  <span aria-hidden className="text-canopux-white/70 transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                </a>
                <h1>
                  <span className="block font-display text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-canopux-white sm:text-5xl lg:text-6xl">
                    <span className="block">Empowering</span>
                    <span className="block">small businesses</span>
                  </span>
                  <span className="mt-5 block max-w-xl text-base leading-relaxed text-canopux-silver sm:text-lg">
                    with scalable digital solutions &amp; intelligent automation.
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
            </div>

            <div aria-hidden className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex sm:bottom-10 lg:bottom-12">
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-canopux-silver">Scroll</span>
              <span className="relative h-10 w-px overflow-hidden bg-white/15">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-canopux-white" />
              </span>
            </div>

            <LiveTime className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-20 max-[420px]:text-[10px] sm:bottom-10 sm:right-8 lg:bottom-12 lg:right-10" />
          </div>
        </MediaBleed>
      </section>

      <PartnersMarquee />

      <section className="surface-light border-t border-canopux-black/10">
        <div className="container-page pt-12 pb-2 sm:pt-16 sm:pb-4">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-canopux-black/10 bg-canopux-black/10 lg:grid-cols-4">
            {[
              { value: caseStudies.length, suffix: "+", label: "Projects shipped", note: "Websites, platforms and apps live today" },
              { value: products.length, suffix: "", label: "Products live", note: "Vidyorbit and Auto Check" },
              { value: serviceCategories.length, suffix: "", label: "Service areas", note: "From brand to AI, under one roof" },
              { value: partners.length, suffix: "+", label: "Clients & partners", note: "Institutes, brands and conferences" },
            ].map((stat) => (
              <div key={stat.label} className="group relative bg-[#f4f4f2] p-6 transition-colors duration-300 hover:bg-white sm:p-8">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-canopux-black/50">{stat.label}</dt>
                <dd className="mt-3 font-display text-5xl font-semibold tracking-[-0.04em] text-canopux-black sm:text-6xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
                <p className="mt-2 text-body-sm text-canopux-black/55">{stat.note}</p>
                <span aria-hidden className="absolute inset-x-6 bottom-0 h-0.5 origin-left scale-x-0 bg-canopux-signal transition-transform duration-500 group-hover:scale-x-100 sm:inset-x-8" />
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="surface-light">
        <div className="container-page pt-16 pb-12 sm:pt-24 sm:pb-16">
          <SectionReveal>
            <p className="eyebrow">Core pillars</p>
            <h2 className="section-title mt-3 max-w-2xl sm:mt-4">
              <span className="block">Four ways we help</span>
              <span className="block">small businesses grow.</span>
            </h2>
            <p className="section-lead">
              We group a broad capability set into clear outcomes, so you can
              choose the path that matches where your business is today.
            </p>
          </SectionReveal>

          <SectionReveal>
            <div className="mt-10 flex flex-col gap-3 sm:mt-16 lg:h-[34rem] lg:flex-row">
              {pillars.map((pillar) => (
                <Link
                  key={pillar.id}
                  href={pillar.href}
                  className="group relative isolate flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-3xl bg-canopux-black transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-offset-canopux-white lg:min-h-0 lg:flex-[1] lg:hover:flex-[2.6] lg:focus-visible:flex-[2.6] motion-reduce:transition-none"
                >
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="-z-20 object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90 motion-reduce:group-hover:scale-100"
                  />
                  <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-black/10" />
                  <span className="relative p-6 sm:p-8">
                    <span className="block max-w-[18ch] font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-canopux-white sm:text-[1.7rem]">
                      {pillar.title}
                    </span>
                    <span className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-500 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100">
                      <span className="overflow-hidden">
                        <span className="mt-3 block max-w-md text-body text-canopux-white/75">{pillar.summary}</span>
                        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-canopux-white px-4 py-2 text-[13px] font-semibold text-canopux-black">
                          Explore
                          <span aria-hidden>→</span>
                        </span>
                      </span>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </SectionReveal>
        </div>
        <SectionDivider tone="light" />
      </section>

      <section className="relative overflow-hidden bg-canopux-black">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url('${featuredProduct.image}')` }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black" />
        <div className="container-page relative pt-24 pb-16 sm:pt-32 sm:pb-24">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">Products</p>
              <h2 className="section-title mt-3 sm:mt-4">
                <span className="block">Ready-to-deploy</span>
                <span className="block">systems, not blank pages.</span>
              </h2>
              <p className="section-lead mx-auto max-w-2xl">
                Prefer a proven package over starting from scratch? Our own
                products run on the same stack we use for client work.
              </p>
            </div>
          </SectionReveal>

          <div className="relative mx-auto -my-4 hidden max-w-5xl md:block lg:-my-10">
            <OrbitSystem />
          </div>

          <div className="relative mt-10 grid gap-5 md:mt-0 md:grid-cols-2">
            {products.map((product, index) => (
              <SectionReveal key={product.slug} delay={index * 120}>
                <Spotlight>
                  <Link
                    href={`/products#${product.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-black/70 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-white/25 motion-reduce:hover:translate-y-0"
                  >
                    <span className="relative block aspect-[16/8] overflow-hidden">
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                    </span>
                    <span className="relative -mt-10 flex flex-1 items-end gap-4 px-6 pb-6 sm:px-7 sm:pb-7">
                      {product.logo ? (
                        <span
                          className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl ring-1 ring-white/15 ${product.logoBg ? "p-2.5" : ""}`}
                          style={product.logoBg ? { backgroundColor: product.logoBg } : undefined}
                        >
                          <Image
                            src={product.logo}
                            alt=""
                            width={48}
                            height={48}
                            className={product.logoBg ? "h-6 w-auto" : "h-full w-full object-cover"}
                          />
                        </span>
                      ) : null}
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-2xl font-semibold tracking-[-0.03em] text-canopux-white">
                          {product.title}
                        </span>
                        <span className="mt-1 block text-body-sm text-canopux-silver">{product.tagline}</span>
                      </span>
                      <span
                        aria-hidden
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-canopux-white transition-all duration-300 group-hover:rotate-[-45deg] group-hover:border-canopux-white group-hover:bg-canopux-white group-hover:text-canopux-black"
                      >
                        →
                      </span>
                    </span>
                  </Link>
                </Spotlight>
              </SectionReveal>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Button href="/products" variant="secondary">
              View all products
            </Button>
          </div>
        </div>
        <SectionDivider />
      </section>

      <section className="bg-canopux-black">
        <div className="container-page pt-20 pb-12 sm:pt-28 sm:pb-16">
          <SectionReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Services snapshot</p>
              <h2 className="section-title mt-4">
                <span className="block">Everything your</span>
                <span className="block">business needs to ship.</span>
              </h2>
            </div>
          </SectionReveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {serviceCategories.map((category, index) => (
              <SectionReveal key={category.id} delay={(index % 3) * 100}>
                <Spotlight>
                <Link
                  href={`/services#${category.id}`}
                  className="group relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-3xl border border-white/[0.06] bg-[#111113] p-7 transition duration-300 hover:-translate-y-1 hover:bg-[#151517] motion-reduce:hover:translate-y-0 sm:p-8"
                >
                  <ServiceObject id={category.id} className="-ml-4 mb-6 text-[13px]" />
                  <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-canopux-white sm:text-2xl">
                    {category.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-canopux-silver">
                    {category.intro}
                  </p>

                  <ul className="mb-6 mt-6 space-y-2.5">
                    {category.items.slice(0, 4).map((item) => (
                      <li
                        key={item.title}
                        className="flex items-start gap-2.5 text-[14px] text-canopux-white"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-canopux-white"
                          aria-hidden
                        />
                        {item.title}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-white/10 pt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-canopux-silver">
                      Explore service
                    </p>
                    <p className="mt-2 font-display text-lg font-semibold tracking-[-0.02em] text-canopux-white transition-opacity group-hover:opacity-80">
                      View details
                      <span aria-hidden className="ml-2">
                        →
                      </span>
                    </p>
                  </div>
                </Link>
                </Spotlight>
              </SectionReveal>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-body-sm text-canopux-silver">
            Packages can be combined or tailored, from a single landing page to
            full operations systems.{" "}
            <Link
              href="/services"
              className="text-canopux-white underline-offset-4 hover:underline"
            >
              Full services list
            </Link>
          </p>
        </div>
        <SectionDivider />
      </section>

      <section className="relative overflow-hidden bg-canopux-black">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-faint opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <div className="container-page relative pt-20 pb-20 sm:pt-28 sm:pb-24">
          <SectionReveal>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow">How we work</p>
                <h2 className="section-title mt-3 sm:mt-4">
                  <span className="block">From first call</span>
                  <span className="block">to launch day.</span>
                </h2>
              </div>
              <p className="max-w-md text-body text-canopux-silver">
                Four clear stages, with you in the loop at every one.
              </p>
            </div>
          </SectionReveal>
          <div className="mt-14 sm:mt-16">
            <ProcessTimeline />
          </div>
        </div>
        <SectionDivider />
      </section>

      <section className="surface-light">
        <div className="container-page pt-20 pb-12 sm:pt-28 sm:pb-16">
          <SectionReveal>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2 className="section-title mt-3 sm:mt-4">
                  <span className="block">Work that</span>
                  <span className="block">speaks for itself.</span>
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex min-h-11 items-center font-mono text-[11px] uppercase tracking-[0.2em] text-canopux-signal underline-offset-4 hover:underline"
              >
                Browse portfolio
              </Link>
            </div>
          </SectionReveal>

          <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:gap-6">
            {featuredWork.map((study, index) => (
              <SectionReveal key={study.slug} delay={(index % 2) * 120}>
                <Tilt className="rounded-2xl">
                <Link
                  href="/portfolio"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#171717] transition duration-300 hover:-translate-y-1 hover:bg-[#1c1c1c] hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)] motion-reduce:hover:translate-y-0"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden">
                    <Image
                      src={study.image}
                      alt={study.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-black/10 to-transparent" />
                  </div>

                  <div className="flex items-center justify-between gap-3 px-5 py-4 sm:gap-4 sm:px-6 sm:py-5">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-sans text-[14px] text-canopux-silver sm:text-[15px]">
                        {study.title}
                      </p>
                    </div>
                    <span className="inline-flex min-h-11 shrink-0 items-center pl-1 text-[14px] text-canopux-silver transition-colors group-hover:text-canopux-white sm:text-[15px]">
                      Explore
                      <span aria-hidden className="ml-1">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
                </Tilt>
              </SectionReveal>
            ))}
          </div>
        </div>
        <SectionDivider tone="light" />
      </section>

      <section className="bg-canopux-black">
        <div className="pt-20 pb-20 sm:pt-28 sm:pb-24">
          <SectionReveal>
            <div className="container-page flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow">Our stack</p>
                <h2 className="section-title mt-3 sm:mt-4">
                  <span className="block">Built on tools</span>
                  <span className="block">that last.</span>
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex min-h-11 items-center font-mono text-[11px] uppercase tracking-[0.2em] text-canopux-signal underline-offset-4 hover:underline"
              >
                See what we offer
              </Link>
            </div>
          </SectionReveal>
          <div className="mx-auto mt-6 hidden max-w-3xl md:block">
            <IconRing3D />
          </div>
          <div className="mt-12 sm:mt-14 md:mt-8">
            <TechMarquee />
          </div>
        </div>
      </section>

      <section
        className="relative bg-canopux-black bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg-image/quote comp.avif')" }}
      >
        <div className="absolute inset-0 bg-canopux-black/70" />
        <div className="container-page py-20 sm:py-32 lg:py-36 relative z-10">
          <SectionReveal>
            <figure className="mx-auto max-w-3xl text-center">
              <blockquote>
                <p className="font-display text-3xl font-semibold leading-[1.15] tracking-[-0.035em] text-canopux-white sm:text-4xl lg:text-5xl">
                  <WordReveal text="Technology should amplify the people running the business, not bury them in complexity." />
                </p>
              </blockquote>
              <figcaption className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-canopux-silver">
                Canopux
              </figcaption>
            </figure>
          </SectionReveal>
        </div>
        <SectionDivider />
      </section>

      <section className="surface-light">
        <div className="container-page pt-20 pb-20 sm:pt-28 sm:pb-28">
          <SectionReveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow">From the blog</p>
                <h2 className="section-title mt-4 max-w-md">
                  <span className="block">Practical notes</span>
                  <span className="block">for digital growth.</span>
                </h2>
              </div>
              <Link
                href="/blog"
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-canopux-signal underline-offset-4 hover:underline"
              >
                Read the blog
              </Link>
            </div>
          </SectionReveal>
          <div className="mt-16 divide-y divide-canopux-black/10 border-y border-canopux-black/10">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group relative isolate grid gap-4 py-10 sm:grid-cols-[1fr_auto] sm:gap-8"
              >
                <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-4 -right-4 -z-10 origin-left scale-x-0 rounded-2xl bg-[#f4f4f2] transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
                <span className="block">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-canopux-black/45">
                  {post.publishedAt} · {post.readingTimeMinutes} min read
                </p>
                <h3 className="mt-3 max-w-3xl font-display text-2xl font-semibold tracking-[-0.03em] text-canopux-black sm:text-3xl">
                  {post.title}
                </h3>
                <p className="mt-3 max-w-2xl text-body text-canopux-black/65">
                  {post.description}
                </p>
                </span>
                <span aria-hidden className="hidden h-12 w-12 items-center justify-center self-center rounded-full border border-canopux-black/15 text-canopux-black transition-all duration-300 group-hover:rotate-[-45deg] group-hover:border-canopux-black group-hover:bg-canopux-black group-hover:text-canopux-white sm:flex">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-light border-t border-canopux-black/10">
        <JsonLd data={faqJsonLd()} />
        <div className="container-page grid gap-10 pt-20 pb-24 sm:pt-28 sm:pb-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionReveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Questions</p>
              <h2 className="section-title mt-3 sm:mt-4">
                <span className="block">Good to know</span>
                <span className="block">before we start.</span>
              </h2>
              <p className="section-lead">
                Still unsure? Message us and someone from the team will reply.
              </p>
              <div className="mt-8">
                <Button href={siteConfig.whatsappUrl} external>
                  Ask on WhatsApp
                  <span aria-hidden className="text-base leading-none">→</span>
                </Button>
              </div>
            </div>
          </SectionReveal>
          <SectionReveal delay={120}>
            <Faq />
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
