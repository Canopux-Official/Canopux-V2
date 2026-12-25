import { HeroIndex } from "@/components/fx/HeroIndex";
import { ScreenStack } from "@/components/fx/ScreenStack";
import { Button } from "@/components/ui/Button";
import { MediaBleed } from "@/components/ui/MediaBleed";
import { BuildNextCta } from "@/components/ui/BuildNextCta";
import { ProductsShowcase } from "@/components/products/ProductsShowcase";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { products } from "@/content/products";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Products, Ready-to-Deploy Digital Systems",
  description:
    "Canopux products: Vidyorbit, student management software for coaching institutes, and Auto Check vehicle verification.",
  path: "/products",
  keywords: [
    "Vidyorbit",
    "student management system",
    "coaching institute management software",
    "auto check vehicle verification",
    "ready to deploy software",
  ],
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Canopux products",
          itemListElement: products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "SoftwareApplication",
              name: product.title,
              description: product.summary,
              url: product.liveUrl ?? `${siteConfig.url}/products#${product.slug}`,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              image: `${siteConfig.url}${product.image}`,
              publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
            },
          })),
        }}
      />

      <section>
        <MediaBleed
          label="products hero"
          alt="Placeholder full-bleed hero for Canopux products"
          aspect="tall"
          kenBurns
          overlay="heavy"
          tone="dark"
          src='/bg-image/products comp.avif'
        >
          <div className="hero-stagger container-page flex min-h-[100svh] flex-col justify-center pb-16 pt-28 sm:pb-20 sm:pt-28 md:pb-32">
            <p className="eyebrow">Our products</p>
            <h1 className="mt-5 max-w-2xl">
              <span className="block font-display text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.04em] text-canopux-white sm:text-5xl lg:text-6xl">
                Systems
              </span>
              <span className="mt-4 block max-w-xl text-base leading-relaxed text-canopux-silver sm:mt-5 sm:text-lg">
                for every growing team.
              </span>
            </h1>
            <div className="mt-8">
              <Button href={siteConfig.whatsappUrl} external>
                Talk about a fit
                <span aria-hidden className="text-base leading-none">
                  →
                </span>
              </Button>
            </div>
          </div>
          <div className="absolute right-[4%] top-1/2 z-10 hidden w-[36rem] -translate-y-1/2 lg:block xl:right-[8%]">
            <ScreenStack screens={products.map((product) => ({ src: product.image, alt: product.imageAlt }))} />
          </div>
          <HeroIndex items={[...products.map((product) => ({ label: "Product", value: product.title, href: `#${product.slug}` })), ...products.filter((product) => product.liveUrl).map((product) => ({ label: "Live site", value: (product.liveUrl ?? "").replace(/^https?:\/\//, "").replace(/\/$/, ""), href: product.liveUrl, external: true }))]} />
        </MediaBleed>
      </section>

      <ProductsShowcase products={products} />

      <BuildNextCta />
    </>
  );
}
