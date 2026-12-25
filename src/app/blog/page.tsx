import { HeroIndex } from "@/components/fx/HeroIndex";
import { PageBook } from "@/components/fx/PageBook";
import { getAllPosts } from "@/content/blog";
import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { MediaBleed } from "@/components/ui/MediaBleed";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { paginatePosts } from "@/content/blog";
import { buildMetadata } from "@/lib/metadata";

type BlogIndexProps = {
  searchParams: { page?: string };
};

export function generateMetadata({
  searchParams,
}: BlogIndexProps): Metadata {
  const requestedPage = Number.parseInt(searchParams.page ?? "1", 10);
  const page =
    Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  if (page > 1) {
    return buildMetadata({
      title: `Blog, page ${page}`,
      description:
        "Practical articles from Canopux on maintainable web stacks, AI feature adoption, and cloud foundations for growing product teams.",
      path: `/blog?page=${page}`,
      noIndex: true,
      keywords: [
        "software engineering blog",
        "web development",
        "AI product",
        "DevOps",
      ],
    });
  }

  return buildMetadata({
    title: "Blog, Web, App & AI Delivery Notes",
    description:
      "Practical articles from Canopux on maintainable web stacks, AI feature adoption, and cloud foundations for growing product teams.",
    path: "/blog",
    keywords: [
      "software engineering blog",
      "web development",
      "AI product",
      "DevOps",
    ],
  });
}

export default function BlogIndexPage({ searchParams }: BlogIndexProps) {
  const requestedPage = Number.parseInt(searchParams.page ?? "1", 10);
  const { posts, currentPage, totalPages } = paginatePosts(
    Number.isFinite(requestedPage) ? requestedPage : 1,
    6,
  );

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <section>
        <MediaBleed
          label="blog hero environment"
          alt="Dark abstract environment representing Canopux engineering insights"
          aspect="tall"
          kenBurns
          overlay="heavy"
          tone="dark"
          src="/bg-image/blog-comp.avif"
        >
          <div className="hero-stagger container-page flex min-h-[100svh] flex-col justify-center pb-16 pt-24 sm:pb-20 sm:pt-28 md:pb-32">
            <p className="eyebrow">Our blog</p>
            <h1 className="mt-5 max-w-2xl">
              <span className="block font-display text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-canopux-white sm:text-5xl lg:text-6xl">
                Insights
              </span>
              <span className="mt-5 block max-w-xl text-base leading-relaxed text-canopux-silver sm:text-lg">
                for curious builders.
              </span>
            </h1>
          </div>
          <div className="pointer-events-none absolute right-[4%] top-[46%] hidden -translate-y-1/2 lg:block xl:right-[8%]">
            <PageBook className="text-[15px] xl:text-[17px]" />
          </div>
          <HeroIndex items={getAllPosts().slice(0, 4).map((post) => ({ label: post.tags[0] ?? "Article", value: post.title, href: `/blog/${post.slug}` }))} />
        </MediaBleed>
      </section>

      <section className="surface-light">
        <div className="container-page pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-24">
          <div className="divide-y divide-canopux-black/10 border-y border-canopux-black/10">
            {posts.map((post) => (
              <article key={post.slug} className="group relative isolate grid gap-4 py-10 sm:grid-cols-[1fr_auto] sm:gap-8 sm:py-12">
                <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-4 -right-4 -z-10 origin-left scale-x-0 rounded-2xl bg-[#f4f4f2] transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
                <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-canopux-black/45">
                  <time dateTime={`${post.publishedAt}T00:00:00+05:30`}>
                    {post.publishedAt}
                  </time>
                  {" · "}
                  {post.readingTimeMinutes} min read
                </p>
                <h2 className="mt-4 max-w-3xl font-display text-2xl font-semibold tracking-[-0.03em] text-canopux-black sm:text-3xl">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-opacity hover:opacity-70"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-4 max-w-2xl text-body text-canopux-black/65">
                  {post.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-canopux-black/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-canopux-black/55"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-6 inline-flex font-mono text-[11px] uppercase tracking-[0.2em] text-canopux-signal underline-offset-4 hover:underline"
                >
                  Read article
                </Link>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  aria-hidden
                  tabIndex={-1}
                  className="hidden h-12 w-12 items-center justify-center self-center rounded-full border border-canopux-black/15 text-canopux-black transition-all duration-300 group-hover:rotate-[-45deg] group-hover:border-canopux-black group-hover:bg-canopux-black group-hover:text-canopux-white sm:flex"
                >
                  →
                </Link>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Blog pagination"
              className="mt-14 flex flex-wrap items-center justify-center gap-3"
            >
              <Button
                href={currentPage > 1 ? `/blog?page=${currentPage - 1}` : "/blog"}
                variant="secondary"
                className={`!border-canopux-black !text-canopux-black hover:!bg-canopux-black hover:!text-canopux-white ${
                  currentPage === 1 ? "pointer-events-none opacity-40" : ""
                }`}
              >
                Previous
              </Button>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-canopux-black/50">
                Page {currentPage} of {totalPages}
              </p>
              <Button
                href={
                  currentPage < totalPages
                    ? `/blog?page=${currentPage + 1}`
                    : `/blog?page=${totalPages}`
                }
                variant="secondary"
                className={`!border-canopux-black !text-canopux-black hover:!bg-canopux-black hover:!text-canopux-white ${
                  currentPage === totalPages ? "pointer-events-none opacity-40" : ""
                }`}
              >
                Next
              </Button>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
