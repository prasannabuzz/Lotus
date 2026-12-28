import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { CheckList } from "@/components/sections";
import { ButtonLink, CTASection, Icon, JsonLd, PageHero, SectionHeading } from "@/components/ui";
import { getIndustry, industries, services } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

// Every page here is fully prerendered per slug, so a shared instant shell adds nothing.
export const instant = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMeta({
    title: `Technology Solutions for ${industry.title}`,
    description: industry.summary,
    path: `/industries/${slug}`,
  });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const others = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <PageHero
        eyebrow="Industry"
        title={industry.title}
        lead={industry.summary}
        crumbs={[{ label: "Industries", href: "/industries" }, { label: industry.title }]}
      >
        <ButtonLink href="/contact" variant="light">
          Talk to Our Experts
        </ButtonLink>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-2xl border border-line bg-mist p-8 sm:p-11">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-purple">The challenges</p>
              <h2 className="mt-4 text-2xl font-bold sm:text-3xl">What Businesses in This Sector Face.</h2>
              <div className="mt-7 text-lg">
                <CheckList items={industry.challenges} />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <div className="h-full rounded-2xl bg-navy p-8 sm:p-11">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-cyan">The opportunities</p>
              <h2 className="mt-4 text-2xl font-bold !text-white sm:text-3xl">Where Technology Can Help.</h2>
              <div className="mt-7 text-lg">
                <CheckList items={industry.opportunities} light />
              </div>
            </div>
          </Reveal>
        </div>
        {industry.note && (
          <p className="container-x mt-8 text-[0.95rem]">
            {industry.note}{" "}
            <Link href="/products" className="font-semibold text-blue underline-offset-4 hover:underline">
              See Lotus products
            </Link>
          </p>
        )}
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="How we can help"
            title="Services We Bring to This Sector."
            lead="The right mix depends on your goals. These are the capabilities we draw on."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug} className="bg-white">
                <Link href={`/services/${s.slug}`} className="group flex h-full items-center gap-4 p-6 hover:bg-navy">
                  <Icon name={s.icon} className="h-6 w-6 shrink-0 text-blue group-hover:text-cyan" />
                  <span className="font-display text-lg font-bold text-navy group-hover:text-white">{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <h2 className="text-xl font-bold">Other industries</h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/industries/${o.slug}`}
                  className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-[0.95rem] font-medium text-navy transition-colors hover:border-blue hover:text-blue"
                >
                  <Icon name={o.icon} className="h-4 w-4" />
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.title, path: `/industries/${industry.slug}` },
        ])}
      />
    </>
  );
}
