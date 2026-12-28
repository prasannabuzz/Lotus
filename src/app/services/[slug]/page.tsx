import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { CheckList, EngagementOptions, ProcessSteps } from "@/components/sections";
import { ButtonLink, CTASection, Icon, JsonLd, PageHero, SectionHeading } from "@/components/ui";
import { getService, services, site, siteUrl } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

// Every page here is fully prerendered per slug, so a shared instant shell adds nothing.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMeta({ title: service.title, description: service.summary, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map(getService).filter((s) => s !== undefined);

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        lead={service.summary}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
      >
        <ButtonLink href={`/contact?service=${service.slug}`} variant="light">
          Let&apos;s Discuss Your Project
        </ButtonLink>
        <ButtonLink href="/services" variant="outlineLight" arrow={false}>
          All Services
        </ButtonLink>
      </PageHero>

      {/* Overview */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Overview" title={service.benefit} />
            <p className="mt-6 text-lg leading-relaxed">{service.overview}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <aside className="rounded-2xl bg-navy p-8 sm:p-10">
              <Icon name={service.icon} className="h-9 w-9 text-cyan" />
              <h2 className="mt-6 text-xl font-bold !text-white">Business challenges we address</h2>
              <div className="mt-5">
                <CheckList items={service.challenges} light />
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Deliverables */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="What we deliver" title="Capabilities Within This Service." />
          </Reveal>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {service.items.map((item, i) => (
              <li key={item} className="flex items-baseline gap-4 bg-white p-7">
                <span className="font-display text-sm font-bold tabular-nums text-purple">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-lg font-bold leading-snug text-navy">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Our development approach"
              title="A Clear Path From First Conversation to Launch."
            />
          </Reveal>
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* Technologies and engagement */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Relevant technologies" title="Tools for the Job." />
            <p className="mt-5 leading-relaxed">
              We select technology to suit each project. These are the tools and methods most relevant to this
              service.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {service.technologies.map((t) => (
                <li key={t} className="rounded-md border border-line bg-white px-3.5 py-2 text-sm font-medium text-navy">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Engagement options" title="Ways of Working Together." />
            <div className="mt-8">
              <EngagementOptions />
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="Related services" title="Often Combined With." />
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/services/${r.slug}`}
                    className="group flex h-full items-start gap-5 rounded-2xl border border-line p-7 transition-colors hover:border-blue"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-mist text-blue">
                      <Icon name={r.icon} className="h-6 w-6" />
                    </span>
                    <span className="flex-1">
                      <span className="font-display text-xl font-bold text-navy">{r.title}</span>
                      <span className="mt-2 block leading-relaxed">{r.summary}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-navy/40 transition-colors group-hover:text-blue" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTASection
        title={`Let's Talk About ${service.title}.`}
        text="Tell us what you are trying to achieve. We will come back with questions, ideas and a sensible next step."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          serviceType: service.title,
          url: `${siteUrl}/services/${service.slug}`,
          provider: { "@type": "Organization", name: site.legalName, url: siteUrl },
          areaServed: [{ "@type": "Country", name: "Nepal" }, "Worldwide"],
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
    </>
  );
}
