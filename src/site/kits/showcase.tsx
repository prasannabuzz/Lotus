/**
 * Concept 3: Showcase. Product-led and energetic: a floating menu, rounded
 * dark slabs, centred headings and content arranged as tiles.
 */
import { ArrowUpRight } from "lucide-react";
import { Endorsement, ProductMark, ProductVisual } from "@/components/product";
import Link from "@/components/site-link";
import { Bullet, ButtonLink, Icon, TextLink } from "@/components/ui";
import { formatDate, getArticles, industries, products, services, site } from "@/lib/content";
import { ctaDefaults, type Kit } from "../kit";
import { Crumbs, copy, isLong, num, plain } from "./shared";

const pill = (dark = false) =>
  `inline-flex rounded-full border px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] ${
    dark ? "border-white/15 bg-white/5 text-cyan" : "border-line bg-white text-purple"
  }`;
const tile = (dark = false) => `rounded-3xl p-7 ${dark ? "border border-white/10 bg-white/5" : "border border-line bg-white"}`;
const chip = "rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-navy";

const Glow = () => (
  <>
    <div aria-hidden="true" className="absolute inset-0 grid-lines" />
    <div
      aria-hidden="true"
      className="absolute -top-48 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-gradient opacity-30 blur-[120px]"
    />
  </>
);

const PageHero: Kit["PageHero"] = ({ eyebrow, title, lead, crumbs, children }) => (
  <section className="on-dark relative overflow-hidden rounded-b-[2.5rem] bg-deep pb-20 pt-32 text-center sm:pb-24 sm:pt-40">
    <Glow />
    <div className="container-x relative">
      {crumbs && <Crumbs items={crumbs} dark center />}
      <p className={`${pill(true)} mt-8`}>{eyebrow}</p>
      <h1
        className={`mx-auto mt-6 max-w-4xl font-extrabold leading-[1.06] !text-white ${
          isLong(title) ? "text-[2.1rem] sm:text-[3rem]" : "text-[2.5rem] sm:text-[3.75rem] lg:text-[4.5rem]"
        }`}
      >
        {title}
      </h1>
      {lead && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">{lead}</p>}
      {children && <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  </section>
);

const Section: Kit["Section"] = ({ tone = "plain", id, children }) =>
  tone === "dark" ? (
    <section id={id} className="bg-white px-3 py-3">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-deep text-white/70">
        <Glow />
        <div className="container-x relative py-20 sm:py-24">{children}</div>
      </div>
    </section>
  ) : (
    <section id={id} className={tone === "soft" ? "bg-mist" : "bg-white"}>
      <div className="container-x py-20 sm:py-24">{children}</div>
    </section>
  );

const Heading: Kit["Heading"] = ({ eyebrow, title, lead, dark, action }) => (
  <div className="mx-auto max-w-3xl text-center">
    {eyebrow && <p className={pill(dark)}>{eyebrow}</p>}
    <h2 className={`mt-5 text-[2rem] font-extrabold leading-[1.1] sm:text-[2.75rem] ${dark ? "!text-white" : ""}`}>{title}</h2>
    {lead && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : ""}`}>{lead}</p>}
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
  <div className="mx-auto max-w-3xl text-center">
    <p className={pill()}>{eyebrow}</p>
    <h2 className="mt-5 text-[2rem] font-extrabold leading-[1.1] sm:text-[2.75rem]">{title}</h2>
    <div className="mt-8 space-y-5 text-lg leading-relaxed">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
    {link && (
      <div className="mt-8">
        <TextLink href={link.href}>{link.label}</TextLink>
      </div>
    )}
  </div>
);

// Tile widths that fill a three-column grid: wide, narrow / narrow, wide / wide, narrow.
const spans = [2, 1, 1, 2, 2, 1];

const ServiceList: Kit["ServiceList"] = ({ items }) => (
  <ul className="mt-12 grid gap-5 lg:grid-cols-3">
    {items.map((s, i) => {
      const big = spans[i % spans.length] === 2;
      return (
        <li key={s.slug} className={big ? "lg:col-span-2" : ""}>
          <Link
            href={`/services/${s.slug}`}
            className={`group flex h-full flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1 ${
              big ? "bg-navy text-white/70" : "border border-line bg-white"
            }`}
          >
            <span className="flex items-start justify-between">
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${big ? "bg-white/10 text-cyan" : "bg-brand-gradient text-white"}`}>
                <Icon name={s.icon} className="h-7 w-7" />
              </span>
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                  big ? "border-white/20 text-white group-hover:bg-white group-hover:text-navy" : "border-line text-navy group-hover:bg-navy group-hover:text-white"
                }`}
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </span>
            <span className={`mt-8 block font-display text-2xl font-bold leading-tight ${big ? "text-white" : "text-navy"}`}>{s.title}</span>
            <span className="mt-3 block leading-relaxed">{s.summary}</span>
            <span className="mt-auto flex flex-wrap gap-2 pt-6">
              {s.items.slice(0, big ? 4 : 2).map((it) => (
                <span
                  key={it}
                  className={`rounded-full px-3 py-1 text-[0.8rem] font-medium ${big ? "bg-white/10 text-white/85" : "bg-mist text-navy/80"}`}
                >
                  {plain(it)}
                </span>
              ))}
            </span>
          </Link>
        </li>
      );
    })}
  </ul>
);

const ProductShowcase: Kit["ProductShowcase"] = ({ items }) => (
  <div className="mt-12 grid gap-6 lg:grid-cols-2">
    {items.map((p) => (
      <article key={p.slug} className="flex flex-col overflow-hidden rounded-[2rem]" style={{ background: p.accentSoft }}>
        <div className="flex justify-center p-8 sm:p-10">
          <ProductVisual product={p} />
        </div>
        <div className="mt-auto rounded-t-[2rem] bg-white/75 p-8 sm:p-10">
          <Endorsement />
          <h3 className="mt-5">
            <ProductMark product={p} />
          </h3>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em]" style={{ color: p.accent }}>
            {p.category}
          </p>
          <p className="mt-5 leading-relaxed text-navy/80">{p.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.capabilities.slice(0, 4).map((c) => (
              <li key={c} className="rounded-full border border-navy/10 bg-white px-3 py-1 text-[0.8rem] font-medium text-navy/80">
                {c}
              </li>
            ))}
            {p.capabilities.length > 4 && (
              <li className="rounded-full px-3 py-1 text-[0.8rem] font-semibold" style={{ color: p.accent }}>
                +{p.capabilities.length - 4} more
              </li>
            )}
          </ul>
          <Link
            href={`/products/${p.slug}`}
            className="group mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: p.accent }}
          >
            Explore {p.name}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </article>
    ))}
  </div>
);

const IndustryList: Kit["IndustryList"] = ({ items }) => (
  <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {items.map((ind) => (
      <li key={ind.slug}>
        <Link
          href={`/industries/${ind.slug}`}
          className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-blue transition-colors group-hover:bg-brand-gradient group-hover:text-white">
            <Icon name={ind.icon} className="h-6 w-6" />
          </span>
          <span className="mt-5 font-display text-lg font-bold text-navy">{ind.title}</span>
          <span className="mt-2 text-[0.92rem] leading-relaxed">{ind.summary}</span>
        </Link>
      </li>
    ))}
  </ul>
);

const Badge = ({ children }: { children: string }) => (
  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold tabular-nums text-white">{children}</span>
);

const Process: Kit["Process"] = ({ dark }) => (
  <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {site.process.map((p, i) => (
      <li key={p.step} className={tile(dark)}>
        <Badge>{num(i)}</Badge>
        <h3 className={`mt-6 text-xl font-bold ${dark ? "!text-white" : ""}`}>{p.step}</h3>
        <p className={`mt-2 leading-relaxed ${dark ? "text-white/65" : ""}`}>{p.text}</p>
      </li>
    ))}
  </ol>
);

const FeatureGrid: Kit["FeatureGrid"] = ({ items, dark }) => (
  <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((f, i) => (
      <li key={f.title} className={tile(dark)}>
        {f.icon ? (
          <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${dark ? "bg-white/10 text-cyan" : "bg-brand-gradient text-white"}`}>
            <Icon name={f.icon} className="h-6 w-6" />
          </span>
        ) : (
          <Badge>{num(i)}</Badge>
        )}
        <h3 className={`mt-6 text-xl font-bold ${dark ? "!text-white" : ""}`}>{f.title}</h3>
        <p className={`mt-2 leading-relaxed ${dark ? "text-white/65" : ""}`}>{f.text}</p>
      </li>
    ))}
  </ul>
);

const Panels: Kit["Panels"] = ({ items }) => (
  <div className="grid gap-6 md:grid-cols-2">
    {items.map((p, i) => {
      const dark = i % 2 === 1;
      return (
        <div key={p.label} className={`rounded-[2rem] p-8 sm:p-11 ${dark ? "bg-navy" : "border border-line bg-white"}`}>
          <p className={pill(dark)}>{p.label}</p>
          <h3 className={`mt-5 font-bold ${p.points.length ? "text-2xl sm:text-3xl" : "text-xl leading-snug sm:text-2xl"} ${dark ? "!text-white" : ""}`}>
            {p.title}
          </h3>
          {p.points.length > 0 && (
            <ul className="mt-6 space-y-3 text-lg leading-relaxed">
              {p.points.map((pt) => (
                <Bullet key={pt} light={dark}>
                  {pt}
                </Bullet>
              ))}
            </ul>
          )}
        </div>
      );
    })}
  </div>
);

const NumberedGrid: Kit["NumberedGrid"] = ({ items, accent }) => (
  <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {items.map((t, i) => (
      <li key={t} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold tabular-nums text-white"
          style={accent ? { background: accent } : undefined}
        >
          {num(i)}
        </span>
        <span className="font-display font-bold leading-snug text-navy">{plain(t)}</span>
      </li>
    ))}
  </ul>
);

const ArticleList: Kit["ArticleList"] = ({ articles }) => (
  <ul className="mt-12 grid gap-6 md:grid-cols-3">
    {articles.map((a) => (
      <li key={a.slug}>
        <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-transform duration-300 hover:-translate-y-1">
          <span aria-hidden="true" className="h-1.5 bg-brand-gradient" />
          <div className="flex flex-1 flex-col p-7">
            <p>
              <span className="rounded-full bg-mist px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-purple">{a.category}</span>
            </p>
            <h3 className="mt-5 text-xl font-bold leading-snug">
              <Link href={`/insights/${a.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-blue">
                {a.title}
              </Link>
            </h3>
            <p className="mt-3 leading-relaxed">{a.excerpt}</p>
            <p className="mt-auto pt-6 text-sm text-body/70">
              <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingMinutes} min read
            </p>
          </div>
        </article>
      </li>
    ))}
  </ul>
);

const CTA: Kit["CTA"] = ({ title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <section className="bg-white px-3 py-3">
    <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-gradient text-center">
      <div aria-hidden="true" className="absolute inset-0 grid-lines" />
      <div className="container-x relative py-20 sm:py-28">
        <h2 className="mx-auto max-w-3xl text-[2.2rem] font-extrabold leading-[1.06] !text-white sm:text-[3.5rem]">{title}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/contact" variant="light">
            Start a Conversation
          </ButtonLink>
          <ButtonLink href="/contact?intent=consultation" variant="outlineLight">
            Schedule a Consultation
          </ButtonLink>
        </div>
      </div>
    </div>
  </section>
);

function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      {/* Hero with the products up front */}
      <section className="relative overflow-hidden rounded-b-[2.5rem] bg-deep">
        <Glow />
        <div className="container-x relative grid items-center gap-14 pb-24 pt-32 lg:grid-cols-[1.05fr_1fr] lg:pb-32 lg:pt-44">
          <div>
            <p className={pill(true)}>{copy.eyebrow}</p>
            <h1 className="mt-6 text-[2.75rem] font-extrabold leading-[1.04] !text-white sm:text-[4rem] lg:text-[4.5rem]">
              {copy.headline} <span className="text-gradient">{copy.headlineEnd}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{copy.lead}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="light">
                {copy.primary}
              </ButtonLink>
              <ButtonLink href="#capabilities" variant="outlineLight" arrow={false}>
                {copy.secondary}
              </ButtonLink>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <p className="mb-5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white/50">Products we build and own</p>
            {products.map((p, i) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className={`group block rounded-[2rem] p-7 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:-translate-y-1 ${
                  i % 2 === 0 ? "-rotate-2 lg:mr-14" : "mt-5 rotate-1 lg:ml-14"
                }`}
                style={{ background: p.accentSoft }}
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="font-display text-4xl font-extrabold" style={{ color: p.accent }}>
                    {p.name}
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white" style={{ background: p.accent }}>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
                <span className="mt-1 block text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-navy/60">{p.category}</span>
                <span className="mt-4 block leading-relaxed text-navy/80">{p.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Three pillars, overlapping the hero */}
      <section className="bg-white">
        <ul className="container-x relative z-10 -mt-10 grid gap-4 md:grid-cols-3">
          {site.pillars.map((p, i) => (
            <li key={p.title} className="rounded-3xl border border-line bg-white p-7 shadow-[0_20px_50px_-30px_rgba(16,26,58,0.4)]">
              <Badge>{num(i)}</Badge>
              <h2 className="mt-5 text-xl font-bold">{p.title}</h2>
              <p className="mt-2 leading-relaxed">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Section>
        <Intro {...copy.intro} />
      </Section>

      <Section tone="soft" id="capabilities">
        <Heading {...copy.capabilities} />
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {site.capabilities.map((c) => (
            <li key={c.title} className="rounded-3xl border border-line bg-white p-8 sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                <Icon name={c.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-7 text-2xl font-bold">{c.title}</h3>
              <p className="mt-3 leading-relaxed">{c.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.points.map((pt) => (
                  <li key={pt} className="rounded-full bg-mist px-3 py-1 text-[0.82rem] font-medium text-navy/80">
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Heading {...copy.products} />
        <ProductShowcase items={products} />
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
        <Heading {...copy.industries} />
        <IndustryList items={industries} />
      </Section>

      <Section tone="soft">
        <Heading {...copy.approach} />
        <Process />
      </Section>

      <Section>
        <Heading {...copy.work} />
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {products.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/products/${p.slug}`}
                className="group flex h-full items-center justify-between gap-6 rounded-3xl border border-line bg-white p-8 transition-colors hover:border-navy/40"
              >
                <span>
                  <Endorsement />
                  <span className="mt-4 block font-display text-3xl font-extrabold" style={{ color: p.accent }}>
                    {p.name}
                  </span>
                  <span className="mt-2 block text-sm">
                    <span className="font-semibold text-navy">Lotus role:</span> {copy.work.role}
                  </span>
                </span>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-navy/40 transition-colors group-hover:text-blue" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {articles.length > 0 && (
        <Section tone="soft">
          <Heading {...copy.insights} />
          <ArticleList articles={articles} />
        </Section>
      )}

      <CTA />
    </>
  );
}

export const showcase: Kit = {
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
  card: "rounded-3xl border border-line bg-white",
  chip,
  articleLayout: "sidebar",
  insightsStyle: "cards",
};
