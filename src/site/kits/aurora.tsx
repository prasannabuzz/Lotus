/**
 * Concept 12: Aurora. Dark on every page, with soft glowing colour behind
 * translucent glass panels. The dark surface and light "ink" colours are set
 * for the whole concept in themes.css, so shared parts follow automatically;
 * product-coloured areas stay light through the `brand-light` class.
 */
import { ArrowUpRight, Check } from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { Endorsement, ProductVisual } from "@/components/product";
import Link from "@/components/site-link";
import { ButtonLink, Icon, TextLink } from "@/components/ui";
import { formatDate, getArticles, industries, products, services, site, type Product } from "@/lib/content";
import { ctaDefaults, type Kit } from "../kit";
import { Crumbs, copy, isLong, num, plain, twoTone } from "./shared";

const glass = "rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-md";
const glow = "transition-all duration-300 hover:border-cyan/50 hover:shadow-[0_0_44px_-14px_var(--color-cyan)]";
const pill = "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-cyan";

/** Icon tile with a gradient edge. */
const IconTile = ({ name }: { name: string }) => (
  <span className="inline-flex rounded-xl bg-brand-gradient p-px">
    <span className="flex h-12 w-12 items-center justify-center rounded-[11px] bg-deep text-cyan">
      <Icon name={name} className="h-6 w-6" />
    </span>
  </span>
);

/** Product name in a lightened version of its own colour, so it reads on dark. */
const ProductName = ({ p, className = "text-4xl" }: { p: Product; className?: string }) => (
  <span className={`font-display font-extrabold ${className}`} style={{ color: `color-mix(in srgb, ${p.accent} 62%, white)` }}>
    {p.name}
  </span>
);

const PageHero: Kit["PageHero"] = ({ eyebrow, title, lead, crumbs, children }) => (
  <section className="relative overflow-hidden border-b border-white/10">
    <div className="container-x relative pb-16 pt-8 text-center sm:pb-24">
      {crumbs && <Crumbs items={crumbs} dark center />}
      <p className={`${pill} mt-12`}>{eyebrow}</p>
      <h1
        className={`mx-auto mt-6 max-w-4xl font-extrabold leading-[1.06] !text-white ${
          isLong(title) ? "text-[2.1rem] sm:text-[3rem]" : "text-[2.6rem] sm:text-[4rem] lg:text-[4.75rem]"
        }`}
      >
        {twoTone(title, "text-gradient")}
      </h1>
      {lead && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">{lead}</p>}
      {children && <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  </section>
);

const Section: Kit["Section"] = ({ tone = "plain", id, children }) => (
  <section id={id} className={`border-b border-white/10 ${tone === "soft" ? "bg-white/[0.03]" : tone === "dark" ? "bg-black/30" : ""}`}>
    <div className="container-x py-20 sm:py-24">{children}</div>
  </section>
);

const Heading: Kit["Heading"] = ({ eyebrow, title, lead, action }) => (
  <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
    <div className="max-w-3xl">
      <span aria-hidden="true" className="block h-px w-24 bg-brand-gradient" />
      {eyebrow && <p className="mt-6 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-cyan">{eyebrow}</p>}
      <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] !text-white sm:text-[2.9rem]">{twoTone(title, "text-gradient")}</h2>
      {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{lead}</p>}
    </div>
    {action && (
      <ButtonLink href={action.href} variant="outlineLight" className="shrink-0 self-start lg:self-auto">
        {action.label}
      </ButtonLink>
    )}
  </div>
);

const Intro: Kit["Intro"] = ({ eyebrow, title, paragraphs, link }) => (
  <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
    <div>
      <span aria-hidden="true" className="block h-px w-24 bg-brand-gradient" />
      <p className="mt-6 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-cyan">{eyebrow}</p>
      <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.1] !text-white sm:text-[2.9rem]">{twoTone(title, "text-gradient")}</h2>
      {link && (
        <div className="mt-8">
          <TextLink href={link.href} light>
            {link.label}
          </TextLink>
        </div>
      )}
    </div>
    <div className={`${glass} space-y-5 p-7 text-lg leading-relaxed text-white/75 sm:p-9`}>
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  </div>
);

const ServiceList: Kit["ServiceList"] = ({ items }) => (
  <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
    {items.map((s) => (
      <li key={s.slug}>
        <Link href={`/services/${s.slug}`} className={`${glass} ${glow} group flex h-full flex-col p-7`}>
          <span className="flex items-start justify-between">
            <IconTile name={s.icon} />
            <ArrowUpRight className="h-5 w-5 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" aria-hidden="true" />
          </span>
          <span className="mt-7 font-display text-xl font-bold leading-tight text-white">{s.title}</span>
          <span className="mt-3 leading-relaxed text-white/65">{s.summary}</span>
          <span className="mt-auto flex flex-wrap gap-2 pt-6">
            {s.items.slice(0, 2).map((it) => (
              <span key={it} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[0.78rem] text-white/70">
                {plain(it)}
              </span>
            ))}
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

const ProductShowcase: Kit["ProductShowcase"] = ({ items }) => (
  <div className="mt-12 grid gap-6 lg:grid-cols-2">
    {items.map((p) => (
      <article key={p.slug} className={`${glass} flex flex-col p-5 sm:p-6`}>
        <div className="flex justify-center rounded-xl p-7" style={{ background: p.accentSoft }}>
          <ProductVisual product={p} />
        </div>
        <div className="flex flex-1 flex-col px-2 pb-2 pt-7 sm:px-3">
          <Endorsement light />
          <h3 className="mt-4">
            <ProductName p={p} />
          </h3>
          <p className="mt-2 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/60">{p.category}</p>
          <p className="mt-4 leading-relaxed text-white/70">{p.description}</p>
          <ul className="mt-6 grid gap-x-6 gap-y-2 text-[0.92rem] text-white/75 sm:grid-cols-2">
            {p.capabilities.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-cyan" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-7">
            <ButtonLink href={`/products/${p.slug}`} variant="light">
              Explore {p.name}
            </ButtonLink>
          </div>
        </div>
      </article>
    ))}
  </div>
);

const IndustryList: Kit["IndustryList"] = ({ items }) => (
  <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {items.map((ind) => (
      <li key={ind.slug}>
        <Link href={`/industries/${ind.slug}`} className={`${glass} ${glow} flex h-full flex-col p-6`}>
          <Icon name={ind.icon} className="h-7 w-7 text-cyan" />
          <span className="mt-5 font-display text-lg font-bold text-white">{ind.title}</span>
          <span className="mt-2 text-[0.92rem] leading-relaxed text-white/60">{ind.summary}</span>
        </Link>
      </li>
    ))}
  </ul>
);

const Process: Kit["Process"] = () => (
  <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
    <span aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-px bg-brand-gradient lg:block" />
    {site.process.map((p, i) => (
      <li key={p.step} className="lg:pt-6">
        <div className={`${glass} h-full p-5`}>
          <span className="text-gradient font-display text-3xl font-extrabold">{num(i)}</span>
          <h3 className="mt-3 text-lg font-bold !text-white">{p.step}</h3>
          <p className="mt-1.5 text-[0.9rem] leading-relaxed text-white/60">{p.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

const FeatureGrid: Kit["FeatureGrid"] = ({ items }) => (
  <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((f, i) => (
      <li key={f.title} className={`${glass} p-7`}>
        {f.icon ? <IconTile name={f.icon} /> : <span className="text-gradient font-display text-3xl font-extrabold">{num(i)}</span>}
        <h3 className="mt-6 text-xl font-bold !text-white">{f.title}</h3>
        <p className="mt-2 leading-relaxed text-white/65">{f.text}</p>
      </li>
    ))}
  </ul>
);

const Panels: Kit["Panels"] = ({ items }) => (
  <div className="grid gap-6 md:grid-cols-2">
    {items.map((p) => (
      <div key={p.label} className={`${glass} p-8 sm:p-10`}>
        <p className={pill}>{p.label}</p>
        <h3 className={`mt-6 font-bold !text-white ${p.points.length ? "text-2xl sm:text-[1.75rem]" : "text-xl leading-snug sm:text-2xl"}`}>{p.title}</h3>
        {p.points.length > 0 && (
          <ul className="mt-6 space-y-3 text-lg leading-relaxed text-white/75">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient" />
                {pt}
              </li>
            ))}
          </ul>
        )}
      </div>
    ))}
  </div>
);

const NumberedGrid: Kit["NumberedGrid"] = ({ items }) => (
  <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {items.map((t, i) => (
      <li key={t} className={`${glass} flex items-center gap-4 p-5`}>
        <span className="text-gradient font-display text-xl font-extrabold">{num(i)}</span>
        <span className="font-semibold leading-snug text-white">{plain(t)}</span>
      </li>
    ))}
  </ul>
);

const ArticleList: Kit["ArticleList"] = ({ articles }) => (
  <ul className="mt-12 grid gap-5 md:grid-cols-3">
    {articles.map((a) => (
      <li key={a.slug}>
        <article className={`${glass} ${glow} group relative flex h-full flex-col p-7`}>
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-cyan">{a.category}</p>
          <h3 className="mt-4 text-xl font-bold leading-snug !text-white">
            <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0">
              {a.title}
            </Link>
          </h3>
          <p className="mt-3 leading-relaxed text-white/65">{a.excerpt}</p>
          <p className="mt-auto pt-6 text-sm text-white/45">
            <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingMinutes} min read
          </p>
        </article>
      </li>
    ))}
  </ul>
);

const CTA: Kit["CTA"] = ({ title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <section>
    <div className="container-x py-16 sm:py-24">
      <div className="rounded-3xl bg-brand-gradient p-px">
        <div className="rounded-[calc(1.5rem-1px)] bg-deep/90 px-6 py-16 text-center backdrop-blur sm:px-12 sm:py-20">
          <p className={pill}>Start a conversation</p>
          <h2 className="mx-auto mt-6 max-w-3xl text-[2.2rem] font-extrabold leading-[1.08] !text-white sm:text-[3.5rem]">{twoTone(title, "text-gradient")}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{text}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" variant="light">
              Start a Conversation
            </ButtonLink>
            <ButtonLink href="/contact?intent=consultation" variant="outlineLight">
              Schedule a Consultation
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  </section>
);

function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-6 w-[46rem] max-w-none -translate-x-1/2 opacity-25">
          <HeroVisual />
        </div>
        <div className="container-x relative pb-16 pt-20 text-center sm:pt-32">
          <p className={pill}>{copy.eyebrow}</p>
          <h1 className="mx-auto mt-7 max-w-5xl text-[2.9rem] font-extrabold leading-[1.02] !text-white sm:text-[4.75rem] lg:text-[5.75rem]">
            {copy.headline} <span className="text-gradient">{copy.headlineEnd}</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{copy.lead}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" variant="light">
              {copy.primary}
            </ButtonLink>
            <ButtonLink href="#capabilities" variant="outlineLight" arrow={false}>
              {copy.secondary}
            </ButtonLink>
          </div>
          <ul className="mt-20 grid gap-4 text-left md:grid-cols-3">
            {site.pillars.map((p, i) => (
              <li key={p.title} className={`${glass} p-6`}>
                <span className="text-gradient font-display text-2xl font-extrabold">{num(i)}</span>
                <h2 className="mt-3 text-lg font-bold !text-white">{p.title}</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-white/65">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section>
        <Intro {...copy.intro} />
      </Section>

      <Section tone="soft" id="capabilities">
        <Heading {...copy.capabilities} />
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {site.capabilities.map((c) => (
            <li key={c.title} className={`${glass} p-8`}>
              <IconTile name={c.icon} />
              <h3 className="mt-7 text-2xl font-bold !text-white">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-white/65">{c.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.points.map((pt) => (
                  <li key={pt} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[0.8rem] text-white/75">
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Heading {...copy.services} />
        <ServiceList items={services} />
      </Section>

      <Section tone="dark">
        <Heading {...copy.why} />
        <FeatureGrid items={site.differentiators} />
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
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className={`${glass} ${glow} group flex h-full flex-col p-7`}>
                <Endorsement light />
                <span className="mt-5 block">
                  <ProductName p={p} />
                </span>
                <span className="mt-3 leading-relaxed text-white/70">{p.summary}</span>
                <span className="mt-5 text-sm text-white/55">
                  <span className="font-semibold text-white/85">Lotus role:</span> {copy.work.role}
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

export const aurora: Kit = {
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
  card: glass,
  chip: "rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-white/85",
  articleLayout: "centered",
  insightsStyle: "cards",
};
