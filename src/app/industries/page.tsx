import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { CTASection, Icon, PageHero } from "@/components/ui";
import { industries } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industries",
  description:
    "Technology opportunities across travel and tourism, healthcare, education, retail and e-commerce, financial services, logistics, professional services and startups.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Technology for Businesses Across Industries."
        lead="Each sector faces its own pressures. We look at the challenges first, then at where software, AI and automation can make a practical difference."
        crumbs={[{ label: "Industries" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <ol className="border-t border-line">
            {industries.map((ind, i) => (
              <li key={ind.slug} className="border-b border-line">
                <Reveal>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="group grid gap-x-10 gap-y-5 py-9 transition-colors hover:bg-mist sm:px-4 lg:grid-cols-[4rem_1fr_1.3fr_auto] lg:items-start"
                  >
                    <span className="font-display text-sm font-bold tabular-nums text-purple">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="flex items-center gap-4">
                        <Icon name={ind.icon} className="h-7 w-7 shrink-0 text-blue" />
                        <span className="font-display text-2xl font-bold text-navy">{ind.title}</span>
                      </span>
                      <span className="mt-3 block leading-relaxed">{ind.summary}</span>
                    </span>
                    <span>
                      <span className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-navy/50">
                        Technology opportunities
                      </span>
                      <span className="mt-3 flex flex-wrap gap-2">
                        {ind.opportunities.slice(0, 3).map((o) => (
                          <span key={o} className="rounded-md border border-line bg-white px-3 py-1.5 text-sm text-navy/80">
                            {o.replace(/\.$/, "")}
                          </span>
                        ))}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-navy/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue"
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        title="Don't See Your Industry? Let's Talk Anyway."
        text="Good technology starts with understanding the business. Tell us about yours and we will explore where we can help."
      />
    </>
  );
}
