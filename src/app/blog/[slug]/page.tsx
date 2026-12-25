import Link from "next/link";
import { notFound } from "next/navigation";
import {
  JsonLd,
  articleJsonLd,
  breadcrumbJsonLd,
} from "@/components/seo/JsonLd";
import { getAllPosts, getPostBySlug, getPostPlainText } from "@/content/blog";
import { absoluteUrl, buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

type BlogPostPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogPostPageProps) {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return buildMetadata({
      title: "Article not found",
      description: "The requested blog post could not be found.",
      path: `/blog/${params.slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
    tags: post.tags,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
    section: post.tags[0],
    authors: [siteConfig.name],
  });
}

function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDisplayDate(isoDate: string) {
  return new Date(`${isoDate}T12:00:00+05:30`).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const shareUrl = absoluteUrl(`/blog/${post.slug}`);
  const shareText = encodeURIComponent(post.title);
  const encodedUrl = encodeURIComponent(shareUrl);
  const wordCount = getPostPlainText(post.content)
    .split(/\s+/)
    .filter(Boolean).length;
  const headings = post.content.flatMap((block) =>
    typeof block !== "string" && "heading" in block ? [block.heading] : [],
  );
  const related = getAllPosts()
    .filter((item) => item.slug !== post.slug)
    .sort((a, b) => b.tags.filter((tag) => post.tags.includes(tag)).length - a.tags.filter((tag) => post.tags.includes(tag)).length)
    .slice(0, 2);
  const publishedIso = `${post.publishedAt}T00:00:00+05:30`;
  const modifiedIso = `${post.updatedAt ?? post.publishedAt}T00:00:00+05:30`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.description,
          path: `/blog/${post.slug}`,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
          tags: post.tags,
          wordCount,
        })}
      />

      <article
        className="surface-light min-h-screen pt-[5.25rem] sm:pt-[6.25rem] lg:pt-[6.5rem]"
        itemScope
        itemType="https://schema.org/Article"
      >
        <div className="container-page py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-body-sm text-canopux-black/45">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
              <li>
                <Link href="/" className="hover:text-canopux-black">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/blog" className="hover:text-canopux-black">
                  Blog
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-canopux-black/70">{post.title}</li>
            </ol>
          </nav>

          <header className="hero-stagger mt-10 max-w-4xl border-b border-canopux-black/10 pb-12">
            <p className="eyebrow">Article</p>
            <h1
              className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-canopux-black sm:text-5xl lg:text-6xl"
              itemProp="headline"
            >
              {post.title}
            </h1>
            <p
              className="mt-6 text-body text-canopux-black/65 sm:text-[1.0625rem]"
              itemProp="description"
            >
              {post.description}
            </p>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-canopux-black/45">
              <time dateTime={publishedIso} itemProp="datePublished">
                {formatDisplayDate(post.publishedAt)}
              </time>
              {post.updatedAt ? (
                <>
                  {" · Updated "}
                  <time dateTime={modifiedIso} itemProp="dateModified">
                    {formatDisplayDate(post.updatedAt)}
                  </time>
                </>
              ) : (
                <meta itemProp="dateModified" content={modifiedIso} />
              )}
              {" · "}
              <span itemProp="timeRequired">{post.readingTimeMinutes} min read</span>
              {" · "}
              <span itemProp="author" itemScope itemType="https://schema.org/Organization">
                <span itemProp="name">{siteConfig.name}</span>
              </span>
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-canopux-black/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-canopux-black/55"
                >
                  <span itemProp="keywords">{tag}</span>
                </li>
              ))}
            </ul>
          </header>

          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
          <div className="max-w-3xl space-y-6" itemProp="articleBody">
            {post.content.map((block, index) => {
              if (typeof block === "string") {
                return (
                  <p
                    key={`p-${index}-${block.slice(0, 24)}`}
                    className="text-body leading-relaxed text-canopux-black/70 sm:text-[1.0625rem]"
                  >
                    {block}
                  </p>
                );
              }

              if ("heading" in block) {
                return (
                  <h2
                    key={`h-${index}-${block.heading}`}
                    id={headingId(block.heading)}
                    className="!mt-12 scroll-mt-28 font-display text-2xl font-semibold tracking-[-0.03em] text-canopux-black first:!mt-0 sm:text-3xl"
                  >
                    {block.heading}
                  </h2>
                );
              }

              return (
                <ul
                  key={`l-${index}-${block.list[0]?.slice(0, 16) ?? index}`}
                  className="space-y-2.5 pl-1"
                >
                  {block.list.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-body leading-relaxed text-canopux-black/70 sm:text-[1.0625rem]"
                    >
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-canopux-black/40"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            })}
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-8">
              {headings.length > 0 ? (
                <nav aria-label="On this page">
                  <p className="eyebrow">On this page</p>
                  <ol className="mt-4 space-y-1 border-l border-canopux-black/10">
                    {headings.map((heading) => (
                      <li key={heading}>
                        <a
                          href={`#${headingId(heading)}`}
                          className="-ml-px block border-l border-transparent py-1.5 pl-4 text-body-sm text-canopux-black/55 transition-colors hover:border-canopux-signal hover:text-canopux-black"
                        >
                          {heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}
              <div>
                <p className="eyebrow">Share</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    className="rounded-full border border-canopux-black/15 px-3.5 py-1.5 text-[13px] text-canopux-black/70 transition-colors hover:border-canopux-black hover:bg-canopux-black hover:text-canopux-white"
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                  <a
                    className="rounded-full border border-canopux-black/15 px-3.5 py-1.5 text-[13px] text-canopux-black/70 transition-colors hover:border-canopux-black hover:bg-canopux-black hover:text-canopux-white"
                    href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${shareText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    X
                  </a>
                </div>
              </div>
              <div className="rounded-2xl bg-canopux-black p-5 text-canopux-white">
                <p className="font-display text-lg font-semibold tracking-[-0.02em]">Planning something similar?</p>
                <p className="mt-2 text-body-sm text-canopux-silver">Tell us about your business and we will suggest a starting point.</p>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex rounded-full bg-canopux-white px-4 py-2 text-[13px] font-semibold text-canopux-black transition hover:opacity-90"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </aside>
          </div>

          {related.length > 0 ? (
            <section className="mt-20 border-t border-canopux-black/10 pt-12">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-canopux-black sm:text-3xl">Keep reading</h2>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group relative flex min-h-[12rem] flex-col justify-between rounded-2xl border border-canopux-black/10 bg-[#f6f6f4] p-6 transition duration-300 hover:-translate-y-1 hover:border-canopux-black/25 hover:bg-white hover:shadow-[0_24px_50px_-28px_rgba(0,0,0,0.35)] motion-reduce:hover:translate-y-0 sm:p-7"
                  >
                    <span className="pr-10 font-display text-xl font-semibold tracking-[-0.03em] text-canopux-black">{item.title}</span>
                    <span className="mt-6 text-body-sm text-canopux-black/55">{item.readingTimeMinutes} min read</span>
                    <span aria-hidden className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full border border-canopux-black/15 text-canopux-black transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-canopux-black group-hover:text-canopux-white">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <footer className="mt-16 max-w-3xl border-t border-canopux-black/10 pt-10 pb-20 lg:hidden">
            <h2 className="font-display text-xl font-semibold tracking-[-0.03em] text-canopux-black">
              Share this article
            </h2>
            <div className="mt-5 flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.16em]">
              <a
                className="text-canopux-black/55 transition-opacity hover:text-canopux-black"
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="text-canopux-black/55 transition-opacity hover:text-canopux-black"
                href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${shareText}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                X / Twitter
              </a>
              <a
                className="text-canopux-black/55 transition-opacity hover:text-canopux-black"
                href={`mailto:?subject=${shareText}&body=${encodedUrl}`}
              >
                Email
              </a>
            </div>
            <Link
              href="/blog"
              className="mt-10 inline-flex font-mono text-[11px] uppercase tracking-[0.2em] text-canopux-signal underline-offset-4 hover:underline"
            >
              Back to blog
            </Link>
          </footer>
        </div>
      </article>
    </>
  );
}
