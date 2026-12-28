/**
 * Concept 5: Strategy. Consulting-led, drawn from Aerion: a dark hero under a
 * floating white menu, two-tone headings, pill buttons with an arrow chip,
 * split panels on cream, and the delivery process as a connected timeline.
 */
import { ArrowRight, Check } from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { Endorsement, ProductMark, ProductVisual } from "@/components/product";
import Link from "@/components/site-link";
import { Icon } from "@/components/ui";
import { formatDate, getArticles, industries, products, services, site } from "@/lib/content";
import { ctaDefaults, type Kit } from "../kit";
import { Crumbs, copy, isLong, num, plain, twoTone } from "./shared";

const label = (dark = false) => `text-[0.75rem] font-semibold uppercase tracking-[0.18em] ${dark ? "text-cyan" : "text-blue"}`;

/** Pill link with an arrow chip. */
function Chip({ href, children, tone = "dark" }: { href: string; children: React.ReactNode; tone?: "dark" | "light" | "ghost" }) {
  const styles = {
    dark: ["bg-navy text-white hover:bg-blue", "bg-white text-navy"],
    light: ["bg-white text-navy hover:bg-cyan", "bg-navy text-white"],
    ghost: ["border border-white/30 text-white hover:bg-white hover:text-navy", "bg-white/15 text-white group-hover:bg-navy"],
  }[tone];
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[0.95rem] font-semibold transition-colors ${styles[0]}`}>
      {children}
      <span className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${styles[1]}`}>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

const Tick = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <li className="flex items-start gap-3">
    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${dark ? "bg-white/15 text-cyan" : "bg-blue/10 text-blue"}`}>
      <Check className="h-3 w-3" aria-hidden="true" />
    </span>
    <span>{children}</span>
  </li>
);

const PageHero: Kit["PageHero"] = ({ eyebrow, title, lead, crumbs, children }) => (
  <section className="on-dark relative overflow-hidden bg-deep">
    <div aria-hidden="true" className="absolute -right-24 top-10 w-[34rem] opacity-25">
      <HeroVisual />
    </div>
    <div className="container-x relative pb-20 pt-32 sm:pb-24 sm:pt-40">
      {crumbs && <Crumbs items={crumbs} dark />}
      <p className={`${label(true)} mt-8`}>{eyebrow}</p>
      <h1
        className={`mt-5 max-w-3xl font-bold leading-[1.06] !text-white ${
          isLong(title) ? "text-[2.2rem] sm:text-[3rem]" : "text-[2.6rem] sm:text-[4rem]"
        }`}
      >
        {twoTone(title, "text-cyan")}
      </h1>
      {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{lead}</p>}
      {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
    </div>
  </section>
);

const Section: Kit["Section"] = ({ tone = "plain", id, children }) => (
  <section id={id} className={tone === "dark" ? "bg-deep text-white/70" : tone === "soft" ? "cream" : "bg-white"}>
    <div className="container-x py-20 sm:py-28">{children}</div>
  </section>
);

const Heading: Kit["Heading"] = ({ eyebrow, title, lead, dark, action }) => (
  <div className="mx-auto max-w-3xl text-center">
    {eyebrow && <p className={label(dark)}>{eyebrow}</p>}
    <h2 className={`mt-4 text-[2rem] font-bold leading-[1.1] sm:text-[2.9rem] ${dark ? "!text-white" : ""}`}>
      {twoTone(title, dark ? "text-cyan" : "text-blue")}
    </h2>
    {lead && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : ""}`}>{lead}</p>}
    {action && (
      <div className="mt-7 flex justify-center">
        <Chip href={action.href} tone={dark ? "light" : "dark"}>
          {action.label}
        </Chip>
      </div>
    )}
  </div>
);

const Intro: Kit["Intro"] = ({ eyebrow, title, paragraphs, link }) => (
  <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
    <div className="rounded-3xl bg-navy p-8 sm:p-11">
      <p className={label(true)}>What Lotus is</p>
      <ul className="mt-6 space-y-6">
        {site.pillars.map((p, i) => (
          <li key={p.title} className="flex gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold tabular-nums text-cyan">{num(i)}</span>
            <div>
              <p className="font-display text-lg font-bold text-white">{p.title}</p>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-white/65">{p.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
    <div>
      <p className={label()}>{eyebrow}</p>
      <h2 className="mt-4 text-[2rem] font-bold leading-[1.1] sm:text-[2.75rem]">{twoTone(title, "text-blue")}</h2>
      <div className="mt-6 space-y-5 text-lg leading-relaxed">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {link && (
        <div className="mt-8">
          <Chip href={link.href}>{link.label}</Chip>
        </div>
      )}
    </div>
  </div>
);

const ServiceList: Kit["ServiceList"] = ({ items }) => (
  <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {items.map((s) => (
      <li key={s.slug}>
        <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-8 transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(16,26,58,0.4)]">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue/10 text-blue">
            <Icon name={s.icon} className="h-6 w-6" />
          </span>
          <span className="mt-6 font-display text-xl font-bold leading-tight text-navy">{s.title}</span>
          <span className="mt-3 leading-relaxed">{s.summary}</span>
          <ul className="mt-5 space-y-2 text-[0.92rem] text-navy">
            {s.items.slice(0, 3).map((it) => (
              <Tick key={it}>{plain(it)}</Tick>
            ))}
          </ul>
          <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-blue">
            Explore Service
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

const ProductShowcase: Kit["ProductShowcase"] = ({ items }) => (
  <div className="mt-14 space-y-16">
    {items.map((p, i) => (
      <article key={p.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={`rounded-3xl p-8 sm:p-12 ${i % 2 ? "lg:order-2" : ""}`} style={{ background: p.accentSoft }}>
          <ProductVisual product={p} />
        </div>
        <div>
          <Endorsement />
          <h3 className="mt-5">
            <ProductMark product={p} />
          </h3>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em]" style={{ color: p.accent }}>
            {p.category}
          </p>
          <p className="mt-5 text-lg leading-relaxed">{p.description}</p>
          <ul className="mt-6 grid gap-x-8 gap-y-2.5 text-[0.95rem] text-navy sm:grid-cols-2">
            {p.capabilities.map((c) => (
              <Tick key={c}>{c}</Tick>
            ))}
          </ul>
          <div className="mt-8">
            <Chip href={`/products/${p.slug}`}>Explore {p.name}</Chip>
          </div>
        </div>
      </article>
    ))}
  </div>
);

const IndustryList: Kit["IndustryList"] = ({ items }) => (
  <ul className="mt-14 grid overflow-hidden rounded-3xl border border-navy/10 bg-white md:grid-cols-2">
    {items.map((ind) => (
      <li key={ind.slug} className="border-b border-navy/10 md:odd:border-r">
        <Link href={`/industries/${ind.slug}`} className="group flex h-full items-start gap-5 p-7 transition-colors hover:bg-blue/5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-blue/30 text-blue">
            <Icon name={ind.icon} className="h-6 w-6" />
          </span>
          <span className="flex-1">
            <span className="font-display text-xl font-bold text-navy">{ind.title}</span>
            <span className="mt-1.5 block leading-relaxed">{ind.summary}</span>
          </span>
          <ArrowRight className="mt-3 h-5 w-5 shrink-0 text-navy/30 transition-all group-hover:translate-x-1 group-hover:text-blue" aria-hidden="true" />
        </Link>
      </li>
    ))}
  </ul>
);

const Process: Kit["Process"] = ({ dark }) => (
  <ol className="relative mx-auto mt-14 max-w-3xl">
    <span aria-hidden="true" className={`absolute bottom-6 left-[1.4rem] top-6 w-px ${dark ? "bg-white/20" : "bg-navy/15"}`} />
    {site.process.map((p, i) => (
      <li key={p.step} className="relative pb-5 pl-16 last:pb-0">
        <span
          className={`absolute left-0 top-3 flex h-11 w-11 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
            dark ? "bg-cyan text-deep" : "bg-navy text-white"
          }`}
        >
          {num(i)}
        </span>
        <div className={`rounded-2xl border p-6 ${dark ? "border-white/10 bg-white/5" : "border-navy/10 bg-white"}`}>
          <p className={label(dark)}>
            {num(i)} · {p.step}
          </p>
          <h3 className={`mt-2 text-xl font-bold ${dark ? "!text-white" : ""}`}>{p.step}</h3>
          <p className={`mt-1.5 leading-relaxed ${dark ? "text-white/65" : ""}`}>{p.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

const FeatureGrid: Kit["FeatureGrid"] = ({ items, dark }) => (
  <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((f, i) => (
      <li key={f.title} className={`rounded-2xl border p-7 ${dark ? "border-white/10 bg-white/5" : "border-navy/10 bg-white"}`}>
        <span className={`flex h-12 w-12 items-center justify-center rounded-full border text-sm font-bold tabular-nums ${dark ? "border-cyan/40 text-cyan" : "border-blue/30 text-blue"}`}>
          {f.icon ? <Icon name={f.icon} className="h-6 w-6" /> : num(i)}
        </span>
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
        <div key={p.label} className={`rounded-3xl p-8 sm:p-11 ${dark ? "bg-deep" : "border border-navy/10 bg-white"}`}>
          <p className={label(dark)}>{p.label}</p>
          <h3 className={`mt-4 font-bold ${p.points.length ? "text-2xl sm:text-3xl" : "text-xl leading-snug sm:text-2xl"} ${dark ? "!text-white" : ""}`}>
            {twoTone(p.title, dark ? "text-cyan" : "text-blue")}
          </h3>
          {p.points.length > 0 && (
            <ul className={`mt-6 space-y-3 text-lg leading-relaxed ${dark ? "text-white/75" : ""}`}>
              {p.points.map((pt) => (
                <Tick key={pt} dark={dark}>
                  {pt}
                </Tick>
              ))}
            </ul>
          )}
        </div>
      );
    })}
  </div>
);

const NumberedGrid: Kit["NumberedGrid"] = ({ items, accent }) => (
  <ul className="mx-auto mt-12 grid max-w-5xl gap-x-10 gap-y-4 text-lg font-semibold text-navy sm:grid-cols-2 lg:grid-cols-3">
    {items.map((t) => (
      <li key={t} className="flex items-start gap-3">
        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue text-white" style={accent ? { background: accent } : undefined}>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        {plain(t)}
      </li>
    ))}
  </ul>
);

const ArticleList: Kit["ArticleList"] = ({ articles }) => (
  <ul className="mt-14 grid gap-6 md:grid-cols-3">
    {articles.map((a) => (
      <li key={a.slug}>
        <article className="group relative flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-8 transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(16,26,58,0.4)]">
          <p className={label()}>{a.category}</p>
          <h3 className="mt-4 text-xl font-bold leading-snug">
            <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0">
              {a.title}
            </Link>
          </h3>
          <p className="mt-3 leading-relaxed">{a.excerpt}</p>
          <p className="mt-auto flex items-center justify-between pt-7 text-sm text-body/75">
            <time dateTime={a.date}>{formatDate(a.date)}</time>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white transition-colors group-hover:bg-blue">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </p>
        </article>
      </li>
    ))}
  </ul>
);

const CTA: Kit["CTA"] = ({ title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <section className="cream">
    <div className="container-x py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-deep p-8 sm:p-14 lg:p-16">
        <div aria-hidden="true" className="absolute -right-20 -top-16 hidden w-[30rem] opacity-30 lg:block">
          <HeroVisual />
        </div>
        <div className="relative max-w-2xl">
          <p className={label(true)}>Start a conversation</p>
          <h2 className="mt-4 text-[2.1rem] font-bold leading-[1.08] !text-white sm:text-[3rem]">{twoTone(title, "text-cyan")}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Chip href="/contact" tone="light">
              Start a Conversation
            </Chip>
            <Chip href="/contact?intent=consultation" tone="ghost">
              Schedule a Consultation
            </Chip>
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
      <section className="relative overflow-hidden bg-deep">
        <div aria-hidden="true" className="absolute inset-0 grid-lines" />
        <div aria-hidden="true" className="absolute right-4 top-20 hidden w-[38rem] opacity-70 lg:block">
          <HeroVisual />
        </div>
        <div className="container-x relative pb-16 pt-36 sm:pt-48 lg:pb-24">
          <p className={label(true)}>{copy.eyebrow}</p>
          <h1 className="mt-5 max-w-2xl text-[2.75rem] font-bold leading-[1.04] !text-white sm:text-[4.25rem]">
            {copy.headline} <span className="text-cyan">{copy.headlineEnd}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{copy.lead}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Chip href="/contact" tone="light">
              {copy.primary}
            </Chip>
            <Chip href="#capabilities" tone="ghost">
              {copy.secondary}
            </Chip>
          </div>
        </div>
        <ul className="container-x relative grid border-t border-white/10 md:grid-cols-3">
          {site.pillars.map((p) => (
            <li key={p.title} className="flex items-start gap-4 py-7 md:pr-8">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-cyan">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-bold !text-white">{p.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Start from the challenges buyers recognise */}
      <Section tone="soft">
        <Heading eyebrow="Where growth gets stuck" title="Common Challenges. Practical Answers." lead="Most conversations with us start with one of these." />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group flex h-full items-start gap-4 rounded-2xl border border-navy/10 bg-white p-6 transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(16,26,58,0.4)]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blue/30 text-blue">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold leading-snug text-navy">{s.problem}</span>
                  <span className="mt-1.5 block text-[0.95rem] leading-relaxed">{s.benefit}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <Chip href="/contact">Start with the business problem</Chip>
        </div>
      </Section>

      <Section>
        <Intro {...copy.intro} />
      </Section>

      <Section tone="dark">
        <Heading dark {...copy.approach} />
        <Process dark />
      </Section>

      <Section tone="soft" id="capabilities">
        <Heading {...copy.capabilities} />
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {site.capabilities.map((c) => (
            <li key={c.title} className="rounded-2xl border border-navy/10 bg-white p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue/10 text-blue">
                <Icon name={c.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-2xl font-bold">{c.title}</h3>
              <p className="mt-3 leading-relaxed">{c.text}</p>
              <ul className="mt-5 space-y-2 text-[0.95rem] text-navy">
                {c.points.map((pt) => (
                  <Tick key={pt}>{pt}</Tick>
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
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="group flex h-full flex-col rounded-3xl p-8 sm:p-10" style={{ background: p.accentSoft }}>
                <Endorsement />
                <span className="mt-6 font-display text-4xl font-extrabold" style={{ color: p.accent }}>
                  {p.name}
                </span>
                <span className="mt-3 text-lg leading-relaxed text-navy/80">{p.summary}</span>
                <span className="mt-6 text-sm text-navy/75">
                  <span className="font-semibold text-navy">Lotus role:</span> {copy.work.role}
                </span>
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

export const strategy: Kit = {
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
  card: "rounded-2xl border border-navy/10 bg-white",
  chip: "rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-medium text-navy",
  articleLayout: "sidebar",
  insightsStyle: "cards",
};
