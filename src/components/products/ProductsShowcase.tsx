"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Product } from "@/content/products";
import { siteConfig } from "@/lib/site";
import { SectionReveal } from "@/components/ui/SectionReveal";

type ProductsShowcaseProps = {
  products: Product[];
};

type OriginRect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

function usePrefersReducedMotion() {
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduceMotion;
}

export function ProductsShowcase({ products }: ProductsShowcaseProps) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [origin, setOrigin] = useState<OriginRect | null>(null);
  const [phase, setPhase] = useState<"idle" | "opening" | "open" | "closing">(
    "idle",
  );
  const reduceMotion = usePrefersReducedMotion();
  const cardRefs = useRef<Map<string, HTMLElement>>(new Map());
  const titleId = useId();
  const closeTimer = useRef<number | null>(null);

  const active = products.find((product) => product.slug === activeSlug) ?? null;
  const isExpanded = phase !== "idle" && active !== null;

  const clearCloseTimer = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const close = useCallback(() => {
    if (phase === "closing" || phase === "idle") return;
    clearCloseTimer();
    if (reduceMotion) {
      setPhase("idle");
      setActiveSlug(null);
      setOrigin(null);
      window.history.replaceState(null, "", "/products");
      return;
    }
    setPhase("closing");
    closeTimer.current = window.setTimeout(() => {
      setPhase("idle");
      setActiveSlug(null);
      setOrigin(null);
      window.history.replaceState(null, "", "/products");
      closeTimer.current = null;
    }, 420);
  }, [phase, reduceMotion]);

  const open = useCallback(
    (slug: string, fromHash = false) => {
      clearCloseTimer();
      const node = cardRefs.current.get(slug);
      const rect = node?.getBoundingClientRect();
      if (rect && !fromHash) {
        setOrigin({
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        });
      } else {
        setOrigin(null);
      }
      setActiveSlug(slug);
      setPhase(reduceMotion || fromHash ? "open" : "opening");
      window.history.replaceState(null, "", `/products#${slug}`);
    },
    [reduceMotion],
  );

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    if (products.some((product) => product.slug === hash)) {
      open(hash, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isExpanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isExpanded]);

  useEffect(() => {
    if (!isExpanded) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isExpanded, close]);

  useLayoutEffect(() => {
    if (phase !== "opening") return;
    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setPhase("open"));
    });
    return () => window.cancelAnimationFrame(frame);
  }, [phase]);

  useEffect(() => () => clearCloseTimer(), []);

  const overlayStyle = ((): CSSProperties => {
    const base: CSSProperties = {
      transitionProperty: "transform, opacity",
      transitionDuration: reduceMotion ? "0ms" : "420ms",
      transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
    };

    if (!origin || typeof window === "undefined" || reduceMotion) {
      return {
        ...base,
        transform: "translate(0px, 0px) scale(1)",
        opacity: phase === "closing" ? 0 : 1,
      };
    }

    const targetWidth = Math.min(720, window.innerWidth - 32);
    const viewportHeight =
      window.visualViewport?.height ?? window.innerHeight;
    const targetHeight = Math.min(viewportHeight * 0.86, 740);
    const targetLeft = (window.innerWidth - targetWidth) / 2;
    const targetTop = (viewportHeight - targetHeight) / 2;

    const scale = Math.max(
      origin.width / targetWidth,
      origin.height / targetHeight,
    );

    const dx =
      origin.left + origin.width / 2 - (targetLeft + targetWidth / 2);
    const dy =
      origin.top + origin.height / 2 - (targetTop + targetHeight / 2);

    if (phase === "opening" || phase === "closing") {
      return {
        ...base,
        transform: `translate(${dx}px, ${dy}px) scale(${scale})`,
        opacity: phase === "closing" ? 0.85 : 1,
      };
    }

    return {
      ...base,
      transform: "translate(0px, 0px) scale(1)",
      opacity: 1,
    };
  })();

  return (
    <>
      <div className="container-page pb-12 pt-16 sm:pb-16 sm:pt-24">
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {products.map((product, index) => (
            <SectionReveal key={product.slug} className="h-full" delay={index * 120}>
              <article
                id={product.slug}
                ref={(node) => {
                  if (node) cardRefs.current.set(product.slug, node);
                  else cardRefs.current.delete(product.slug);
                }}
                className="group scroll-mt-32 flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#171717] transition duration-500 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_24px_64px_rgba(0,0,0,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:scroll-mt-28"
              >
                <button
                  type="button"
                  onClick={() => open(product.slug)}
                  className="relative block aspect-[16/10] w-full overflow-hidden text-left"
                  aria-label={`Learn more about ${product.title}`}
                >
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/10 to-transparent" />
                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-canopux-white backdrop-blur-md sm:left-6 sm:top-6">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none" aria-hidden />
                    Live
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-6 pt-2 sm:p-8 sm:pt-3">
                  <div className="flex items-center gap-3">
                    {product.logo ? (
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl ring-1 ring-white/10 ${product.logoBg ? "p-2" : ""}`}
                        style={product.logoBg ? { backgroundColor: product.logoBg } : undefined}
                      >
                        <Image
                          src={product.logo}
                          alt=""
                          width={44}
                          height={44}
                          className={product.logoBg ? "h-6 w-auto" : "h-full w-full object-cover"}
                        />
                      </span>
                    ) : (
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] font-display text-base font-semibold text-canopux-white ring-1 ring-white/10" aria-hidden>
                        {product.title.slice(0, 2)}
                      </span>
                    )}
                    <div className="min-w-0">
                      <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-canopux-white sm:text-[1.65rem]">
                        {product.title}
                      </h2>
                      <p className="truncate text-[13px] text-canopux-silver">{product.tagline}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-[15px] leading-relaxed text-canopux-silver">
                    {product.summary}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
                    <button
                      type="button"
                      onClick={() => open(product.slug)}
                      className="inline-flex min-h-11 items-center gap-1.5 text-[15px] text-canopux-silver transition-colors hover:text-canopux-white"
                    >
                      Learn more
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                    </button>
                    {product.liveUrl ? (
                      <a
                        href={product.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-canopux-white px-4 text-[14px] font-semibold text-canopux-black transition-opacity hover:opacity-90"
                      >
                        {product.liveLabel ?? "View live product"}
                        <span aria-hidden>↗</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={200}>
          <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-dashed border-canopux-line p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-xl font-semibold tracking-[-0.03em] text-canopux-white sm:text-2xl">
                Explore our work
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-canopux-silver">
                See how these systems ship in real institutes, retail, and operations projects.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex min-h-11 w-fit shrink-0 items-center gap-1.5 text-[15px] text-canopux-silver transition-colors hover:text-canopux-white"
            >
              View all case studies
              <span aria-hidden>→</span>
            </Link>
          </div>
        </SectionReveal>
      </div>

      {isExpanded && active && (
        <div className="fixed inset-0 z-[60]" role="presentation">
          <button
            type="button"
            aria-label="Close product details"
            className={`absolute inset-0 bg-black/70 backdrop-blur-[2px] transition-opacity duration-300 ${
              phase === "open" ? "opacity-100" : "opacity-0"
            }`}
            onClick={close}
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="pointer-events-none absolute inset-0 flex items-center justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-6"
          >
            <div
              className="pointer-events-auto relative flex max-h-[86dvh] w-full max-w-[45rem] origin-center flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171717] shadow-[0_32px_96px_rgba(0,0,0,0.65)] sm:max-h-[86vh]"
              style={overlayStyle}
            >
              <div className="relative h-36 shrink-0 overflow-hidden sm:h-48">
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="720px"
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-black/40 to-black/25" />
                <button
                  type="button"
                  onClick={close}
                  className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-canopux-white backdrop-blur-sm transition-colors hover:bg-black/70 sm:right-4 sm:top-4"
                  aria-label="Close"
                >
                  <span aria-hidden className="text-lg leading-none">
                    ×
                  </span>
                </button>
              </div>

              <div
                className={`flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8 ${
                  phase === "open"
                    ? "opacity-100 transition-opacity duration-300 delay-100"
                    : "opacity-0"
                }`}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-canopux-silver">
                  {active.audience}
                </p>
                <h2
                  id={titleId}
                  className="mt-3 font-display text-3xl font-semibold tracking-[-0.035em] text-canopux-white sm:text-4xl"
                >
                  {active.title}
                </h2>
                <p className="mt-2 text-lg text-canopux-silver">{active.tagline}</p>
                <p className="mt-5 text-body leading-relaxed text-canopux-silver">
                  {active.detail}
                </p>

                {active.uniqueness ? (
                  <p className="mt-4 text-body leading-relaxed text-canopux-silver/80">
                    {active.uniqueness}
                  </p>
                ) : null}

                <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-canopux-silver">
                  Features included
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {active.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-body text-canopux-silver"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-canopux-white" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {active.stack && active.stack.length > 0 ? (
                  <>
                    <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-canopux-silver">
                      Tech stack
                    </h3>
                    <p className="mt-3 text-body-sm text-canopux-silver">
                      {active.stack.join(" · ")}
                    </p>
                  </>
                ) : null}

                <p className="mt-8 border-t border-white/10 pt-6 text-body-sm text-canopux-silver">
                  <span className="font-display font-semibold text-canopux-white">
                    Outcome:{" "}
                  </span>
                  {active.outcome}
                </p>

                <div className="mt-8 flex flex-wrap gap-3 pb-2">
                  {active.liveUrl ? (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-lg bg-canopux-white px-5 py-2.5 font-sans text-sm font-semibold text-canopux-black transition-opacity hover:opacity-90"
                    >
                      {active.liveLabel ?? "View live product"}
                      <span aria-hidden className="ml-2">
                        →
                      </span>
                    </a>
                  ) : (
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-lg bg-canopux-white px-5 py-2.5 font-sans text-sm font-semibold text-canopux-black transition-opacity hover:opacity-90"
                    >
                      Ask about this product
                      <span aria-hidden className="ml-2">
                        →
                      </span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex items-center justify-center rounded-lg border border-white/20 px-5 py-2.5 font-sans text-sm font-semibold text-canopux-white transition-colors hover:bg-white/5"
                  >
                    Back to products
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
