import { HeroIndex } from "@/components/fx/HeroIndex";
import Link from "next/link";
import { MediaBleed } from "@/components/ui/MediaBleed";
import { LiveTime } from "@/components/ui/LiveTime";
import { Spotlight } from "@/components/fx/Spotlight";
import { WireGlobe } from "@/components/fx/WireGlobe";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getAllPosts } from "@/content/blog";
import {
  aboutHighlights,
  milestones,
  mission,
  teamCapabilities,
  values,
} from "@/content/team";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "About Canopux, Digital Partners for Small Business",
  description:
    "Canopux helps small businesses grow with digital presence, custom apps, analytics, automation, and AI. Founded in 2023 and headquartered in Bhubaneswar, Odisha, India.",
  path: "/about",
  keywords: [
    "about Canopux",
    "small business digital partner",
    "Bhubaneswar software company",
    "Odisha IT company",
    "software development India",
  ],
});

function formatPostDate(isoDate: string) {
  const date = new Date(`${isoDate}T12:00:00`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function AboutPage() {
  const latestPosts = getAllPosts().slice(0, 4);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section>
        <MediaBleed
          label="about hero"
          alt="Placeholder full-bleed hero for Canopux about"
          aspect="tall"
          kenBurns
          overlay="heavy"
          tone="dark"
          src="/bg-image/about-comp.avif"
        >
          <div className="hero-stagger container-page flex min-h-[100svh] flex-col justify-center pb-16 pt-24 sm:pb-20 sm:pt-28 md:pb-32">
            <p className="eyebrow">{mission.eyebrow}</p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              <span className="block text-canopux-white">
                {mission.headlinePrimary}
              </span>
              <span className="block text-canopux-silver">
                {mission.headlineSecondary}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-canopux-silver/80 sm:text-lg">
              {mission.body}
            </p>
          </div>
          <HeroIndex items={[{ label: "What drives us", value: "Our values", href: "#values" }, { label: "Where we are", value: "Bhubaneswar office", href: "#office" }, { label: "Since 2023", value: "Our journey", href: "#journey" }, { label: "Who builds", value: "The team", href: "#team" }]} />
        </MediaBleed>
      </section>

      <section className="bg-canopux-black pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pt-24">
        <div className="container-page">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {aboutHighlights.map((item, index) => {
              const external = item.href.startsWith("http");
              const cardClass =
                "group relative flex h-full min-h-[14rem] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.06] bg-[#111113] p-6 transition duration-300 hover:-translate-y-1 hover:bg-[#151517] motion-reduce:hover:translate-y-0 sm:p-7";
              const content = (
                <>
                  <div>
                    <h2 className="font-display text-xl font-semibold tracking-[-0.03em] text-canopux-white">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-canopux-silver">
                      {item.summary}
                    </p>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-1.5 text-[15px] text-canopux-silver transition-colors group-hover:text-canopux-white">
                    {item.cta}
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </>
              );

              return (
                <SectionReveal key={item.title} delay={(index % 4) * 90}>
                  <Spotlight className="rounded-2xl">
                  {external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cardClass}
                    >
                      {content}
                    </a>
                  ) : (
                    <Link href={item.href} className={cardClass}>
                      {content}
                    </Link>
                  )}
                  </Spotlight>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="values" className="scroll-mt-24 bg-canopux-black pb-24 sm:pb-32">
        <div className="container-page">
          <SectionReveal>
            <p className="eyebrow">At our core</p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.035em] text-canopux-white sm:text-4xl lg:text-5xl">
              A focused team connected by curiosity and delivery.
            </h2>
          </SectionReveal>

          <ul className="mt-14 border-t border-canopux-line">
            {values.map((value) => (
                <li key={value.title} className="group relative isolate grid gap-3 border-b border-canopux-line py-8 md:grid-cols-[1fr_1.2fr] md:gap-12 md:py-10">
                  <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-gradient-to-r from-canopux-signal/[0.08] to-transparent transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none" />
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-canopux-white transition-transform duration-500 group-hover:translate-x-2 motion-reduce:group-hover:translate-x-0 sm:text-3xl">
                    {value.title}
                  </h3>
                  <p className="max-w-xl text-body leading-relaxed text-canopux-silver md:text-[1.0625rem]">
                    {value.description}
                  </p>
                </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="office" className="scroll-mt-24 border-y border-canopux-line bg-canopux-black py-24 sm:py-32">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <SectionReveal>
            <p className="eyebrow">Offices</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold tracking-[-0.035em] text-canopux-white sm:text-4xl lg:text-5xl">
              <span className="block">Built for collaboration.</span>
            </h2>
            <p className="mt-5 max-w-lg text-body leading-relaxed text-canopux-silver">
              We work closely with founders and operators, prioritizing clear
              communication and fast feedback loops on every project.
            </p>
          </SectionReveal>

          <SectionReveal>
            <div className="relative overflow-hidden rounded-2xl border border-canopux-line bg-[#0d0d0f] p-7 sm:p-8">
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-faint opacity-70 [mask-image:radial-gradient(circle_at_78%_30%,black,transparent_65%)]" />
              <div className="pointer-events-none absolute -right-14 top-16 w-52 opacity-40 sm:-right-20 sm:w-56 sm:opacity-100">
                <WireGlobe marker={{ lat: 20.3, lon: 85.8 }} meridians={10} speed={40} />
              </div>
              <div className="relative flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-canopux-silver">
                  Headquarters
                </p>
                <LiveTime />
              </div>
              <h3 className="relative mt-16 font-display text-4xl font-semibold uppercase tracking-[-0.03em] text-canopux-white">
                Bhubaneswar
              </h3>
              <p className="relative mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-canopux-silver/70">
                20.29° N · 85.82° E
              </p>
              <p className="relative mt-3 text-body text-canopux-silver">
                {siteConfig.office.location}
              </p>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-6 inline-flex items-center gap-1.5 text-[15px] text-canopux-silver transition-colors hover:text-canopux-white"
              >
                {siteConfig.phone}
                <span aria-hidden>→</span>
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section id="journey" className="scroll-mt-24 bg-canopux-black py-24 sm:py-32">
        <div className="container-page">
          <SectionReveal>
            <p className="eyebrow">Our path of progress</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold tracking-[-0.035em] text-canopux-white sm:text-4xl">
              From founding to systems that ship.
            </h2>
          </SectionReveal>

          <ol className="relative mt-14">
            <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-canopux-signal via-white/20 to-transparent sm:left-[calc(7rem+2rem+5px)]" />
            {milestones.map((item, index) => (
              <li
                key={item.title}
                style={{ animationDelay: `${index * 80}ms` }}
                className="animate-fade-rise group relative grid gap-3 py-7 pl-8 sm:grid-cols-[7rem_1fr] sm:gap-8 sm:pl-0"
              >
                <span aria-hidden className="absolute left-0 top-9 h-[11px] w-[11px] rounded-full border border-canopux-signal bg-canopux-black transition-all duration-300 group-hover:bg-canopux-signal group-hover:shadow-[0_0_14px_3px_rgba(59,130,246,0.55)] sm:left-[calc(7rem+2rem)]" />
                <p className="pt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-canopux-silver">
                  {item.date}
                </p>
                <div className="sm:pl-10">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-canopux-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-body text-canopux-silver">
                    {item.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="team" className="scroll-mt-24 border-t border-canopux-line bg-canopux-black pb-24 pt-20 sm:pb-32">
        <div className="container-page">
          <SectionReveal>
            <p className="eyebrow">Team expertise</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-canopux-white sm:text-4xl">
              Capacity behind the delivery.
            </h2>
          </SectionReveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {teamCapabilities.map((member) => (
              <Spotlight key={member.area} className="rounded-2xl">
              <article
                className="h-full rounded-2xl border border-white/[0.06] bg-[#111113] p-6 sm:p-7"
              >
                <p className="font-display text-2xl font-semibold tracking-[-0.04em] text-canopux-white">
                  {member.capacity}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.02em] text-canopux-white">
                  {member.area}
                </h3>
                <p className="mt-3 text-body-sm text-canopux-silver">
                  {member.description}
                </p>
              </article>
              </Spotlight>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-canopux-line bg-canopux-black py-24 sm:py-32">
        <div className="container-page">
          <SectionReveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-canopux-white sm:text-4xl">
                Latest blogs
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-[15px] text-canopux-silver transition-colors hover:text-canopux-white"
              >
                View all
                <span aria-hidden>→</span>
              </Link>
            </div>
          </SectionReveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group relative flex min-h-[11rem] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.06] bg-[#111113] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#151517] motion-reduce:hover:translate-y-0 sm:p-7"
              >
                <span aria-hidden className="absolute right-6 top-6 text-canopux-silver transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-canopux-white">↗</span>
                <h3 className="pr-8 font-display text-lg font-semibold tracking-[-0.03em] text-canopux-white transition-opacity group-hover:opacity-90 sm:text-xl">
                  {post.title}
                </h3>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-canopux-silver">
                  {formatPostDate(post.publishedAt)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
