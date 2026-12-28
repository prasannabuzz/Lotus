import { Reveal } from "@/components/reveal";
import { ProductPanel } from "@/components/sections";
import { CTASection, PageHero, SectionHeading, TextLink } from "@/components/ui";
import { products } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Products",
  description:
    "Digital products conceived, built and operated by Lotus Digital Technology, including YatraHyve, a travel technology platform, and Simrayu, an eSIM and global connectivity platform.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Lotus products"
        title="Building Digital Products That Create Real-World Value."
        lead="At Lotus, we don't just build technology for clients. We also conceptualize, develop and operate our own digital products designed to solve real-world problems."
        crumbs={[{ label: "Products" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-x space-y-8">
          {products.map((p, i) => (
            <Reveal key={p.slug}>
              <ProductPanel product={p} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="Why we build products" title="Independent Brands. One Parent Company." />
          <div className="space-y-5 text-lg leading-relaxed lg:pt-10">
            <p>
              Each Lotus product has its own name, identity and audience, and is developed and owned by Lotus Digital
              Technology. Our product portfolio will grow as we identify problems worth solving.
            </p>
            <p>
              Owning products keeps our teams accountable for the full life of software, well beyond launch. That
              experience shapes how we design, build and support technology for our clients.
            </p>
            <div className="pt-3">
              <TextLink href="/services">See how we work with clients</TextLink>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Have a Product Idea of Your Own?"
        text="We help founders and businesses turn ideas into scalable digital products, using the same approach we apply to our own."
      />
    </>
  );
}
