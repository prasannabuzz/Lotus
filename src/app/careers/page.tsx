import { CTASection, PageHero, SectionHeading, TextLink } from "@/components/ui";
import { careers } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Careers",
  description: "Work with Lotus Digital Technology on client solutions and our own digital products.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build Technology That Matters, From Nepal."
        lead="At Lotus you work on client solutions and on products we own, across software, AI, design and marketing."
        crumbs={[{ label: "Careers" }]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Open roles" title="Current Opportunities." />
          {careers.length > 0 ? (
            <ul className="mt-12 border-t border-line">
              {careers.map((c) => (
                <li key={c.title} className="grid gap-3 border-b border-line py-8 lg:grid-cols-[1.2fr_1.6fr_auto] lg:items-center lg:gap-10">
                  <div>
                    <h3 className="text-2xl font-bold">{c.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-purple">
                      {c.type} · {c.location}
                    </p>
                  </div>
                  <p className="leading-relaxed">{c.summary}</p>
                  <TextLink href={c.applyUrl ?? "/contact"}>Apply</TextLink>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-line bg-mist p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <p className="max-w-2xl text-lg leading-relaxed">
                There are no open roles listed right now. If you believe you would be a good fit for Lotus, we are
                still glad to hear from you.
              </p>
              <TextLink href="/contact">Introduce yourself</TextLink>
            </div>
          )}
        </div>
      </section>
      <CTASection />
    </>
  );
}
