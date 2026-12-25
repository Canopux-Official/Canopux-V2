import { faqs } from "@/content/process";

export function Faq({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className={`divide-y border-y ${dark ? "divide-white/10 border-white/10" : "divide-canopux-black/10 border-canopux-black/10"}`}>
      {faqs.map((item, index) => (
        <details key={item.q} className="group" open={index === 0}>
          <summary
            className={`flex cursor-pointer list-none items-center gap-5 py-6 transition-colors [&::-webkit-details-marker]:hidden ${
              dark ? "text-canopux-white hover:text-canopux-white" : "text-canopux-black"
            }`}
          >
            <span className="flex-1 font-display text-lg font-semibold tracking-[-0.02em] sm:text-xl">{item.q}</span>
            <span
              aria-hidden
              className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-open:rotate-45 group-open:border-canopux-signal group-open:bg-canopux-signal group-open:text-canopux-white ${
                dark ? "border-white/20" : "border-canopux-black/15"
              }`}
            >
              <span className="absolute h-px w-3.5 bg-current" />
              <span className="absolute h-3.5 w-px bg-current" />
            </span>
          </summary>
          <p className={`max-w-3xl pb-7 pr-14 text-body ${dark ? "text-canopux-silver" : "text-canopux-black/65"}`}>
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
