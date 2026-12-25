"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { products } from "@/content/products";
import { siteConfig } from "@/lib/site";

const SCROLL_THRESHOLD = 72;

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function InlineNav({ pathname, label }: { pathname: string; label: string }) {
  return (
    <nav aria-label={label} className="hidden items-center gap-1 lg:flex">
      {siteConfig.nav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`group relative px-2 py-2.5 font-sans xl:px-3 text-[12px] font-semibold uppercase tracking-[0.14em] [text-shadow:0_1px_12px_rgba(0,0,0,0.85)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopux-signal ${
              active ? "text-canopux-white" : "text-canopux-white/85 hover:text-canopux-white"
            }`}
          >
            {item.label}
            <span
              aria-hidden
              className={`absolute inset-x-2 bottom-1 h-px xl:inset-x-3 origin-left bg-canopux-white transition-transform duration-300 ease-out motion-reduce:transition-none ${
                active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </Link>
        );
      })}
    </nav>
  );
}

function MenuButton({
  open,
  onClick,
  className = "",
}: {
  open: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`group inline-flex h-11 min-h-11 shrink-0 items-center gap-3 rounded-full border border-white/25 bg-black/30 backdrop-blur-md pl-4 pr-3.5 text-canopux-white transition-colors hover:border-white/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopux-signal ${className}`}
      aria-expanded={open}
      aria-controls="site-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={onClick}
    >
      <span aria-hidden className="font-mono text-[10px] uppercase tracking-[0.2em]">
        Menu
      </span>
      <span aria-hidden className="flex w-4 flex-col items-end gap-[5px]">
        <span className="block h-px w-4 bg-current" />
        <span className="block h-px w-2.5 bg-current transition-all duration-300 group-hover:w-4" />
      </span>
    </button>
  );
}

function SiteMenu({
  open,
  pathname,
  onClose,
}: {
  open: boolean;
  pathname: string;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (open) {
      panel.removeAttribute("inert");
      closeRef.current?.focus();
    } else {
      panel.setAttribute("inert", "");
    }
  }, [open]);

  const rise = (index: number) => ({
    transitionDelay: open ? `${140 + index * 55}ms` : "0ms",
  });
  const riseClass = `transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
    open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
  }`;

  return (
    <div
      ref={panelRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className={`fixed inset-0 z-[60] overflow-y-auto bg-black transition-[opacity,clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        open
          ? "pointer-events-auto opacity-100 [clip-path:inset(0_0_0_0)]"
          : "pointer-events-none opacity-0 [clip-path:inset(0_0_100%_0)]"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70rem_36rem_at_50%_120%,rgba(59,130,246,0.18),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-canopux-signal/60 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:96px_96px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />

      <div className="relative mx-auto flex min-h-full max-w-[90rem] flex-col px-5 pb-10 sm:px-8 lg:px-10">
        <div className="flex h-14 items-center justify-between gap-4 mt-[max(0.75rem,env(safe-area-inset-top))] sm:mt-[max(1.75rem,env(safe-area-inset-top))] sm:h-16 lg:mt-[max(2rem,env(safe-area-inset-top))]">
          <Logo variant="dark" className="shrink-0" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="group inline-flex h-11 min-h-11 items-center gap-3 rounded-full border border-white/20 pl-4 pr-3.5 text-canopux-white transition-colors hover:border-white/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopux-signal"
          >
            <span aria-hidden className="font-mono text-[10px] uppercase tracking-[0.2em]">
              Close
            </span>
            <span aria-hidden className="relative h-4 w-4 transition-transform duration-300 group-hover:rotate-90">
              <span className="absolute left-0 top-1/2 h-px w-4 rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-4 -rotate-45 bg-current" />
            </span>
          </button>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-14 pt-10 sm:pt-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:pt-16">
          <nav aria-label="Primary" className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-canopux-silver">
              Navigate
            </p>
            <ul className="mt-5 border-t border-white/10">
              {siteConfig.nav.map((item, index) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} style={rise(index)} className={`border-b border-white/10 ${riseClass}`}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className="group relative flex items-center gap-4 overflow-hidden py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-canopux-signal sm:gap-6 sm:py-4 lg:py-[min(1rem,1.6svh)]"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-white/[0.06] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                      />
                      <span
                        className={`w-7 font-mono text-[11px] tracking-[0.18em] transition-colors ${
                          active ? "text-canopux-signal" : "text-canopux-silver/60 group-hover:text-canopux-signal"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-display text-[2rem] font-semibold uppercase leading-none tracking-[-0.02em] transition-all duration-300 group-hover:translate-x-2 motion-reduce:group-hover:translate-x-0 sm:text-5xl lg:text-[min(3.6rem,6svh)] ${
                          active ? "text-canopux-white" : "text-canopux-white/55 group-hover:text-canopux-white"
                        }`}
                      >
                        {item.label}
                      </span>
                      {active ? (
                        <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-canopux-signal sm:inline">
                          Current
                        </span>
                      ) : null}
                      <span
                        aria-hidden
                        className="ml-auto -translate-x-3 pr-2 text-2xl text-canopux-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div style={rise(siteConfig.nav.length)} className={`flex min-w-0 flex-col gap-10 ${riseClass}`}>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-canopux-silver">
                Our products
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-3">
                {products.map((product) => (
                  <li key={product.slug} className="min-w-0">
                    <a
                      href={product.liveUrl ?? `/products#${product.slug}`}
                      target={product.liveUrl ? "_blank" : undefined}
                      rel={product.liveUrl ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3 pr-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopux-signal motion-reduce:hover:translate-y-0"
                    >
                      <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="96px"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          {product.logo ? (
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded ${product.logoBg ? "p-0.5" : ""}`}
                              style={product.logoBg ? { backgroundColor: product.logoBg } : undefined}
                            >
                              <Image
                                src={product.logo}
                                alt=""
                                width={20}
                                height={20}
                                className={product.logoBg ? "h-3 w-auto" : "h-full w-full object-cover"}
                              />
                            </span>
                          ) : null}
                          <span className="font-display text-base font-semibold text-canopux-white">
                            {product.title}
                          </span>
                        </span>
                        <span className="mt-1 block truncate text-body-sm text-canopux-silver">
                          {product.tagline}
                        </span>
                      </span>
                      <span aria-hidden className="text-canopux-silver transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-canopux-white">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-canopux-silver">
                  Say hello
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-3 block text-body text-canopux-white transition-colors hover:text-canopux-signal"
                >
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-body text-canopux-silver transition-colors hover:text-canopux-white"
                >
                  WhatsApp ↗
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-canopux-silver">
                  {siteConfig.office.label}
                </p>
                <p className="mt-3 text-body text-canopux-silver">{siteConfig.office.location}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-canopux-silver/60">
                  {siteConfig.office.timezone}
                </p>
              </div>
            </div>

            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-between rounded-full bg-canopux-white px-6 py-4 font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-canopux-black transition hover:opacity-90"
            >
              Let&apos;s build something
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const topHeaderRef = useRef<HTMLElement>(null);
  const floatingHeaderRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const top = topHeaderRef.current;
    const floating = floatingHeaderRef.current;
    if (top) {
      if (scrolled || open) top.setAttribute("inert", "");
      else top.removeAttribute("inert");
    }
    if (floating) {
      if (!scrolled || open) floating.setAttribute("inert", "");
      else floating.removeAttribute("inert");
    }
  }, [scrolled, open]);

  const toggle = () => setOpen((value) => !value);
  const close = () => setOpen(false);

  return (
    <>
      <header
        ref={topHeaderRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "pointer-events-none -translate-y-2 opacity-0"
            : "pointer-events-auto translate-y-0 opacity-100"
        }`}
      >
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 ${
            pathname.startsWith("/blog/")
              ? "h-[5.25rem] bg-black sm:h-[6.25rem] lg:h-[6.5rem]"
              : "h-36 bg-gradient-to-b from-black/80 via-black/40 to-transparent sm:h-44"
          }`}
        />
        <div className="relative mx-auto flex h-14 max-w-[90rem] items-center justify-between gap-4 px-5 mt-[max(0.75rem,env(safe-area-inset-top))] sm:mt-[max(1.75rem,env(safe-area-inset-top))] sm:h-16 sm:px-8 lg:mt-[max(2rem,env(safe-area-inset-top))] lg:px-10">
          <Logo variant="dark" priority className="shrink-0" />
          <div className="absolute left-1/2 -translate-x-1/2">
            <InlineNav pathname={pathname} label="Primary top" />
          </div>
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="hidden font-sans text-[13px] font-medium tracking-wide text-canopux-white/80 transition-colors hover:text-canopux-white 2xl:inline"
            >
              {siteConfig.email}
            </a>
            <MenuButton open={open} onClick={toggle} />
          </div>
        </div>
      </header>

      <header
        ref={floatingHeaderRef}
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        }`}
        aria-hidden={!scrolled}
      >
        <div className="pointer-events-auto mx-auto w-full max-w-[56rem] px-4 pt-[max(1rem,calc(env(safe-area-inset-top)+0.35rem))] sm:max-w-[60rem] sm:px-5 sm:pt-[max(1.25rem,calc(env(safe-area-inset-top)+0.5rem))] lg:max-w-[64rem] lg:px-6">
          <div className="relative overflow-hidden rounded-full border border-white/10 bg-black/70 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="flex h-14 items-center justify-between gap-3 pl-5 pr-2">
              <Logo variant="dark" className="shrink-0" />
              <InlineNav pathname={pathname} label="Primary floating" />
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={siteConfig.whatsappUrl}
                  tabIndex={scrolled ? 0 : -1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hidden min-h-10 items-center gap-2 rounded-full bg-canopux-white px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-canopux-black transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-canopux-signal sm:inline-flex"
                >
                  Let&apos;s build
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                </a>
                <MenuButton open={open} onClick={toggle} className="lg:hidden" />
              </div>
            </div>
            <span
              ref={progressRef}
              aria-hidden
              className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-canopux-signal to-canopux-white/80"
            />
          </div>
        </div>
      </header>

      <SiteMenu open={open} pathname={pathname} onClose={close} />
    </>
  );
}
