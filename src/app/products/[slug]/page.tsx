import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Endorsement, ProductMark, ProductVisual } from "@/components/product";
import { CTASection, JsonLd } from "@/components/ui";
import { getProduct, products, site, siteUrl } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

// Every page here is fully prerendered per slug, so a shared instant shell adds nothing.
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMeta({
    title: `${product.name}: ${product.category}`,
    description: product.description,
    path: `/products/${slug}`,
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      {/* Header band keeps the corporate frame; the product takes over below it */}
      <div className="bg-deep pt-[4.5rem]" />

      <section style={{ background: product.accentSoft }}>
        <div className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-navy/70 hover:text-navy">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Lotus products
            </Link>
            <div className="mt-10">
              <Endorsement />
            </div>
            <h1 className="mt-5">
              <ProductMark product={product} size="lg" />
              <span className="mt-4 block text-base font-semibold uppercase tracking-[0.14em]" style={{ color: product.accent }}>
                {product.category}
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-xl leading-relaxed text-navy/80">{product.description}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              {product.url && (
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-md px-6 py-3.5 font-semibold text-white hover:opacity-90"
                  style={{ background: product.accent }}
                >
                  Visit {product.name}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <Link
                href={`/contact?product=${product.slug}`}
                className="inline-flex items-center gap-2 rounded-md border border-navy/20 bg-white px-6 py-3.5 font-semibold text-navy hover:border-navy"
              >
                Ask about {product.name}
              </Link>
            </div>
          </div>
          <ProductVisual product={product} />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.18em]" style={{ color: product.accent }}>
              Capabilities
            </p>
            <h2 className="mt-4 text-[2rem] font-bold leading-tight sm:text-[2.5rem]">{product.summary}</h2>
            <p className="mt-5 leading-relaxed">
              The capabilities listed here describe the intended scope of the {product.name} platform.
            </p>
          </div>
          <ul className="grid gap-px self-start overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {product.capabilities.map((c) => (
              <li key={c} className="flex items-center gap-4 bg-white p-6">
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: product.accent }} />
                <span className="font-display text-lg font-bold text-navy">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <p className="text-[0.78rem] font-semibold uppercase tracking-[0.18em]" style={{ color: product.accent }}>
            Who it is for
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {product.audiences.map((a) => (
              <li key={a.title} className="rounded-2xl border border-line bg-white p-8" style={{ borderTop: `3px solid ${product.accent}` }}>
                <h3 className="text-xl font-bold">{a.title}</h3>
                <p className="mt-3 leading-relaxed">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {others.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className="container-x">
            <h2 className="text-2xl font-bold">More from Lotus</h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/products/${o.slug}`}
                    className="group flex items-center justify-between gap-6 rounded-2xl border border-line p-8 transition-colors hover:border-navy/40"
                    style={{ background: o.accentSoft }}
                  >
                    <span>
                      <span className="font-display text-3xl font-extrabold" style={{ color: o.accent }}>
                        {o.name}
                      </span>
                      <span className="mt-1 block text-sm font-semibold uppercase tracking-[0.12em] text-navy/60">
                        {o.category}
                      </span>
                    </span>
                    <ArrowUpRight className="h-6 w-6 text-navy/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTASection
        title={`Interested in ${product.name}?`}
        text="For partnership, business or media inquiries about this product, contact the Lotus team."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: product.name,
          applicationCategory: product.category,
          description: product.description,
          url: product.url ?? `${siteUrl}/products/${product.slug}`,
          publisher: { "@type": "Organization", name: site.legalName, url: siteUrl },
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
    </>
  );
}
