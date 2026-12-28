/**
 * Concept 11: Narrative. The site reads as a story: a narrow reading column
 * beside a line that runs down the page, with each section marked on it as a
 * numbered chapter. Chapter numbers come from a CSS counter (see themes.css).
 */
import { ArrowRight } from "lucide-react";
import { Endorsement, ProductMark, ProductVisual } from "@/components/product";
import Link from "@/components/site-link";
import { ButtonLink, Icon, TextLink } from "@/components/ui";
import { brandAsset, formatDate, getArticles, industries, products, services, site } from "@/lib/content";
import { ctaDefaults, type Kit } from "../kit";
import { Crumbs, copy, isLong, num, plain } from "./shared";

/* eslint-disable @next/next/no-img-element */

/** The reading column, with the story line down its left edge. */
const column = (dark = false) => `relative mx-auto max-w-4xl border-l pl-8 sm:pl-14 ${dark ? "border-white/20" : "border-navy/20"}`;
const label = (dark = false) => `text-[0.78rem] font-semibold uppercase tracking-[0.16em] ${dark ? "text-cyan" : "text-blue"}`;

/** A marker sitting on the story line. Its parent must be `relative` and directly inside the column. */
const Dot = ({ dark = false, small = false }: { dark?: boolean; small?: boolean }) => (
  <span
    aria-hidden="true"
    className={`absolute -left-8 -translate-x-1/2 rounded-full sm:-left-14 ${
      small ? "top-2 h-2 w-2" : "top-1 h-3.5 w-3.5 ring-4"
    } ${dark ? "bg-cyan ring-navy" : small ? "bg-navy/40" : "bg-blue ring-white"}`}
  />
);

const PageHero: Kit["PageHero"] = ({ eyebrow, title, lead, crumbs, children }) => (
  <section className="bg-white">
    <div className="container-x">
      <div className={`${column()} pb-14 pt-10 sm:pb-20 sm:pt-14`}>
        {crumbs && <Crumbs items={crumbs} />}
        <div className="relative mt-12">
          <Dot />
          <p className={label()}>{eyebrow}</p>
        </div>
        <h1 className={`mt-5 font-bold leading-[1.06] ${isLong(title) ? "text-[2.1rem] sm:text-[2.9rem]" : "text-[2.6rem] sm:text-[3.75rem] lg:text-[4.25rem]"}`}>{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-xl leading-relaxed">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
  </section>
);

const Section: Kit["Section"] = ({ tone = "plain", id, children }) => (
  <section id={id} className={tone === "dark" ? "bg-navy text-white/75" : tone === "soft" ? "bg-mist" : "bg-white"}>
    <div className="container-x">
      <div className={`${column(tone === "dark")} py-16 sm:py-24`}>{children}</div>
    </div>
  </section>
);

const Heading: Kit["Heading"] = ({ eyebrow, title, lead, dark, action }) => (
  <div>
    <div className="relative">
      <Dot dark={dark} />
      <p className={`chapter-label ${label(dark)}`}>{eyebrow}</p>
    </div>
    <h2 className={`mt-4 text-[2rem] font-bold leading-[1.1] sm:text-[2.75rem] ${dark ? "!text-white" : ""}`}>{title}</h2>
    {lead && <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/75" : ""}`}>{lead}</p>}
    {action && (
      <div className="mt-6">
        <TextLink href={action.href} light={dark}>
          {action.label}
        </TextLink>
      </div>
    )}
  </div>
);

const Intro: Kit["Intro"] = ({ eyebrow, title, paragraphs, link }) => (
  <div>
    <div className="relative">
      <Dot />
      <p className={`chapter-label ${label()}`}>{eyebrow}</p>
    </div>
    <h2 className="mt-4 text-[2rem] font-bold leading-[1.1] sm:text-[2.75rem]">{title}</h2>
    <div className="mt-8 max-w-2xl space-y-5 text-lg leading-[1.8]">
      {paragraphs.map((p, i) => (
        <p
          key={i}
          className={
            i === 0
              ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[4.2rem] first-letter:font-bold first-letter:leading-[0.8] first-letter:text-blue"
              : ""
          }
        >
          {p}
        </p>
      ))}
    </div>
    {link && (
      <div className="mt-8">
        <TextLink href={link.href}>{link.label}</TextLink>
      </div>
    )}
  </div>
);

const ServiceList: Kit["ServiceList"] = ({ items }) => (
  <ol className="mt-12 space-y-12">
    {items.map((s, i) => (
      <li key={s.slug} className="relative">
        <Dot small />
        <Link href={`/services/${s.slug}`} className="group block">
          <span className="flex items-baseline gap-4">
            <span className="font-display text-sm font-bold tabular-nums text-blue">{num(i)}</span>
            <span className="font-display text-2xl font-bold leading-tight text-navy transition-colors group-hover:text-blue sm:text-[1.75rem]">{s.title}</span>
          </span>
          <span className="mt-3 block max-w-2xl text-lg leading-relaxed">{s.summary}</span>
          <span className="mt-4 block max-w-2xl border-l-2 border-blue pl-5 font-display text-lg font-semibold italic leading-snug text-navy">{s.benefit}</span>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue">
            Read about this service
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
      </li>
    ))}
  </ol>
);

const ProductShowcase: Kit["ProductShowcase"] = ({ items }) => (
  <div className="mt-12 space-y-14">
    {items.map((p) => (
      <article key={p.slug} className="relative">
        <Dot small />
        <div className="flex justify-center rounded-2xl p-8 sm:p-10" style={{ background: p.accentSoft }}>
          <ProductVisual product={p} />
        </div>
        <div className="mt-8 grid gap-8 sm:grid-cols-[1.3fr_1fr]">
          <div>
            <Endorsement />
            <h3 className="mt-4">
              <ProductMark product={p} />
            </h3>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em]" style={{ color: p.accent }}>
              {p.category}
            </p>
            <p className="mt-5 text-lg leading-relaxed">{p.description}</p>
            <div className="mt-6">
              <TextLink href={`/products/${p.slug}`}>Explore {p.name}</TextLink>
            </div>
          </div>
          <ul className="space-y-2 border-l border-line pl-6 text-[0.95rem] text-navy">
            {p.capabilities.map((c) => (
              <li key={c} className="flex gap-3">
                <span aria-hidden="true" style={{ color: p.accent }}>
                  —
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </article>
    ))}
  </div>
);

const IndustryList: Kit["IndustryList"] = ({ items }) => (
  <ul className="mt-12 grid gap-x-12 sm:grid-cols-2">
    {items.map((ind) => (
      <li key={ind.slug} className="border-b border-line">
        <Link href={`/industries/${ind.slug}`} className="group block py-6">
          <span className="flex items-center gap-3">
            <Icon name={ind.icon} className="h-5 w-5 shrink-0 text-blue" />
            <span className="font-display text-xl font-bold text-navy transition-colors group-hover:text-blue">{ind.title}</span>
            <span aria-hidden="true" className="mx-1 flex-1 border-b border-dotted border-navy/30" />
            <ArrowRight className="h-4 w-4 text-navy/40 transition-all group-hover:translate-x-1 group-hover:text-blue" aria-hidden="true" />
          </span>
          <span className="mt-2 block leading-relaxed">{ind.summary}</span>
        </Link>
      </li>
    ))}
  </ul>
);

const Process: Kit["Process"] = ({ dark }) => (
  <ol className="mt-12 space-y-9">
    {site.process.map((p, i) => (
      <li key={p.step} className="relative">
        <span
          aria-hidden="true"
          className={`absolute -left-8 top-0 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border text-xs font-bold tabular-nums sm:-left-14 ${
            dark ? "border-cyan bg-navy text-cyan" : "border-blue bg-white text-blue"
          }`}
        >
          {num(i)}
        </span>
        <h3 className={`text-2xl font-bold ${dark ? "!text-white" : ""}`}>{p.step}</h3>
        <p className={`mt-1.5 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/70" : ""}`}>{p.text}</p>
      </li>
    ))}
  </ol>
);

const FeatureGrid: Kit["FeatureGrid"] = ({ items, dark }) => (
  <ul className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2">
    {items.map((f, i) => (
      <li key={f.title}>
        <span className={`font-display text-sm font-bold tabular-nums ${dark ? "text-cyan" : "text-blue"}`}>{num(i)}</span>
        <h3 className={`mt-2 text-xl font-bold ${dark ? "!text-white" : ""}`}>{f.title}</h3>
        <p className={`mt-2 leading-relaxed ${dark ? "text-white/70" : ""}`}>{f.text}</p>
      </li>
    ))}
  </ul>
);

const Panels: Kit["Panels"] = ({ items }) => (
  <div className="grid gap-12 sm:grid-cols-2">
    {items.map((p) => (
      <div key={p.label} className="relative">
        <p className={label()}>{p.label}</p>
        <h3 className={`mt-3 font-bold ${p.points.length ? "text-2xl" : "font-display text-xl italic leading-snug sm:text-2xl"}`}>{p.title}</h3>
        {p.points.length > 0 && (
          <ul className="mt-5 space-y-3 leading-relaxed">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-3">
                <span aria-hidden="true" className="text-blue">
                  —
                </span>
                {pt}
              </li>
            ))}
          </ul>
        )}
      </div>
    ))}
  </div>
);

const NumberedGrid: Kit["NumberedGrid"] = ({ items, accent }) => (
  <ol className="mt-10 grid gap-x-12 sm:grid-cols-2">
    {items.map((t, i) => (
      <li key={t} className="flex items-baseline gap-4 border-b border-line py-4">
        <span className="font-display text-sm font-bold tabular-nums text-blue" style={accent ? { color: accent } : undefined}>
          {num(i)}
        </span>
        <span className="font-display text-lg font-semibold text-navy">{plain(t)}</span>
      </li>
    ))}
  </ol>
);

const ArticleList: Kit["ArticleList"] = ({ articles }) => (
  <ul className="mt-12 space-y-10">
    {articles.map((a) => (
      <li key={a.slug} className="relative">
        <Dot small />
        <article className="group relative">
          <p className="text-sm">
            <span className="font-semibold uppercase tracking-[0.12em] text-blue">{a.category}</span>
            <span className="mx-2 text-body/50">·</span>
            <time dateTime={a.date}>{formatDate(a.date)}</time>
          </p>
          <h3 className="mt-2 text-2xl font-bold leading-snug sm:text-[1.75rem]">
            <Link href={`/insights/${a.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-blue">
              {a.title}
            </Link>
          </h3>
          <p className="mt-2 max-w-2xl text-lg leading-relaxed">{a.excerpt}</p>
        </article>
      </li>
    ))}
  </ul>
);

const CTA: Kit["CTA"] = ({ title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <section className="bg-mist">
    <div className="container-x">
      <div className={`${column()} pb-20 pt-16 sm:pb-28 sm:pt-24`}>
        <div className="relative">
          <Dot />
          <p className={label()}>The next chapter is yours</p>
        </div>
        <h2 className="mt-5 text-[2.3rem] font-bold leading-[1.06] sm:text-[3.5rem]">{title}</h2>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed">{text}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/contact">Start a Conversation</ButtonLink>
          <ButtonLink href="/contact?intent=consultation" variant="outline">
            Schedule a Consultation
          </ButtonLink>
        </div>
      </div>
    </div>
  </section>
);

function Home() {
  const articles = getArticles().slice(0, 3);
  const mark = brandAsset("logo-mark");
  return (
    <>
      <section className="bg-white">
        <div className="container-x">
          <div className={`${column()} pb-16 pt-14 sm:pb-24 sm:pt-20`}>
            {mark && <img src={mark} alt="" className="h-16 w-auto" />}
            <div className="relative mt-10">
              <Dot />
              <p className={label()}>{copy.eyebrow}</p>
            </div>
            <h1 className="mt-5 text-[2.9rem] font-bold leading-[1.02] sm:text-[4.5rem] lg:text-[5.25rem]">
              {copy.headline} <span className="text-gradient">{copy.headlineEnd}</span>
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{copy.lead}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact">{copy.primary}</ButtonLink>
              <ButtonLink href="#capabilities" variant="outline" arrow={false}>
                {copy.secondary}
              </ButtonLink>
            </div>
            <ul className="mt-16 space-y-7">
              {site.pillars.map((p) => (
                <li key={p.title} className="relative">
                  <Dot small />
                  <h2 className="text-xl font-bold">{p.title}</h2>
                  <p className="mt-1 max-w-2xl leading-relaxed">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section tone="soft">
        <Intro {...copy.intro} />
      </Section>

      <Section id="capabilities">
        <Heading {...copy.capabilities} />
        <ul className="mt-12 space-y-10">
          {site.capabilities.map((c) => (
            <li key={c.title} className="relative">
              <Dot small />
              <h3 className="flex items-center gap-3 text-2xl font-bold">
                <Icon name={c.icon} className="h-6 w-6 shrink-0 text-blue" />
                {c.title}
              </h3>
              <p className="mt-2 max-w-2xl text-lg leading-relaxed">{c.text}</p>
              <p className="mt-3 text-[0.95rem] font-medium text-navy">{c.points.join("  ·  ")}</p>
            </li>
          ))}
        </ul>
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
        <ul className="mt-12 space-y-9">
          {products.map((p) => (
            <li key={p.slug} className="relative">
              <Dot small />
              <Link href={`/products/${p.slug}`} className="group block">
                <span className="font-display text-4xl font-extrabold" style={{ color: p.accent }}>
                  {p.name}
                </span>
                <span className="mt-2 block max-w-2xl text-lg leading-relaxed">{p.summary}</span>
                <span className="mt-2 block text-sm">
                  <span className="font-semibold text-navy">Lotus-owned product.</span> Role: {copy.work.role}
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

export const narrative: Kit = {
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
  card: "rounded-xl border border-line bg-white",
  chip: "rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-navy",
  articleLayout: "centered",
  insightsStyle: "rows",
};
