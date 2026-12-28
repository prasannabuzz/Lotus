import Link from "@/components/site-link";
import { ArrowUpRight } from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { Endorsement } from "@/components/product";
import { Reveal } from "@/components/reveal";
import { ArticleCard, ProcessSteps, ProductPanel, ServiceRows } from "@/components/sections";
import { ButtonLink, CTASection, Eyebrow, Icon, SectionHeading, TextLink } from "@/components/ui";
import { clientWork, getArticles, industries, products, services, site } from "@/lib/content";

export function HomePage() {
  const articles = getArticles().slice(0, 3);

  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-deep">
        <div aria-hidden="true" className="absolute inset-0 grid-lines" />
        <div aria-hidden="true" className="absolute -left-48 top-10 h-[36rem] w-[36rem] rounded-full bg-blue/20 blur-[140px]" />
        <div className="container-x relative grid items-center gap-8 pt-32 pb-16 sm:pt-40 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-44">
          <div>
            <Eyebrow light>Software · AI · Digital Transformation</Eyebrow>
            <h1 className="mt-6 text-[2.75rem] font-extrabold leading-[1.04] !text-white sm:text-[4rem] lg:text-[4.6rem]">
              Technology That Moves Businesses <span className="text-gradient">Forward.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
              We design, develop and deliver intelligent digital solutions that help businesses innovate, operate
              smarter and grow with confidence.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="light">
                Let&apos;s Discuss Your Project
              </ButtonLink>
              <ButtonLink href="#capabilities" variant="outlineLight" arrow={false}>
                Explore Our Capabilities
              </ButtonLink>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[26rem] lg:max-w-none">
            <HeroVisual />
          </div>
        </div>

        {/* Three pillars */}
        <div className="relative border-t border-white/10">
          <ul className="container-x grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {site.pillars.map((p, i) => (
              <li key={p.title} className="py-7 md:px-8 md:py-9 md:first:pl-0 md:last:pr-0">
                <p className="text-xs font-bold tabular-nums text-cyan">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 text-lg font-bold !text-white">{p.title}</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-white/60">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Company introduction */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Who we are" title="Turning Business Challenges Into Digital Opportunities." />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-lg leading-relaxed lg:pt-10">
              <p>
                {site.legalName} is a technology company based in Nepal, working with businesses at home and
                internationally. We bring software engineering, artificial intelligence, automation and a clear
                understanding of how businesses operate into one team.
              </p>
              <p>
                That combination matters. Technology only creates value when it shortens a process, opens a new
                channel, improves a customer experience or helps people make better decisions. We start from those
                outcomes and work back to the right solution.
              </p>
              <p>
                We also build and operate our own digital products, so the advice we give clients is grounded in the
                realities of running software in the real world.
              </p>
              <div className="pt-3">
                <TextLink href="/about">More about Lotus</TextLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Core capabilities */}
      <section id="capabilities" className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Core capabilities"
              title="Technology Built to Solve Real Business Challenges."
              lead="Four connected areas of expertise. Most engagements draw on more than one."
            />
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {site.capabilities.map((c, i) => (
              <Reveal key={c.title} delay={(i % 2) * 0.08} className="h-full">
                <div className="group relative h-full bg-white p-8 sm:p-11">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-md bg-navy text-cyan">
                      <Icon name={c.icon} className="h-7 w-7" />
                    </span>
                    <span aria-hidden="true" className="font-display text-6xl font-extrabold leading-none text-navy/[0.06]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-7 text-2xl font-bold">{c.title}</h3>
                  <p className="mt-3 leading-relaxed">{c.text}</p>
                  <ul className="mt-6 space-y-2 border-t border-line pt-6 text-[0.95rem] font-medium text-navy">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-center gap-3">
                        <span aria-hidden="true" className="h-1.5 w-1.5 bg-brand-gradient" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Services"
                title="Technology Solutions Built Around Your Business."
                lead="Six service lines, delivered individually or combined into a single engagement."
              />
            </Reveal>
            <ButtonLink href="/services" variant="outline" className="self-start lg:self-auto">
              Explore Our Services
            </ButtonLink>
          </div>
          <div className="mt-12">
            <ServiceRows items={services} />
          </div>
        </div>
      </section>

      {/* 5. Why Lotus */}
      <section className="relative overflow-hidden bg-navy py-20 sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 grid-lines" />
        <div aria-hidden="true" className="absolute -right-52 -top-52 h-[40rem] w-[40rem] rounded-full bg-purple/25 blur-[140px]" />
        <div className="container-x relative">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Why Lotus"
              title="More Than a Development Company. Your Technology Partner."
              lead="What you can expect when you work with us."
            />
          </Reveal>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {site.differentiators.map((d) => (
              <li key={d.title} className="bg-navy p-8 transition-colors hover:bg-deep">
                <Icon name={d.icon} className="h-7 w-7 text-cyan" />
                <h3 className="mt-5 text-xl font-bold !text-white">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-white/65">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Products */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Our products"
                title="Building Digital Products That Create Real-World Value."
                lead="At Lotus, we don't just build technology for clients. We also conceptualize, develop and operate our own digital products designed to solve real-world problems."
              />
            </Reveal>
            <ButtonLink href="/products" variant="outline" className="self-start lg:self-auto">
              Explore Our Products
            </ButtonLink>
          </div>
          <div className="mt-12 space-y-8">
            {products.map((p, i) => (
              <Reveal key={p.slug}>
                <ProductPanel product={p} flip={i % 2 === 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Industries */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Industries"
              title="Technology for Businesses Across Industries."
              lead="Every sector has its own pressures. These are the areas where we see technology making a practical difference."
            />
          </Reveal>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => (
              <li key={ind.slug} className="bg-white">
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group flex h-full flex-col p-7 transition-colors hover:bg-navy"
                >
                  <Icon name={ind.icon} className="h-7 w-7 text-blue transition-colors group-hover:text-cyan" />
                  <h3 className="mt-5 text-lg font-bold transition-colors group-hover:!text-white">{ind.title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed transition-colors group-hover:text-white/65">
                    {ind.summary}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-blue transition-colors group-hover:text-cyan">
                    View solutions
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Approach */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title="From Idea to Implementation."
              lead="A clear delivery method, so you always know what is happening now and what comes next."
            />
          </Reveal>
          <Reveal className="mt-14">
            <ProcessSteps />
          </Reveal>
        </div>
      </section>

      {/* 9. Our work */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Our work"
                title="Ideas Into Working Digital Solutions."
                lead={
                  clientWork.length
                    ? "A selection of platforms we have designed and built."
                    : "Our portfolio begins with the platforms we have conceived and built ourselves."
                }
              />
            </Reveal>
            <ButtonLink href="/work" variant="outline" className="self-start lg:self-auto">
              View Our Work
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-8 transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(16,26,58,0.35)] sm:p-10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <Endorsement />
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-navy/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-8 text-3xl font-extrabold" style={{ color: p.accent }}>
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.12em] text-navy/60">{p.category}</p>
                  <p className="mt-5 leading-relaxed">{p.summary}</p>
                  <p className="mt-auto pt-8 text-sm text-body/80">
                    <span className="font-semibold text-navy">Lotus role:</span> concept, design, engineering and
                    operation
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Insights */}
      {articles.length > 0 && (
        <section className="py-20 sm:py-28">
          <div className="container-x">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <Reveal>
                <SectionHeading
                  eyebrow="Insights"
                  title="Ideas, Insights & Perspectives."
                  lead="Practical thinking on AI, software engineering, automation and digital products."
                />
              </Reveal>
              <ButtonLink href="/insights" variant="outline" className="self-start lg:self-auto">
                All Insights
              </ButtonLink>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {articles.map((a, i) => (
                <Reveal key={a.slug} delay={i * 0.08} className="h-full">
                  <ArticleCard article={a} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. Contact */}
      <CTASection />
    </>
  );
}
