/**
 * Concept 7: Partner. Warm and confident, drawn from EB Pearls: a centred hero
 * on cream, dark pill buttons, a row of capabilities under the hero and
 * numbered service cards that each end in their own button.
 */
import { ArrowRight } from "lucide-react";
import { Endorsement, ProductMark, ProductVisual } from "@/components/product";
import Link from "@/components/site-link";
import { Bullet, ButtonLink, Icon } from "@/components/ui";
import { formatDate, getArticles, industries, products, services, site } from "@/lib/content";
import { ctaDefaults, type Kit } from "../kit";
import { Crumbs, copy, isLong, num, plain } from "./shared";

const kicker = (dark = false) => `text-[0.78rem] font-bold uppercase tracking-[0.14em] ${dark ? "text-cyan" : "text-navy"}`;
const tag = "text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-purple";
const card = "rounded-2xl border border-navy/15 bg-white";

/** Full-width dark pill used at the foot of a card. */
const CardButton = ({ children, color }: { children: React.ReactNode; color?: string }) => (
  <span
    className="mt-6 flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-[0.92rem] font-semibold text-white transition-colors group-hover:bg-blue"
    style={color ? { background: color } : undefined}
  >
    {children}
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
  </span>
);

const PageHero: Kit["PageHero"] = ({ eyebrow, title, lead, crumbs, children }) => (
  <section className="cream">
    <div className="container-x pb-16 pt-8 text-center sm:pb-24">
      {crumbs && <Crumbs items={crumbs} center />}
      <p className={`${kicker()} mt-12`}>{eyebrow}</p>
      <h1
        className={`mx-auto mt-5 max-w-4xl font-bold leading-[1.08] ${
          isLong(title) ? "text-[2.1rem] sm:text-[2.9rem]" : "text-[2.5rem] sm:text-[3.75rem] lg:text-[4.25rem]"
        }`}
      >
        {title}
      </h1>
      {lead && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">{lead}</p>}
      {children && <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  </section>
);

const Section: Kit["Section"] = ({ tone = "plain", id, children }) => (
  <section id={id} className={tone === "dark" ? "bg-navy text-white/70" : tone === "soft" ? "cream" : "bg-white"}>
    <div className="container-x py-20 sm:py-24">{children}</div>
  </section>
);

const Heading: Kit["Heading"] = ({ eyebrow, title, lead, dark, action }) => (
  <div className="mx-auto max-w-3xl text-center">
    {eyebrow && <p className={kicker(dark)}>{eyebrow}</p>}
    <h2 className={`mt-4 text-[2rem] font-bold leading-[1.12] sm:text-[2.75rem] ${dark ? "!text-white" : ""}`}>{title}</h2>
    {lead && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : ""}`}>{lead}</p>}
    {action && (
      <div className="mt-7 flex justify-center">
        <ButtonLink href={action.href} variant={dark ? "light" : "primary"}>
          {action.label}
        </ButtonLink>
      </div>
    )}
  </div>
);

const Intro: Kit["Intro"] = ({ eyebrow, title, paragraphs, link }) => (
  <div className="mx-auto max-w-3xl text-center">
    <p className={kicker()}>{eyebrow}</p>
    <h2 className="mt-4 text-[2rem] font-bold leading-[1.12] sm:text-[2.75rem]">{title}</h2>
    <div className="mt-8 space-y-5 text-lg leading-relaxed">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
    {link && (
      <div className="mt-9 flex justify-center">
        <ButtonLink href={link.href} variant="outline">
          {link.label}
        </ButtonLink>
      </div>
    )}
  </div>
);

const ServiceList: Kit["ServiceList"] = ({ items }) => (
  <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {items.map((s, i) => (
      <li key={s.slug}>
        <Link href={`/services/${s.slug}`} className={`${card} group flex h-full flex-col p-7 transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(16,26,58,0.4)]`}>
          <Icon name={s.icon} className="h-9 w-9 text-navy" />
          <span className={`${tag} mt-6`}>
            {num(i)} — {s.title}
          </span>
          <span className="mt-3 font-display text-xl font-bold leading-snug text-navy">{s.benefit}</span>
          <span className="mt-3 leading-relaxed">{s.summary}</span>
          <span className="mt-auto block border-t border-navy/10 pt-5">
            <span className="mt-5 block text-[0.78rem] text-body/80">Includes</span>
            <span className="mt-1 block text-[0.95rem] font-semibold leading-snug text-navy">{s.items.slice(0, 2).map(plain).join(", ")}</span>
          </span>
          <CardButton>Explore {s.footerLabel}</CardButton>
        </Link>
      </li>
    ))}
  </ul>
);

const ProductShowcase: Kit["ProductShowcase"] = ({ items }) => (
  <div className="mt-14 grid gap-6 lg:grid-cols-2">
    {items.map((p) => (
      <Link key={p.slug} href={`/products/${p.slug}`} className={`${card} group flex flex-col overflow-hidden transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(16,26,58,0.4)]`}>
        <div className="flex justify-center p-8" style={{ background: p.accentSoft }}>
          <ProductVisual product={p} />
        </div>
        <div className="flex flex-1 flex-col p-7 sm:p-9">
          <Endorsement />
          <span className="mt-5 block">
            <ProductMark product={p} />
          </span>
          <span className="mt-2 text-[0.78rem] font-semibold uppercase tracking-[0.1em]" style={{ color: p.accent }}>
            {p.category}
          </span>
          <span className="mt-4 leading-relaxed">{p.description}</span>
          <span className="mt-auto block border-t border-navy/10 pt-5">
            <span className="mt-5 block text-[0.78rem] text-body/80">Capabilities in scope</span>
            <span className="mt-1 block font-display text-3xl font-bold text-navy">{p.capabilities.length}</span>
          </span>
          <CardButton color={p.accent}>Explore {p.name}</CardButton>
        </div>
      </Link>
    ))}
  </div>
);

const IndustryList: Kit["IndustryList"] = ({ items }) => (
  <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {items.map((ind) => (
      <li key={ind.slug}>
        <Link href={`/industries/${ind.slug}`} className={`${card} group flex h-full flex-col p-6 transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(16,26,58,0.4)]`}>
          <Icon name={ind.icon} className="h-8 w-8 text-navy" />
          <span className="mt-5 font-display text-lg font-bold text-navy">{ind.title}</span>
          <span className="mt-2 text-[0.92rem] leading-relaxed">{ind.summary}</span>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-purple">
            View solutions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

const Process: Kit["Process"] = ({ dark }) => (
  <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {site.process.map((p, i) => (
      <li key={p.step} className={`rounded-2xl p-7 ${dark ? "border border-white/10 bg-white/5" : card}`}>
        <span className={`font-display text-4xl font-bold ${dark ? "text-cyan" : "text-purple"}`}>{num(i)}</span>
        <h3 className={`mt-4 text-xl font-bold ${dark ? "!text-white" : ""}`}>{p.step}</h3>
        <p className={`mt-2 leading-relaxed ${dark ? "text-white/65" : ""}`}>{p.text}</p>
      </li>
    ))}
  </ol>
);

const FeatureGrid: Kit["FeatureGrid"] = ({ items, dark }) => (
  <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((f, i) => (
      <li key={f.title} className={`rounded-2xl p-7 ${dark ? "border border-white/10 bg-white/5" : card}`}>
        {f.icon ? (
          <Icon name={f.icon} className={`h-8 w-8 ${dark ? "text-cyan" : "text-navy"}`} />
        ) : (
          <span className={`font-display text-2xl font-bold ${dark ? "text-cyan" : "text-purple"}`}>{num(i)}</span>
        )}
        <h3 className={`mt-5 text-xl font-bold ${dark ? "!text-white" : ""}`}>{f.title}</h3>
        <p className={`mt-2 leading-relaxed ${dark ? "text-white/65" : ""}`}>{f.text}</p>
      </li>
    ))}
  </ul>
);

const Panels: Kit["Panels"] = ({ items }) => (
  <div className="grid gap-6 md:grid-cols-2">
    {items.map((p) => (
      <div key={p.label} className={`${card} p-8 sm:p-10`}>
        <p className={tag}>{p.label}</p>
        <h3 className={`mt-4 font-bold ${p.points.length ? "text-2xl sm:text-[1.75rem]" : "text-xl leading-snug sm:text-2xl"}`}>{p.title}</h3>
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
  <ul className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3">
    {items.map((t, i) => (
      <li key={t} className="inline-flex items-center gap-3 rounded-full border border-navy/15 bg-white py-2 pl-2 pr-5 font-semibold text-navy">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-xs font-bold tabular-nums text-white" style={accent ? { background: accent } : undefined}>
          {num(i)}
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
        <Link href={`/insights/${a.slug}`} className={`${card} group flex h-full flex-col p-7 transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(16,26,58,0.4)]`}>
          <span className={tag}>{a.category}</span>
          <h3 className="mt-4 text-xl font-bold leading-snug">{a.title}</h3>
          <span className="mt-3 leading-relaxed">{a.excerpt}</span>
          <span className="mt-auto block border-t border-navy/10 pt-5 text-[0.85rem] text-body/80">
            <time dateTime={a.date} className="mt-5 block">
              {formatDate(a.date)} · {a.readingMinutes} min read
            </time>
          </span>
          <CardButton>Read article</CardButton>
        </Link>
      </li>
    ))}
  </ul>
);

const CTA: Kit["CTA"] = ({ title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <section className="bg-white">
    <div className="container-x py-16 sm:py-24">
      <div className="rounded-3xl bg-navy px-6 py-16 text-center sm:px-12 sm:py-20">
        <p className={kicker(true)}>Start a conversation</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-[2.1rem] font-bold leading-[1.1] !text-white sm:text-[3.25rem]">{title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p>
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
  </section>
);

function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      <section className="cream">
        <div className="container-x pb-14 pt-16 text-center sm:pt-24">
          <p className={kicker()}>{site.tagline}</p>
          <h1 className="mx-auto mt-6 max-w-5xl text-[2.6rem] font-bold leading-[1.08] sm:text-[4rem] lg:text-[4.75rem]">
            {copy.headline} <span className="rounded-2xl bg-purple/10 px-3 text-purple">{copy.headlineEnd}</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl">{copy.lead}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact">{copy.primary}</ButtonLink>
            <ButtonLink href="#capabilities" variant="outline" arrow={false}>
              {copy.secondary}
            </ButtonLink>
          </div>
          <ul className="mx-auto mt-14 grid max-w-5xl gap-y-6 text-left sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-navy/15">
            {site.capabilities.map((c) => (
              <li key={c.title} className="flex items-start gap-3 lg:px-6 lg:first:pl-0">
                <Icon name={c.icon} className="mt-0.5 h-7 w-7 shrink-0 text-navy" />
                <span className="font-display text-[0.98rem] font-bold leading-snug text-navy">{c.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section>
        <Heading eyebrow={copy.services.eyebrow} title="Six Service Lines. One Integrated Partner." lead={copy.services.lead} />
        <ServiceList items={services} />
      </Section>

      <Section tone="soft">
        <Heading {...copy.approach} />
        <Process />
      </Section>

      <Section>
        <Intro {...copy.intro} />
      </Section>

      <Section tone="soft" id="capabilities">
        <Heading {...copy.capabilities} />
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {site.capabilities.map((c, i) => (
            <li key={c.title} className={`${card} p-8`}>
              <Icon name={c.icon} className="h-9 w-9 text-navy" />
              <p className={`${tag} mt-6`}>
                {num(i)} — Capability
              </p>
              <h3 className="mt-3 text-2xl font-bold">{c.title}</h3>
              <p className="mt-3 leading-relaxed">{c.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2 border-t border-navy/10 pt-5">
                {c.points.map((pt) => (
                  <li key={pt} className="rounded-full bg-purple/10 px-3 py-1 text-[0.82rem] font-medium text-navy">
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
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
        <ul className="mx-auto mt-14 grid max-w-4xl gap-5">
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className={`${card} group flex flex-col gap-4 p-7 transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(16,26,58,0.4)] sm:flex-row sm:items-center sm:justify-between`}>
                <span>
                  <span className="font-display text-3xl font-extrabold" style={{ color: p.accent }}>
                    {p.name}
                  </span>
                  <span className="mt-1 block text-sm">
                    <span className="font-semibold text-navy">Lotus-owned product.</span> Role: {copy.work.role}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white group-hover:bg-blue sm:self-auto">
                  View product <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

export const partner: Kit = {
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
  chip: "rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-medium text-navy",
  articleLayout: "centered",
  insightsStyle: "cards",
};
