import { Reveal } from "@/components/reveal";
import { EngagementOptions, ProcessSteps, ServiceRows } from "@/components/sections";
import { ButtonLink, CTASection, PageHero, SectionHeading } from "@/components/ui";
import { services } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Custom software development, AI and automation, web design and development, digital marketing, technology consulting, and cloud and DevOps services from Lotus Digital Technology.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Technology Solutions Built Around Your Business."
        lead="From a first idea to a system running in production, we provide the strategy, design, engineering and marketing to get you there."
        crumbs={[{ label: "Services" }]}
      >
        <ButtonLink href="/contact" variant="light">
          Let&apos;s Discuss Your Project
        </ButtonLink>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Six Service Lines. One Accountable Team."
              lead="Choose a single service or combine several. Either way, you work with one team that owns the outcome."
            />
          </Reveal>
          <div className="mt-12">
            <ServiceRows items={services} />
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="How we deliver" title="From Idea to Implementation." />
          </Reveal>
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Engagement options"
              title="Ways of Working Together."
              lead="We agree the model that fits your goals, budget and internal team."
            />
          </Reveal>
          <div className="mt-12">
            <EngagementOptions />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
