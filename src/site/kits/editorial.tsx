/**
 * Concept 2: Editorial. Light and type-led: large headlines on white,
 * thin rules instead of boxes, and lists set like a printed index.
 */
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Endorsement, ProductMark, ProductVisual } from "@/components/product";
import Link from "@/components/site-link";
import { Bullet, ButtonLink, TextLink } from "@/components/ui";
import { formatDate, getArticles, industries, products, services, site } from "@/lib/content";
import { ctaDefaults, type Kit } from "../kit";
import { Crumbs, copy, isLong, num, plain } from "./shared";

const label = (dark = false) => `text-[0.8rem] font-semibold uppercase tracking-[0.16em] ${dark ? "text-cyan" : "text-purple"}`;

const PageHero: Kit["PageHero"] = ({ eyebrow, title, lead, crumbs, children }) => (
  <section className="bg-white">
    <div className="container-x pb-14 pt-10 sm:pb-20 sm:pt-14">
      {crumbs && <Crumbs items={crumbs} />}
      <p className={`${label()} mt-12`}>{eyebrow}</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1
          className={`font-bold leading-[1.03] lg:col-span-8 ${
            isLong(title) ? "text-[2.2rem] sm:text-[3rem] lg:text-[3.5rem]" : "text-[2.6rem] sm:text-[4rem] lg:text-[5rem]"
          }`}
        >
          {title}
        </h1>
        {(lead || children) && (
          <div className="lg:col-span-4">
            {lead && <p className="text-lg leading-relaxed">{lead}</p>}
            {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
          </div>
        )}
      </div>
    </div>
    <div className="container-x">
      <div className="h-0.5 bg-navy" />
    </div>
  </section>
);

const Section: Kit["Section"] = ({ tone = "plain", id, children }) => (
  <section id={id} className={tone === "dark" ? "bg-navy text-white/70" : tone === "soft" ? "bg-mist" : "bg-white"}>
    <div className="container-x py-20 sm:py-28">{children}</div>
  </section>
);

const Heading: Kit["Heading"] = ({ eyebrow, title, lead, dark, action }) => (
  <div className="grid gap-4 lg:grid-cols-[13rem_1fr] lg:gap-10">
    <p className={label(dark)}>{eyebrow}</p>
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <h2 className={`text-[2rem] font-bold leading-[1.1] sm:text-[2.75rem] ${dark ? "!text-white" : ""}`}>{title}</h2>
        {lead && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : ""}`}>{lead}</p>}
      </div>
      {action && (
        <TextLink href={action.href} light={dark} className="shrink-0">
          {action.label}
        </TextLink>
      )}
    </div>
  </div>
);

const Intro: Kit["Intro"] = ({ eyebrow, title, paragraphs, link }) => (
  <div className="grid gap-4 lg:grid-cols-[13rem_1fr] lg:gap-10">
    <p className={label()}>{eyebrow}</p>
    <div>
      <h2 className="max-w-4xl text-[2rem] font-bold leading-[1.08] sm:text-[3rem]">{title}</h2>
      <div className={`mt-10 grid gap-x-12 gap-y-6 text-lg leading-relaxed ${paragraphs.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}>
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {link && (
        <div className="mt-9">
          <TextLink href={link.href}>{link.label}</TextLink>
        </div>
      )}
    </div>
  </div>
);

const ServiceList: Kit["ServiceList"] = ({ items }) => (
  <ol className="mt-14 grid gap-x-16 md:grid-cols-2">
    {items.map((s, i) => (
      <li key={s.slug} className="border-t border-navy">
        <Link href={`/services/${s.slug}`} className="group block py-8">
          <span className="flex items-baseline justify-between">
            <span className="text-sm font-bold tabular-nums text-purple">{num(i)}</span>
            <ArrowUpRight className="h-5 w-5 text-navy/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue" aria-hidden="true" />
          </span>
          <span className="mt-4 block font-display text-[1.75rem] font-bold leading-tight text-navy transition-colors group-hover:text-blue">
            {s.title}
          </span>
          <span className="mt-3 block leading-relaxed">{s.summary}</span>
          <span className="mt-4 block text-sm leading-relaxed text-body/80">{s.items.slice(0, 4).map(plain).join(" · ")}</span>
        </Link>
      </li>
    ))}
  </ol>
);

const ProductShowcase: Kit["ProductShowcase"] = ({ items }) => (
  <div className="mt-14 space-y-20">
    {items.map((p) => (
      <article key={p.slug} className="grid gap-10 border-t-2 border-navy pt-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Endorsement />
          <h3 className="mt-6">
            <ProductMark product={p} size="lg" />
          </h3>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em]" style={{ color: p.accent }}>
            {p.category}
          </p>
          <div className="mt-8 p-8" style={{ background: p.accentSoft }}>
            <ProductVisual product={p} />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="font-display text-2xl leading-snug text-navy">{p.description}</p>
          <ul className="mt-8 grid gap-x-10 border-t border-line sm:grid-cols-2">
            {p.capabilities.map((c) => (
              <li key={c} className="border-b border-line py-3 text-[0.95rem] text-navy">
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <TextLink href={`/products/${p.slug}`}>Explore {p.name}</TextLink>
          </div>
        </div>
      </article>
    ))}
  </div>
);

const IndustryList: Kit["IndustryList"] = ({ items }) => (
  <ul className="mt-14 border-t-2 border-navy">
    {items.map((ind) => (
      <li key={ind.slug} className="border-b border-line">
        <Link href={`/industries/${ind.slug}`} className="group grid gap-2 py-6 md:grid-cols-[1fr_1.6fr_auto] md:items-baseline md:gap-10">
          <span className="font-display text-2xl font-bold text-navy transition-colors group-hover:text-blue">{ind.title}</span>
          <span className="leading-relaxed">{ind.summary}</span>
          <ArrowUpRight className="hidden h-5 w-5 self-center text-navy/30 transition-colors group-hover:text-blue md:block" aria-hidden="true" />
        </Link>
      </li>
    ))}
  </ul>
);

const Process: Kit["Process"] = ({ dark }) => (
  <ol className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
    {site.process.map((p, i) => (
      <li key={p.step} className={`border-t-2 py-7 ${dark ? "border-white/30" : "border-navy"}`}>
        <span className={`font-display text-5xl font-extrabold ${dark ? "text-white/20" : "text-navy/15"}`}>{num(i)}</span>
        <h3 className={`mt-4 text-2xl font-bold ${dark ? "!text-white" : ""}`}>{p.step}</h3>
        <p className={`mt-2 leading-relaxed ${dark ? "text-white/65" : ""}`}>{p.text}</p>
      </li>
    ))}
  </ol>
);

const FeatureGrid: Kit["FeatureGrid"] = ({ items, dark }) => (
  <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((f, i) => (
      <li key={f.title} className={`border-t pt-6 ${dark ? "border-white/20" : "border-navy/25"}`}>
        <span className={`text-sm font-bold tabular-nums ${dark ? "text-cyan" : "text-purple"}`}>{num(i)}</span>
        <h3 className={`mt-3 text-xl font-bold ${dark ? "!text-white" : ""}`}>{f.title}</h3>
        <p className={`mt-2 leading-relaxed ${dark ? "text-white/65" : ""}`}>{f.text}</p>
      </li>
    ))}
  </ul>
);

const Panels: Kit["Panels"] = ({ items }) => (
  <div className="grid md:grid-cols-2 md:divide-x md:divide-navy/20">
    {items.map((p, i) => (
      <div key={p.label} className={`py-8 md:py-2 ${i === 0 ? "md:pr-14" : "border-t border-line md:border-t-0 md:pl-14"}`}>
        <p className={label()}>{p.label}</p>
        <h3 className={`mt-4 font-bold ${p.points.length ? "text-2xl sm:text-3xl" : "text-2xl leading-snug sm:text-[1.8rem]"}`}>{p.title}</h3>
        {p.points.length > 0 && (
          <ul className="mt-6 space-y-3 text-lg leading-relaxed">
            {p.points.map((pt) => (
              <Bullet key={pt}>{pt}</Bullet>
            ))}
          </ul>
        )}
      </div>
    ))}
  </div>
);

const NumberedGrid: Kit["NumberedGrid"] = ({ items, accent }) => (
  <ul className="mt-12 grid gap-x-10 border-t-2 border-navy sm:grid-cols-2 lg:grid-cols-3">
    {items.map((t, i) => (
      <li key={t} className="flex items-baseline gap-4 border-b border-line py-5">
        <span className="text-sm font-bold tabular-nums text-purple" style={accent ? { color: accent } : undefined}>
          {num(i)}
        </span>
        <span className="font-display text-lg font-bold text-navy">{plain(t)}</span>
      </li>
    ))}
  </ul>
);

const ArticleList: Kit["ArticleList"] = ({ articles }) => (
  <ul className="mt-12 border-t-2 border-navy">
    {articles.map((a) => (
      <li key={a.slug} className="border-b border-line">
        <article className="group relative grid gap-3 py-8 md:grid-cols-[12rem_1fr_auto] md:gap-10">
          <p className="text-sm">
            <span className="block font-semibold uppercase tracking-[0.12em] text-purple">{a.category}</span>
            <time dateTime={a.date} className="mt-1 block text-body/80">
              {formatDate(a.date)}
            </time>
          </p>
          <div>
            <h3 className="text-2xl font-bold leading-snug">
              <Link href={`/insights/${a.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-blue">
                {a.title}
              </Link>
            </h3>
            <p className="mt-2 max-w-2xl leading-relaxed">{a.excerpt}</p>
          </div>
          <span className="text-sm text-body/70">{a.readingMinutes} min read</span>
        </article>
      </li>
    ))}
  </ul>
);

const CTA: Kit["CTA"] = ({ title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <section className="bg-white">
    <div className="container-x">
      <div className="border-t-2 border-navy py-20 sm:py-28">
        <h2 className="max-w-5xl text-[2.4rem] font-bold leading-[1.04] sm:text-[4rem]">{title}</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{text}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
          <Link href="/contact" className="group inline-flex items-center gap-3 font-display text-2xl font-bold text-blue hover:text-navy">
            Start a Conversation
            <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <TextLink href="/contact?intent=consultation">Schedule a Consultation</TextLink>
        </div>
      </div>
    </div>
  </section>
);

function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      <section className="bg-white">
        <div className="container-x pt-14 sm:pt-24">
          <p className={label()}>{copy.eyebrow}</p>
          <h1 className="mt-8 text-[3rem] font-extrabold leading-[0.98] sm:text-[5.25rem] lg:text-[7rem]">
            {copy.headline} <span className="text-gradient">{copy.headlineEnd}</span>
          </h1>
          <div className="mt-12 grid gap-8 border-t-2 border-navy pt-8 lg:grid-cols-12">
            <p className="text-xl leading-relaxed lg:col-span-6">{copy.lead}</p>
            <div className="flex flex-wrap items-start gap-3 lg:col-span-6 lg:justify-end">
              <ButtonLink href="/contact">{copy.primary}</ButtonLink>
              <ButtonLink href="#capabilities" variant="outline" arrow={false}>
                {copy.secondary}
              </ButtonLink>
            </div>
          </div>
          <ul className="mt-16 grid border-t border-line md:grid-cols-3 md:divide-x md:divide-line">
            {site.pillars.map((p, i) => (
              <li key={p.title} className="border-b border-line py-8 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0">
                <p className="text-sm font-bold tabular-nums text-purple">{num(i)}</p>
                <h2 className="mt-2 text-xl font-bold">{p.title}</h2>
                <p className="mt-2 leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section tone="soft">
        <Intro {...copy.intro} />
      </Section>

      <Section id="capabilities">
        <Heading {...copy.capabilities} />
        <ol className="mt-14 border-t-2 border-navy">
          {site.capabilities.map((c, i) => (
            <li key={c.title} className="grid gap-4 border-b border-line py-8 lg:grid-cols-[4rem_1.1fr_1.5fr_1.2fr] lg:gap-10">
              <span className="text-sm font-bold tabular-nums text-purple">{num(i)}</span>
              <h3 className="text-2xl font-bold leading-tight">{c.title}</h3>
              <p className="leading-relaxed">{c.text}</p>
              <ul className="space-y-1.5 text-[0.95rem] font-medium text-navy">
                {c.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft">
        <Heading {...copy.services} />
        <ServiceList items={services} />
      </Section>

      <Section tone="dark">
        <Heading dark {...copy.why} />
        <FeatureGrid dark items={site.differentiators} />
      </Section>

      <Section>
        <Heading {...copy.products} />
        <ProductShowcase items={products} />
      </Section>

      <Section tone="soft">
        <Heading {...copy.industries} />
        <IndustryList items={industries} />
      </Section>

      <Section>
        <Heading {...copy.approach} />
        <Process />
      </Section>

      <Section tone="soft">
        <Heading {...copy.work} />
        <ul className="mt-14 grid gap-x-16 md:grid-cols-2">
          {products.map((p) => (
            <li key={p.slug} className="border-t-2 border-navy">
              <Link href={`/products/${p.slug}`} className="group block py-8">
                <Endorsement />
                <span className="mt-6 block font-display text-5xl font-extrabold" style={{ color: p.accent }}>
                  {p.name}
                </span>
                <span className="mt-2 block text-sm font-semibold uppercase tracking-[0.12em] text-navy/60">{p.category}</span>
                <span className="mt-5 block text-lg leading-relaxed">{p.summary}</span>
                <span className="mt-5 block text-sm">
                  <span className="font-semibold text-navy">Lotus role:</span> {copy.work.role}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {articles.length > 0 && (
        <Section>
          <Heading {...copy.insights} />
          <ArticleList articles={articles} />
        </Section>
      )}

      <CTA />
    </>
  );
}

export const editorial: Kit = {
  Home,
  PageHero,
  Section,
  Heading,
  Intro,
  ServiceList,
  ProductShowcase,
  IndustryList,
  Process,
  FeatureGrid,
  Panels,
  NumberedGrid,
  ArticleList,
  CTA,
  card: "border border-line bg-white",
  chip: "border border-navy/20 bg-white px-3.5 py-2 text-sm font-medium text-navy",
  articleLayout: "centered",
  insightsStyle: "rows",
};
