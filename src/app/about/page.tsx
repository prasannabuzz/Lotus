/* eslint-disable @next/next/no-img-element */
import { Reveal } from "@/components/reveal";
import { CTASection, Icon, PageHero, SectionHeading, TextLink } from "@/components/ui";
import { products, site, team } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us",
  description:
    "Lotus Digital Technology combines software engineering, AI and business understanding to deliver technology services and build its own digital products from Nepal.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Lotus"
        title="Technical Expertise, Grounded in How Businesses Work."
        lead="We are a technology company from Nepal that builds software for clients and digital products of our own."
        crumbs={[{ label: "About Us" }]}
      />

      {/* Introduction */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Who we are" title="A Technology Company With Two Sides." />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-lg leading-relaxed lg:pt-10">
              <p>
                {site.legalName} provides software development, artificial intelligence and automation, digital
                marketing and technology consulting to businesses in Nepal and internationally.
              </p>
              <p>
                We are also a product company. We conceive, build and operate our own platforms, currently{" "}
                {products.map((p) => p.name).join(" and ")}, and we plan to introduce more.
              </p>
              <p>
                Each side strengthens the other. Client work keeps us close to real business problems across
                industries. Product work gives us first-hand experience of owning software after launch: supporting
                users, managing costs and improving it release after release.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          <div className="bg-white p-9 sm:p-12">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-purple">Our vision</p>
            <p className="mt-5 font-display text-2xl font-bold leading-snug text-navy sm:text-[1.75rem]">
              To be a trusted technology company from Nepal, known for digital solutions and products that create
              lasting value for businesses and the people they serve.
            </p>
          </div>
          <div className="bg-white p-9 sm:p-12">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-purple">Our mission</p>
            <p className="mt-5 font-display text-2xl font-bold leading-snug text-navy sm:text-[1.75rem]">
              To help organizations innovate, operate smarter and grow by combining sound engineering, practical AI
              and a genuine understanding of their business.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Our values" title="What Guides Our Work." />
          </Reveal>
          <ol className="mt-12 border-t border-line">
            {site.values.map((v, i) => (
              <li key={v.title} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[4rem_14rem_1fr] sm:items-baseline sm:gap-8">
                <span className="font-display text-sm font-bold tabular-nums text-purple">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-2xl font-bold">{v.title}</h3>
                <p className="text-lg leading-relaxed">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Philosophy and technology approach */}
      <section className="relative overflow-hidden bg-navy py-20 sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 grid-lines" />
        <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading light eyebrow="Business philosophy" title="Business First. Technology in Service of It." />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-white/70">
              <p>
                We believe the right question is rarely &ldquo;what should we build?&rdquo; It is &ldquo;what needs
                to change in the business, and what is the simplest dependable way to make that happen?&rdquo;
              </p>
              <p>
                Sometimes the answer is a new platform. Sometimes it is an integration, an automated workflow or a
                better use of a system you already own. We will tell you which, and why.
              </p>
            </div>
          </div>
          <div>
            <SectionHeading light eyebrow="Technology & innovation" title="Proven Foundations, Applied With Curiosity." />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-white/70">
              <p>
                We choose established, well-supported technology for the foundations of a system, and we adopt newer
                capabilities, including AI, where they deliver a clear benefit.
              </p>
              <p>
                Our own products are where we test ideas under real conditions before recommending them to others.
              </p>
            </div>
          </div>
        </div>
        <ul className="container-x relative mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {site.differentiators.map((d) => (
            <li key={d.title} className="bg-navy p-8">
              <Icon name={d.icon} className="h-7 w-7 text-cyan" />
              <h3 className="mt-5 text-xl font-bold !text-white">{d.title}</h3>
              <p className="mt-2 leading-relaxed text-white/65">{d.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Leadership and team */}
      <section id="team" className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Leadership & team"
              title="The People Behind Lotus."
              lead="Engineers, designers, marketers and consultants working as one team, from first conversation to long-term support."
            />
          </Reveal>
          {team.length > 0 ? (
            <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {team.map((m) => {
                const words = m.name.split(" ");
                const initials = `${words[0][0]}${words.length > 1 ? words[words.length - 1][0] : ""}`;
                return (
                  <li key={m.name} className="flex items-center gap-5 bg-white p-7">
                    {m.photo ? (
                      <img src={m.photo} alt={m.name} className="h-20 w-20 shrink-0 rounded-full object-cover" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-navy font-display text-lg font-bold text-cyan"
                      >
                        {initials}
                      </span>
                    )}
                    <div>
                      <h3 className="text-xl font-bold leading-snug">{m.name}</h3>
                      {m.role && <p className="mt-1 text-sm font-semibold text-purple">{m.role}</p>}
                      {m.bio && <p className="mt-2 text-[0.95rem] leading-relaxed">{m.bio}</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-line bg-mist p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <p className="max-w-2xl text-lg leading-relaxed">
                Want to know who you would be working with? Get in touch and we will introduce the people who would
                lead your project.
              </p>
              <TextLink href="/contact">Talk to Our Experts</TextLink>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
