/* eslint-disable @next/next/no-img-element */
/**
 * Concept 8: System. AI-forward, drawn from Maitri: a soft colour wash,
 * monospace tags, heavy two-tone headlines, small numbered cards, and a
 * diagram in the hero showing how Lotus fits together.
 */
import { ArrowUpRight, Check } from "lucide-react";
import { Endorsement, ProductMark, ProductVisual } from "@/components/product";
import Link from "@/components/site-link";
import { ButtonLink, Icon } from "@/components/ui";
import { brandAsset, formatDate, getArticles, industries, products, services, site } from "@/lib/content";
import { ctaDefaults, type Kit } from "../kit";
import { Crumbs, copy, isLong, num, plain, twoTone } from "./shared";

const mono = "font-mono text-[0.72rem]";
const card = "rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(16,26,58,0.04),0_14px_34px_-22px_rgba(16,26,58,0.3)]";
const darkCard = "rounded-2xl border border-white/10 bg-white/5";

const Tag = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <p className={`${mono} inline-flex items-center gap-2 rounded-md border px-2.5 py-1 ${dark ? "border-cyan/30 bg-cyan/10 text-cyan" : "border-cyan/40 bg-cyan/10 text-navy"}`}>
    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan" />
    {children}
  </p>
);

/** Card header: an icon tile on the left, a monospace index on the right. */
const CardTop = ({ icon, index, dark = false }: { icon?: string; index: number; dark?: boolean }) => (
  <div className="flex items-center justify-between">
    <span className={`flex h-9 w-9 items-center justify-center rounded-lg border ${dark ? "border-cyan/30 bg-cyan/10 text-cyan" : "border-cyan/40 bg-cyan/10 text-blue"}`}>
      {icon ? <Icon name={icon} className="h-4.5 w-4.5" /> : <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />}
    </span>
    <span className={`${mono} ${dark ? "text-white/40" : "text-navy/40"}`}>{num(index)}</span>
  </div>
);

const Ticked = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-2.5">
    <Check className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
    <span>{children}</span>
  </li>
);

const PageHero: Kit["PageHero"] = ({ eyebrow, title, lead, crumbs, children }) => (
  <section className="wash border-b border-line">
    <div className="container-x pb-16 pt-8 sm:pb-24">
      {crumbs && <Crumbs items={crumbs} />}
      <div className="mt-12">
        <Tag>{eyebrow}</Tag>
      </div>
      <h1
        className={`mt-6 max-w-4xl font-extrabold leading-[1.03] ${
          isLong(title) ? "text-[2.2rem] sm:text-[3rem]" : "text-[2.6rem] sm:text-[4rem] lg:text-[4.5rem]"
        }`}
      >
        {twoTone(title, "text-gradient")}
      </h1>
      {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">{lead}</p>}
      {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
    </div>
  </section>
);

const Section: Kit["Section"] = ({ tone = "plain", id, children }) => (
  <section id={id} className={tone === "dark" ? "bg-deep text-white/70" : tone === "soft" ? "wash" : "bg-white"}>
    <div className="container-x py-20 sm:py-24">{children}</div>
  </section>
);

const Heading: Kit["Heading"] = ({ eyebrow, title, lead, dark, action }) => (
  <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
    <div className="max-w-3xl">
      {eyebrow && <Tag dark={dark}>{eyebrow}</Tag>}
      <h2 className={`mt-5 text-[2.1rem] font-extrabold leading-[1.06] sm:text-[3rem] ${dark ? "!text-white" : ""}`}>
        {twoTone(title, dark ? "text-cyan" : "text-gradient")}
      </h2>
      {lead && <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/70" : ""}`}>{lead}</p>}
    </div>
    {action && (
      <ButtonLink href={action.href} variant={dark ? "outlineLight" : "outline"} className="shrink-0 self-start lg:self-auto">
        {action.label}
      </ButtonLink>
    )}
  </div>
);

const Intro: Kit["Intro"] = ({ eyebrow, title, paragraphs, link }) => (
  <div>
    <Tag>{eyebrow}</Tag>
    <h2 className="mt-5 max-w-3xl text-[2.1rem] font-extrabold leading-[1.06] sm:text-[3rem]">{twoTone(title, "text-gradient")}</h2>
    <ul className={`mt-10 grid gap-5 ${paragraphs.length > 2 ? "md:grid-cols-3" : paragraphs.length === 2 ? "md:grid-cols-2" : "max-w-3xl"}`}>
      {paragraphs.map((p, i) => (
        <li key={i} className={`${card} p-6`}>
          <CardTop index={i} />
          <p className="mt-5 leading-relaxed">{p}</p>
        </li>
      ))}
    </ul>
    {link && (
      <div className="mt-8">
        <ButtonLink href={link.href} variant="outline">
          {link.label}
        </ButtonLink>
      </div>
    )}
  </div>
);

const ServiceList: Kit["ServiceList"] = ({ items }) => (
  <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
    {items.map((s, i) => (
      <li key={s.slug}>
        <Link href={`/services/${s.slug}`} className={`${card} group flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1`}>
          <CardTop icon={s.icon} index={i} />
          <span className="mt-6 font-display text-xl font-bold leading-tight text-navy">{s.title}</span>
          <span className="mt-2 leading-relaxed">{s.summary}</span>
          <span className={`${mono} mt-auto flex items-center gap-1.5 pt-6 text-blue`}>
            explore service
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

const ProductShowcase: Kit["ProductShowcase"] = ({ items }) => (
  <div className="mt-12 grid gap-6 lg:grid-cols-2">
    {items.map((p) => (
      <article key={p.slug} className={`${card} flex flex-col p-6 sm:p-8`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Endorsement />
          <span className={`${mono} rounded-md border px-2 py-0.5`} style={{ color: p.accent, borderColor: p.accent }}>
            {p.category.toLowerCase()}
          </span>
        </div>
        <h3 className="mt-6">
          <ProductMark product={p} />
        </h3>
        <p className="mt-4 leading-relaxed">{p.description}</p>
        <div className="mt-6 flex justify-center rounded-xl p-6" style={{ background: p.accentSoft }}>
          <ProductVisual product={p} />
        </div>
        <ul className={`${mono} mt-6 grid gap-x-6 gap-y-2 text-navy/75 sm:grid-cols-2`}>
          {p.capabilities.map((c) => (
            <li key={c} className="flex gap-2">
              <span style={{ color: p.accent }}>→</span>
              {c.toLowerCase()}
            </li>
          ))}
        </ul>
        <Link
          href={`/products/${p.slug}`}
          className="group mt-8 inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-[0.92rem] font-semibold text-white hover:opacity-90"
          style={{ background: p.accent }}
        >
          Explore {p.name}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </article>
    ))}
  </div>
);

const IndustryList: Kit["IndustryList"] = ({ items }) => (
  <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((ind, i) => (
      <li key={ind.slug}>
        <Link href={`/industries/${ind.slug}`} className={`${card} group flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1`}>
          <CardTop icon={ind.icon} index={i} />
          <span className="mt-6 font-display text-lg font-bold text-navy">{ind.title}</span>
          <span className="mt-2 text-[0.95rem] leading-relaxed">{ind.summary}</span>
        </Link>
      </li>
    ))}
  </ul>
);

const Process: Kit["Process"] = ({ dark }) => (
  <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
    <span aria-hidden="true" className={`absolute inset-x-4 top-0 hidden border-t border-dashed lg:block ${dark ? "border-cyan/40" : "border-blue/40"}`} />
    {site.process.map((p, i) => (
      <li key={p.step} className="relative lg:pt-7">
        <span aria-hidden="true" className={`absolute left-6 top-0 hidden h-2.5 w-2.5 -translate-y-1/2 rounded-full lg:block ${dark ? "bg-cyan" : "bg-blue"}`} />
        <div className={`${dark ? darkCard : card} h-full p-5`}>
          <span className={`${mono} ${dark ? "text-cyan" : "text-blue"}`}>{num(i)}</span>
          <h3 className={`mt-3 text-lg font-bold ${dark ? "!text-white" : ""}`}>{p.step}</h3>
          <p className={`mt-1.5 text-[0.9rem] leading-relaxed ${dark ? "text-white/65" : ""}`}>{p.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

const FeatureGrid: Kit["FeatureGrid"] = ({ items, dark }) => (
  <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((f, i) => (
      <li key={f.title} className={`${dark ? darkCard : card} p-6`}>
        <CardTop icon={f.icon} index={i} dark={dark} />
        <h3 className={`mt-6 text-xl font-bold ${dark ? "!text-white" : ""}`}>{f.title}</h3>
        <p className={`mt-2 leading-relaxed ${dark ? "text-white/65" : ""}`}>{f.text}</p>
      </li>
    ))}
  </ul>
);

const Panels: Kit["Panels"] = ({ items }) => (
  <div className="grid gap-6 md:grid-cols-2">
    {items.map((p) => (
      <div key={p.label} className={`${card} p-7 sm:p-9`}>
        <Tag>{p.label.toLowerCase()}</Tag>
        <h3 className={`mt-5 font-extrabold ${p.points.length ? "text-2xl" : "text-xl leading-snug sm:text-2xl"}`}>{p.title}</h3>
        {p.points.length > 0 && (
          <ul className="mt-5 space-y-3 leading-relaxed">
            {p.points.map((pt) => (
              <Ticked key={pt}>{pt}</Ticked>
            ))}
          </ul>
        )}
      </div>
    ))}
  </div>
);

const NumberedGrid: Kit["NumberedGrid"] = ({ items, accent }) => (
  <ul className={`${card} mt-12 grid gap-x-10 px-7 py-3 sm:grid-cols-2`}>
    {items.map((t, i) => (
      <li key={t} className="flex items-baseline gap-3 border-b border-dashed border-line py-3.5 last:border-b-0">
        <span className={`${mono} text-blue`} style={accent ? { color: accent } : undefined}>
          {num(i)}
        </span>
        <span className="font-semibold text-navy">{plain(t)}</span>
      </li>
    ))}
  </ul>
);

const ArticleList: Kit["ArticleList"] = ({ articles }) => (
  <ul className="mt-12 grid gap-5 md:grid-cols-3">
    {articles.map((a) => (
      <li key={a.slug}>
        <article className={`${card} group relative flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1`}>
          <p className={`${mono} flex items-center justify-between gap-3 text-navy/50`}>
            <span className="rounded-md border border-cyan/40 bg-cyan/10 px-2 py-0.5 text-navy">{a.category.toLowerCase()}</span>
            {a.readingMinutes} min
          </p>
          <h3 className="mt-6 text-xl font-bold leading-snug">
            <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0">
              {a.title}
            </Link>
          </h3>
          <p className="mt-3 leading-relaxed">{a.excerpt}</p>
          <p className={`${mono} mt-auto pt-6 text-navy/50`}>
            <time dateTime={a.date}>{formatDate(a.date)}</time>
          </p>
        </article>
      </li>
    ))}
  </ul>
);

const CTA: Kit["CTA"] = ({ title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <section className="wash">
    <div className="container-x py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-deep px-6 py-16 sm:px-14 sm:py-20">
        <div aria-hidden="true" className="absolute inset-0 grid-lines" />
        <div className="relative max-w-3xl">
          <Tag dark>start a conversation</Tag>
          <h2 className="mt-6 text-[2.2rem] font-extrabold leading-[1.05] !text-white sm:text-[3.5rem]">{twoTone(title, "text-cyan")}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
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

/** Hero diagram: Lotus at the top, its four capability areas beneath, joined by dashed lines. */
function SystemDiagram() {
  const caps = site.capabilities;
  const colors = ["var(--color-blue)", "var(--color-cyan)", "var(--color-purple)", "var(--color-blue)"];
  const mark = brandAsset("logo-mark");
  return (
    <div className="relative rounded-3xl border border-cyan/30 bg-white/70 p-5 shadow-[0_0_0_6px_rgba(255,255,255,0.5),0_40px_80px_-40px_rgba(16,26,58,0.45)] backdrop-blur sm:p-7">
      <div className="flex flex-col items-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-deep shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-cyan)_35%,transparent)]">
          {mark ? <img src={mark} alt="" className="h-9 w-auto" /> : <span aria-hidden="true" className="h-7 w-7 rounded-md bg-brand-gradient" />}
        </span>
        <span className={`${mono} mt-3 rounded-md border border-cyan/40 bg-cyan/10 px-2.5 py-1 uppercase tracking-[0.12em] text-navy`}>Lotus Digital Technology</span>
      </div>
      <svg viewBox="0 0 400 70" className="mx-auto hidden h-16 w-full sm:block" preserveAspectRatio="none" aria-hidden="true">
        {caps.map((c, i) => {
          const x = 50 + i * 100;
          return (
            <g key={c.title}>
              <path d={`M200 0 C 200 40, ${x} 30, ${x} 70`} fill="none" stroke={colors[i % 4]} strokeWidth="1.5" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
              <circle cx={x} cy="66" r="3" fill={colors[i % 4]} />
            </g>
          );
        })}
      </svg>
      <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-0 sm:grid-cols-4">
        {caps.map((c, i) => (
          <li key={c.title} className="rounded-xl border bg-white p-3" style={{ borderColor: `color-mix(in srgb, ${colors[i % 4]} 45%, transparent)` }}>
            <span className="flex items-center justify-between">
              <Icon name={c.icon} className="h-5 w-5 text-navy" />
              <span className={`${mono} text-navy/40`}>{num(i)}</span>
            </span>
            <span className="mt-3 block text-[0.78rem] font-bold leading-tight text-navy">{c.title}</span>
            <span className="mt-2.5 flex gap-1">
              {c.points.map((pt) => (
                <span key={pt} className="h-1.5 w-1.5 rounded-full" style={{ background: colors[i % 4] }} />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <p className={`${mono} mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-navy/55`}>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan" />
          {caps.length} capabilities · {services.length} services · {products.length} products
        </span>
        <span className="uppercase tracking-[0.12em]">overview</span>
      </p>
    </div>
  );
}

function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      <section className="wash border-b border-line">
        <div className="container-x grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Tag>{copy.eyebrow}</Tag>
            <h1 className="mt-6 text-[2.75rem] font-extrabold leading-[1.02] sm:text-[4rem] lg:text-[4.5rem]">
              {copy.headline} <span className="text-gradient">{copy.headlineEnd}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">{copy.lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">{copy.primary}</ButtonLink>
              <ButtonLink href="#capabilities" variant="outline" arrow={false}>
                {copy.secondary}
              </ButtonLink>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-2 text-sm font-medium text-navy/75">
              {site.pillars.map((p) => (
                <li key={p.title} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan" aria-hidden="true" />
                  {p.title}
                </li>
              ))}
            </ul>
          </div>
          <SystemDiagram />
        </div>
      </section>

      <Section>
        <Intro {...copy.intro} />
      </Section>

      <Section tone="soft" id="capabilities">
        <Heading {...copy.capabilities} />
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {site.capabilities.map((c, i) => (
            <li key={c.title} className={`${card} p-7`}>
              <CardTop icon={c.icon} index={i} />
              <h3 className="mt-6 text-2xl font-extrabold">{c.title}</h3>
              <p className="mt-3 leading-relaxed">{c.text}</p>
              <ul className={`${mono} mt-5 space-y-2 border-t border-dashed border-line pt-5 text-navy/75`}>
                {c.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="text-blue">→</span>
                    {pt.toLowerCase()}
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

      <Section tone="soft">
        <Heading {...copy.approach} />
        <Process />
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
        <Heading {...copy.work} />
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {products.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className={`${card} group flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1`}>
                <span className="flex items-center justify-between">
                  <Endorsement />
                  <span className={`${mono} text-navy/40`}>{num(i)}</span>
                </span>
                <span className="mt-6 font-display text-3xl font-extrabold" style={{ color: p.accent }}>
                  {p.name}
                </span>
                <span className="mt-2 leading-relaxed">{p.summary}</span>
                <span className={`${mono} mt-auto pt-6 text-navy/60`}>role → {copy.work.role}</span>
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

export const system: Kit = {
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
  card,
  chip: "rounded-md border border-cyan/40 bg-cyan/10 px-2.5 py-1 font-mono text-[0.78rem] text-navy",
  articleLayout: "sidebar",
  insightsStyle: "cards",
};
