/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Endorsement, ProductVisual } from "@/components/product";
import { Reveal } from "@/components/reveal";
import { CTASection, PageHero, SectionHeading, TextLink } from "@/components/ui";
import { clientWork, partnerships, products, testimonials, type WorkItem } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Work",
  description:
    "Digital platforms designed and built by Lotus Digital Technology, including our own products YatraHyve and Simrayu.",
  path: "/work",
});

function WorkGrid({ items, label }: { items: WorkItem[]; label: string }) {
  return (
    <ul className="mt-10 grid gap-6 md:grid-cols-2">
      {items.map((w) => (
        <li key={w.slug} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
          {w.image && <img src={w.image} alt={w.title} className="aspect-[16/9] w-full object-cover" />}
          <div className="flex flex-1 flex-col p-8">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-purple">
              {label} · {w.industry}
            </p>
            <h3 className="mt-4 text-2xl font-bold">{w.title}</h3>
            <p className="mt-1 text-sm font-semibold text-navy/60">{w.client}</p>
            <p className="mt-4 leading-relaxed">{w.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {w.services.map((s) => (
                <li key={s} className="rounded-md bg-mist px-3 py-1.5 text-sm text-navy/80">
                  {s}
                </li>
              ))}
            </ul>
            {w.url && (
              <a
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-blue hover:text-navy"
              >
                Visit project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Ideas Into Working Digital Solutions."
        lead="The platforms we have conceived, designed and built, clearly labelled by who owns them."
        crumbs={[{ label: "Our Work" }]}
      />

      {/* Proprietary products */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Proprietary Lotus products"
            title="Built and Owned by Lotus."
            lead="These platforms are our own. Lotus is responsible for the concept, design, engineering and operation."
          />
          <div className="mt-12 space-y-8">
            {products.map((p) => (
              <Reveal key={p.slug}>
                <article className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-[1.2fr_1fr]">
                  <div className="p-8 sm:p-12">
                    <Endorsement />
                    <h3 className="mt-6 text-4xl font-extrabold" style={{ color: p.accent }}>
                      {p.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold uppercase tracking-[0.12em] text-navy/60">{p.category}</p>
                    <p className="mt-6 text-lg leading-relaxed">{p.description}</p>
                    <dl className="mt-8 grid gap-6 border-t border-line pt-7 sm:grid-cols-2">
                      <div>
                        <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/50">Type</dt>
                        <dd className="mt-1 font-semibold text-navy">Lotus-owned product</dd>
                      </div>
                      <div>
                        <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/50">Lotus role</dt>
                        <dd className="mt-1 font-semibold text-navy">Concept, design, engineering, operation</dd>
                      </div>
                    </dl>
                    <div className="mt-8">
                      <TextLink href={`/products/${p.slug}`}>Explore {p.name}</TextLink>
                    </div>
                  </div>
                  <div className="flex items-center justify-center p-8 sm:p-12" style={{ background: p.accentSoft }}>
                    <ProductVisual product={p} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client projects */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Client projects" title="Work Delivered for Clients." />
          {clientWork.length > 0 ? (
            <WorkGrid items={clientWork} label="Client project" />
          ) : (
            <div className="mt-10 flex flex-col gap-6 rounded-2xl border border-dashed border-navy/20 bg-white p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <p className="max-w-2xl text-lg leading-relaxed">
                We publish client case studies only with our clients&apos; permission. They will appear here as they
                are approved. In the meantime, we are happy to walk you through relevant experience in conversation.
              </p>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-blue px-6 py-3.5 font-semibold text-white hover:bg-navy"
              >
                Talk to Our Experts
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Strategic partnerships (shown only when entries exist) */}
      {partnerships.length > 0 && (
        <section className="py-20 sm:py-28">
          <div className="container-x">
            <SectionHeading eyebrow="Strategic partnerships" title="Built Together With Partners." />
            <WorkGrid items={partnerships} label="Partnership" />
          </div>
        </section>
      )}

      {/* Testimonials (shown only when entries exist) */}
      {testimonials.length > 0 && (
        <section className="py-20 sm:py-28">
          <div className="container-x">
            <SectionHeading eyebrow="Client feedback" title="In Our Clients' Words." />
            <ul className="mt-12 grid gap-6 md:grid-cols-2">
              {testimonials.map((t) => (
                <li key={t.name} className="rounded-2xl border border-line p-8">
                  <blockquote className="font-display text-xl font-semibold leading-relaxed text-navy">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <p className="mt-6 text-sm">
                    <span className="font-semibold text-navy">{t.name}</span>, {t.role}, {t.company}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTASection title="Your Project Could Be Next." />
    </>
  );
}
