/**
 * Concept 9: Atlas. The menu runs down the left side, so pages behave like an
 * application: a single left-aligned column of lists, tables and
 * window-style panels, with quiet rules between sections.
 */
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Endorsement, ProductMark, ProductVisual } from "@/components/product";
import Link from "@/components/site-link";
import { Bullet, ButtonLink, Icon, TextLink } from "@/components/ui";
import { formatDate, getArticles, industries, products, services, site } from "@/lib/content";
import { ctaDefaults, type Kit } from "../kit";
import { Crumbs, copy, isLong, plain } from "./shared";

const wrap = "w-full max-w-6xl px-5 sm:px-10 xl:px-14";
const label = (dark = false) => `text-[0.75rem] font-semibold uppercase tracking-[0.14em] ${dark ? "text-cyan" : "text-blue"}`;
const panel = "rounded-xl border border-line bg-white";
const badge = "rounded-md bg-mist px-2 py-0.5 text-[0.75rem] font-medium text-navy/75";

const PageHero: Kit["PageHero"] = ({ eyebrow, title, lead, crumbs, children }) => (
  <section className="border-b border-line bg-mist">
    <div className={`${wrap} pb-12 pt-8 sm:pb-16`}>
      {crumbs && <Crumbs items={crumbs} />}
      <p className={`${label()} mt-10`}>{eyebrow}</p>
      <h1 className={`mt-3 max-w-3xl font-bold leading-[1.08] ${isLong(title) ? "text-[2rem] sm:text-[2.6rem]" : "text-[2.4rem] sm:text-[3.25rem]"}`}>
        {title}
      </h1>
      {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed">{lead}</p>}
      {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
    </div>
  </section>
);

const Section: Kit["Section"] = ({ tone = "plain", id, children }) => (
  <section id={id} className={`border-b border-line ${tone === "dark" ? "bg-navy text-white/70" : tone === "soft" ? "bg-mist" : "bg-white"}`}>
    <div className={`${wrap} py-14 sm:py-20`}>{children}</div>
  </section>
);

const Heading: Kit["Heading"] = ({ eyebrow, title, lead, dark, action }) => (
  <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
    <div className="max-w-2xl">
      {eyebrow && <p className={label(dark)}>{eyebrow}</p>}
      <h2 className={`mt-2 text-[1.75rem] font-bold leading-[1.15] sm:text-[2.1rem] ${dark ? "!text-white" : ""}`}>{title}</h2>
      {lead && <p className={`mt-3 leading-relaxed ${dark ? "text-white/70" : ""}`}>{lead}</p>}
    </div>
    {action && (
      <TextLink href={action.href} light={dark} className="shrink-0">
        {action.label}
      </TextLink>
    )}
  </div>
);

const Intro: Kit["Intro"] = ({ eyebrow, title, paragraphs, link }) => (
  <div className="max-w-3xl">
    <p className={label()}>{eyebrow}</p>
    <h2 className="mt-2 text-[1.75rem] font-bold leading-[1.15] sm:text-[2.1rem]">{title}</h2>
    <div className="mt-6 space-y-4 leading-relaxed">
      {paragraphs.map((p, i) => (
        <p key={i} className={i === 0 ? "text-xl leading-relaxed text-navy" : ""}>
          {p}
        </p>
      ))}
    </div>
    {link && (
      <div className="mt-7">
        <TextLink href={link.href}>{link.label}</TextLink>
      </div>
    )}
  </div>
);

const ServiceList: Kit["ServiceList"] = ({ items }) => (
  <ul className={`${panel} mt-9 divide-y divide-line overflow-hidden`}>
    {items.map((s) => (
      <li key={s.slug}>
        <Link href={`/services/${s.slug}`} className="group grid gap-x-6 gap-y-3 p-5 transition-colors hover:bg-mist sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-mist text-blue transition-colors group-hover:bg-white">
            <Icon name={s.icon} className="h-5 w-5" />
          </span>
          <span>
            <span className="font-display text-lg font-bold text-navy">{s.title}</span>
            <span className="mt-1 block leading-relaxed">{s.summary}</span>
            <span className="mt-3 flex flex-wrap gap-1.5">
              {s.items.slice(0, 3).map((it) => (
                <span key={it} className={badge}>
                  {plain(it)}
                </span>
              ))}
              {s.items.length > 3 && <span className={badge}>+{s.items.length - 3}</span>}
            </span>
          </span>
          <ChevronRight className="hidden h-5 w-5 text-navy/30 transition-all group-hover:translate-x-1 group-hover:text-blue sm:block" aria-hidden="true" />
        </Link>
      </li>
    ))}
  </ul>
);

/** A panel dressed as an application window. */
const WindowBar = ({ title }: { title: string }) => (
  <div className="flex items-center gap-2 border-b border-line bg-mist px-4 py-2.5">
    <span aria-hidden="true" className="flex gap-1.5">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-2.5 w-2.5 rounded-full bg-navy/15" />
      ))}
    </span>
    <span className="ml-2 text-[0.78rem] font-medium text-navy/60">{title}</span>
  </div>
);

const ProductShowcase: Kit["ProductShowcase"] = ({ items }) => (
  <div className="mt-9 grid gap-6 lg:grid-cols-2">
    {items.map((p) => (
      <article key={p.slug} className={`${panel} flex flex-col overflow-hidden`}>
        <WindowBar title={`${p.name} · ${p.category}`} />
        <div className="flex justify-center p-7" style={{ background: p.accentSoft }}>
          <ProductVisual product={p} />
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <Endorsement />
          <h3 className="mt-4">
            <ProductMark product={p} />
          </h3>
          <p className="mt-3 leading-relaxed">{p.description}</p>
          <ul className="mt-5 grid gap-x-6 gap-y-1.5 text-[0.92rem] text-navy sm:grid-cols-2">
            {p.capabilities.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <Check className="mt-1 h-3.5 w-3.5 shrink-0" style={{ color: p.accent }} aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <TextLink href={`/products/${p.slug}`}>Explore {p.name}</TextLink>
          </div>
        </div>
      </article>
    ))}
  </div>
);

const IndustryList: Kit["IndustryList"] = ({ items }) => (
  <ul className={`${panel} mt-9 grid overflow-hidden md:grid-cols-2`}>
    {items.map((ind) => (
      <li key={ind.slug} className="border-b border-line md:odd:border-r">
        <Link href={`/industries/${ind.slug}`} className="group flex h-full items-center gap-4 p-5 transition-colors hover:bg-mist">
          <Icon name={ind.icon} className="h-6 w-6 shrink-0 text-blue" />
          <span className="flex-1">
            <span className="font-display font-bold text-navy">{ind.title}</span>
            <span className="mt-0.5 block text-[0.9rem] leading-relaxed">{ind.summary}</span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-navy/30 transition-all group-hover:translate-x-1 group-hover:text-blue" aria-hidden="true" />
        </Link>
      </li>
    ))}
  </ul>
);

const Process: Kit["Process"] = ({ dark }) => (
  <div className="mt-9">
    {/* Segmented progress track */}
    <ol aria-hidden="true" className={`hidden overflow-hidden rounded-full border lg:grid lg:grid-cols-6 ${dark ? "border-white/15" : "border-line bg-white"}`}>
      {site.process.map((p, i) => (
        <li
          key={p.step}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold ${i > 0 ? (dark ? "border-l border-white/15" : "border-l border-line") : ""} ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[0.7rem] font-bold ${dark ? "bg-cyan text-deep" : "bg-blue text-white"}`}>{i + 1}</span>
          {p.step}
        </li>
      ))}
    </ol>
    <ol className="mt-5 grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-6">
      {site.process.map((p, i) => (
        <li key={p.step} className="lg:px-4">
          <h3 className={`text-lg font-bold lg:sr-only ${dark ? "!text-white" : ""}`}>
            {i + 1}. {p.step}
          </h3>
          <p className={`mt-1 text-[0.92rem] leading-relaxed lg:mt-0 ${dark ? "text-white/65" : ""}`}>{p.text}</p>
        </li>
      ))}
    </ol>
  </div>
);

const FeatureGrid: Kit["FeatureGrid"] = ({ items, dark }) => (
  <dl className={`mt-9 border-t ${dark ? "border-white/15" : "border-line"}`}>
    {items.map((f) => (
      <div key={f.title} className={`grid gap-1 border-b py-5 sm:grid-cols-[16rem_1fr] sm:gap-8 ${dark ? "border-white/15" : "border-line"}`}>
        <dt className={`flex items-center gap-3 font-display text-lg font-bold ${dark ? "text-white" : "text-navy"}`}>
          {f.icon && <Icon name={f.icon} className={`h-5 w-5 shrink-0 ${dark ? "text-cyan" : "text-blue"}`} />}
          {f.title}
        </dt>
        <dd className={`leading-relaxed ${dark ? "text-white/65" : ""}`}>{f.text}</dd>
      </div>
    ))}
  </dl>
);

const Panels: Kit["Panels"] = ({ items }) => (
  <div className="grid gap-6 md:grid-cols-2">
    {items.map((p) => (
      <div key={p.label} className={`${panel} overflow-hidden`}>
        <WindowBar title={p.label} />
        <div className="p-6 sm:p-7">
          <h3 className={`font-bold ${p.points.length ? "text-xl" : "text-lg leading-snug sm:text-xl"}`}>{p.title}</h3>
          {p.points.length > 0 && (
            <ul className="mt-5 space-y-2.5 leading-relaxed">
              {p.points.map((pt) => (
                <Bullet key={pt}>{pt}</Bullet>
              ))}
            </ul>
          )}
        </div>
      </div>
    ))}
  </div>
);

const NumberedGrid: Kit["NumberedGrid"] = ({ items, accent }) => (
  <ul className={`${panel} mt-9 grid overflow-hidden sm:grid-cols-2`}>
    {items.map((t) => (
      <li key={t} className="flex items-center gap-3 border-b border-line px-5 py-4 sm:odd:border-r">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-blue text-white" style={accent ? { background: accent } : undefined}>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="font-semibold text-navy">{plain(t)}</span>
      </li>
    ))}
  </ul>
);

const ArticleList: Kit["ArticleList"] = ({ articles }) => (
  <ul className={`${panel} mt-9 divide-y divide-line overflow-hidden`}>
    {articles.map((a) => (
      <li key={a.slug}>
        <article className="group relative grid gap-x-6 gap-y-2 p-5 transition-colors hover:bg-mist sm:grid-cols-[8rem_1fr_auto] sm:items-baseline sm:p-6">
          <time dateTime={a.date} className="text-sm text-body/80">
            {formatDate(a.date)}
          </time>
          <div>
            <h3 className="text-lg font-bold leading-snug">
              <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0">
                {a.title}
              </Link>
            </h3>
            <p className="mt-1 leading-relaxed">{a.excerpt}</p>
          </div>
          <span className={`${badge} justify-self-start`}>{a.category}</span>
        </article>
      </li>
    ))}
  </ul>
);

const CTA: Kit["CTA"] = ({ title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <section className="bg-white">
    <div className={`${wrap} py-14 sm:py-20`}>
      <div className="flex flex-col gap-8 rounded-2xl bg-navy p-8 sm:p-11 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="text-[1.75rem] font-bold leading-[1.15] !text-white sm:text-[2.1rem]">{title}</h2>
          <p className="mt-3 leading-relaxed text-white/70">{text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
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
  const glance = [
    { label: "Services", value: services.length, href: "/services" },
    { label: "Lotus products", value: products.length, href: "/products" },
    { label: "Industries", value: industries.length, href: "/industries" },
    { label: "Articles", value: getArticles().length, href: "/insights" },
  ];
  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className={`${wrap} grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center`}>
          <div>
            <p className={label()}>{copy.eyebrow}</p>
            <h1 className="mt-4 text-[2.5rem] font-bold leading-[1.06] sm:text-[3.5rem]">
              {copy.headline} <span className="text-blue">{copy.headlineEnd}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">{copy.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" className="whitespace-nowrap">
                {copy.primary}
              </ButtonLink>
              <ButtonLink href="#capabilities" variant="outline" arrow={false} className="whitespace-nowrap">
                {copy.secondary}
              </ButtonLink>
            </div>
          </div>
          <div className={`${panel} overflow-hidden shadow-[0_24px_50px_-32px_rgba(16,26,58,0.45)]`}>
            <WindowBar title="Lotus at a glance" />
            <ul className="divide-y divide-line">
              {glance.map((g) => (
                <li key={g.label}>
                  <Link href={g.href} className="group flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-mist">
                    <span className="font-medium text-navy">{g.label}</span>
                    <span className="flex items-center gap-3">
                      <span className="font-display text-xl font-bold tabular-nums text-navy">{g.value}</span>
                      <ChevronRight className="h-4 w-4 text-navy/30 group-hover:text-blue" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
              <li className="flex items-center justify-between gap-4 px-5 py-3.5">
                <span className="font-medium text-navy">Based in</span>
                <span className="font-display text-xl font-bold text-navy">{site.country}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <ul className={`${wrap} grid md:grid-cols-3 md:divide-x md:divide-line`}>
          {site.pillars.map((p) => (
            <li key={p.title} className="border-b border-line py-6 last:border-b-0 md:border-b-0 md:px-6 md:first:pl-0">
              <h2 className="font-display text-base font-bold">{p.title}</h2>
              <p className="mt-1 text-[0.92rem] leading-relaxed">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Section>
        <Intro {...copy.intro} />
      </Section>

      <Section tone="soft" id="capabilities">
        <Heading {...copy.capabilities} />
        <ul className="mt-9 grid gap-5 md:grid-cols-2">
          {site.capabilities.map((c) => (
            <li key={c.title} className={`${panel} p-6`}>
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-mist text-blue">
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold">{c.title}</h3>
              </span>
              <p className="mt-4 leading-relaxed">{c.text}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {c.points.map((pt) => (
                  <li key={pt} className={badge}>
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
        <div className={`${panel} mt-9 overflow-x-auto`}>
          <table className="w-full min-w-[36rem] text-left">
            <thead className="bg-mist text-[0.75rem] uppercase tracking-[0.1em] text-navy/60">
              <tr>
                <th className="px-5 py-3 font-semibold">Product</th>
                <th className="px-5 py-3 font-semibold">Type</th>
                <th className="px-5 py-3 font-semibold">Lotus role</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {products.map((p) => (
                <tr key={p.slug}>
                  <td className="px-5 py-4">
                    <span className="font-display text-xl font-extrabold" style={{ color: p.accent }}>
                      {p.name}
                    </span>
                    <span className="block text-sm text-body/80">{p.category}</span>
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-navy">Lotus-owned product</td>
                  <td className="px-5 py-4 text-sm">Concept, design, engineering, operation</td>
                  <td className="px-5 py-4 text-right">
                    <Link href={`/products/${p.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:text-navy">
                      View <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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

export const atlas: Kit = {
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
  card: panel,
  chip: "rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-navy",
  articleLayout: "centered",
  insightsStyle: "rows",
};
