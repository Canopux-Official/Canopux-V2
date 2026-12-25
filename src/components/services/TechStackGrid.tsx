import { IconRing3D } from "@/components/fx/IconRing3D";
import { Spotlight } from "@/components/fx/Spotlight";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { techStack } from "@/content/techStack";

export function TechStackGrid() {
  return (
    <section className="border-t border-canopux-line bg-canopux-black py-20 sm:py-28">
      <div className="container-page">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr]">
        <SectionReveal>
            <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-[-0.035em] text-canopux-white sm:text-4xl lg:text-5xl">
              Stacks we ship with
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-canopux-silver sm:text-lg">
              Modern foundations for web, mobile, AI, and infrastructure, chosen
              for speed, clarity, and long-term maintainability.
            </p>
          </SectionReveal>
          <div className="hidden lg:block">
            <IconRing3D />
          </div>
        </div>

        <div className="mt-14 grid gap-3 sm:mt-16 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {techStack.map((item, index) => (
            <SectionReveal key={item.id} delay={(index % 3) * 80}>
              <Spotlight className="rounded-2xl">
              <div className="flex h-full gap-4 rounded-2xl border border-white/[0.06] bg-[#0d0d0f] p-5 sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">{item.icon}</div>
                <div className="min-w-0">
                  <h3 className="font-sans text-[15px] font-semibold text-canopux-white sm:text-base">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-canopux-silver sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </div>
              </Spotlight>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
