/**
 * Concept 10: Bold. Thick outlines, hard offset shadows, flat colour blocks
 * and uppercase headlines. Graphic and a little playful.
 */
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Endorsement, ProductMark, ProductVisual } from "@/components/product";
import Link from "@/components/site-link";
import { Icon } from "@/components/ui";
import { formatDate, getArticles, industries, products, services, site } from "@/lib/content";
import { ctaDefaults, type Kit } from "../kit";
import { Crumbs, copy, isLong, num, plain } from "./shared";

const box = "border-2 border-navy bg-white shadow-[5px_5px_0_var(--color-navy)]";
const lift = "transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5";
// Flat tints taken from the logo colours.
const tints = [
  "color-mix(in srgb, var(--color-cyan) 28%, white)",
  "color-mix(in srgb, var(--color-purple) 20%, white)",
  "color-mix(in srgb, var(--color-blue) 18%, white)",
];
const tint = (i: number) => ({ background: tints[i % tints.length] });
const head = "font-extrabold uppercase leading-[0.98] tracking-tight";

const Tag = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <p className={`inline-block px-2.5 py-1 text-[0.72rem] font-bold uppercase tracking-[0.12em] ${dark ? "bg-cyan text-navy" : "bg-navy text-white"}`}>{children}</p>
);

const BoxLink = ({ href, children, fill = "white" }: { href: string; children: React.ReactNode; fill?: "white" | "cyan" }) => (
  <Link
    href={href}
    className={`group inline-flex items-center gap-2 border-2 border-navy px-5 py-3 text-[0.92rem] font-bold uppercase tracking-[0.04em] text-navy shadow-[4px_4px_0_var(--color-navy)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_var(--color-navy)] ${
      fill === "cyan" ? "bg-cyan" : "bg-white"
    }`}
  >
    {children}
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
  </Link>
);

const PageHero: Kit["PageHero"] = ({ eyebrow, title, lead, crumbs, children }) => (
  <section className="border-b-2 border-navy" style={tint(0)}>
    <div className="container-x pb-14 pt-8 sm:pb-20">
      {crumbs && <Crumbs items={crumbs} />}
      <div className="mt-10">
        <Tag>{eyebrow}</Tag>
      </div>
      <h1 className={`${head} mt-5 max-w-5xl ${isLong(title) ? "text-[2rem] sm:text-[2.9rem]" : "text-[2.7rem] sm:text-[4.25rem] lg:text-[5.25rem]"}`}>{title}</h1>
      {(lead || children) && (
        <div className={`${box} mt-9 max-w-2xl p-6 sm:p-7`}>
          {lead && <p className="text-lg leading-relaxed text-navy">{lead}</p>}
          {children && <div className={`flex flex-wrap gap-4 ${lead ? "mt-6" : ""}`}>{children}</div>}
        </div>
      )}
    </div>
  </section>
);

const Section: Kit["Section"] = ({ tone = "plain", id, children }) => (
  <section
    id={id}
    className={`border-b-2 border-navy ${tone === "dark" ? "bg-navy text-white/75" : tone === "plain" ? "bg-white" : ""}`}
    style={tone === "soft" ? { background: "color-mix(in srgb, var(--color-purple) 7%, white)" } : undefined}
  >
    <div className="container-x py-16 sm:py-24">{children}</div>
  </section>
);

const Heading: Kit["Heading"] = ({ eyebrow, title, lead, dark, action }) => (
  <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
    <div className="max-w-3xl">
      {eyebrow && <Tag dark={dark}>{eyebrow}</Tag>}
      <h2 className={`${head} mt-5 text-[2.1rem] sm:text-[3.25rem] ${dark ? "!text-white" : ""}`}>{title}</h2>
      {lead && <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/75" : ""}`}>{lead}</p>}
    </div>
    {action && (
      <div className="shrink-0">
        <BoxLink href={action.href} fill="cyan">
          {action.label}
        </BoxLink>
      </div>
    )}
  </div>
);

const Intro: Kit["Intro"] = ({ eyebrow, title, paragraphs, link }) => (
  <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
    <div>
      <Tag>{eyebrow}</Tag>
      <h2 className={`${head} mt-5 text-[2.1rem] sm:text-[3.25rem]`}>{title}</h2>
      {link && (
        <div className="mt-8">
          <BoxLink href={link.href} fill="cyan">
            {link.label}
          </BoxLink>
        </div>
      )}
    </div>
    <div className={`${box} space-y-5 p-7 text-lg leading-relaxed sm:p-9`}>
      {paragraphs.map((p, i) => (
        <p key={i} className={i === 0 ? "font-semibold text-navy" : ""}>
          {p}
        </p>
      ))}
    </div>
  </div>
);

const ServiceList: Kit["ServiceList"] = ({ items }) => (
  <ul className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
    {items.map((s, i) => (
      <li key={s.slug}>
        <Link href={`/services/${s.slug}`} className={`${box} ${lift} group flex h-full flex-col`}>
          <span className="flex items-center justify-between border-b-2 border-navy px-6 py-4" style={tint(i)}>
            <span className="font-display text-4xl font-extrabold text-navy">{num(i)}</span>
            <Icon name={s.icon} className="h-8 w-8 text-navy" />
          </span>
          <span className="flex flex-1 flex-col p-6">
            <span className="font-display text-xl font-extrabold uppercase leading-tight text-navy">{s.title}</span>
            <span className="mt-3 leading-relaxed">{s.summary}</span>
            <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold uppercase tracking-[0.06em] text-navy">
              Explore Service
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

const ProductShowcase: Kit["ProductShowcase"] = ({ items }) => (
  <div className="mt-14 grid gap-8 lg:grid-cols-2">
    {items.map((p) => (
      <article key={p.slug} className={`${box} flex flex-col`}>
        <div className="flex justify-center border-b-2 border-navy p-8" style={{ background: p.accentSoft }}>
          <ProductVisual product={p} />
        </div>
        <div className="flex flex-1 flex-col p-7 sm:p-9">
          <Endorsement />
          <h3 className="mt-5">
            <ProductMark product={p} />
          </h3>
          <p className="mt-2 text-sm font-bold uppercase tracking-[0.1em]" style={{ color: p.accent }}>
            {p.category}
          </p>
          <p className="mt-5 leading-relaxed">{p.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.capabilities.map((c) => (
              <li key={c} className="border-2 border-navy px-2.5 py-1 text-[0.8rem] font-semibold text-navy">
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <BoxLink href={`/products/${p.slug}`}>Explore {p.name}</BoxLink>
          </div>
        </div>
      </article>
    ))}
  </div>
);

const IndustryList: Kit["IndustryList"] = ({ items }) => (
  <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
    {items.map((ind, i) => (
      <li key={ind.slug}>
        <Link href={`/industries/${ind.slug}`} className={`${box} ${lift} flex h-full flex-col p-6`}>
          <span className="flex h-12 w-12 items-center justify-center border-2 border-navy text-navy" style={tint(i)}>
            <Icon name={ind.icon} className="h-6 w-6" />
          </span>
          <span className="mt-5 font-display text-lg font-extrabold uppercase leading-tight text-navy">{ind.title}</span>
          <span className="mt-2 text-[0.92rem] leading-relaxed">{ind.summary}</span>
        </Link>
      </li>
    ))}
  </ul>
);

const Process: Kit["Process"] = ({ dark }) => (
  <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
    {site.process.map((p, i) => (
      <li
        key={p.step}
        className={`border-2 p-5 ${i % 2 ? "lg:translate-y-6" : ""} ${
          dark ? "border-white bg-navy shadow-[5px_5px_0_var(--color-cyan)]" : "border-navy bg-white shadow-[5px_5px_0_var(--color-navy)]"
        }`}
      >
        <span className={`font-display text-5xl font-extrabold ${dark ? "text-cyan" : "text-navy"}`}>{i + 1}</span>
        <h3 className={`mt-3 text-lg font-extrabold uppercase ${dark ? "!text-white" : ""}`}>{p.step}</h3>
        <p className={`mt-2 text-[0.9rem] leading-relaxed ${dark ? "text-white/70" : ""}`}>{p.text}</p>
      </li>
    ))}
  </ol>
);

const FeatureGrid: Kit["FeatureGrid"] = ({ items, dark }) => (
  <ul className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((f, i) => (
      <li key={f.title} className={`border-2 bg-white p-6 ${dark ? "border-white shadow-[5px_5px_0_var(--color-cyan)]" : "border-navy shadow-[5px_5px_0_var(--color-navy)]"}`}>
        <span className="flex h-12 w-12 items-center justify-center border-2 border-navy font-display text-lg font-extrabold text-navy" style={tint(i)}>
          {f.icon ? <Icon name={f.icon} className="h-6 w-6" /> : i + 1}
        </span>
        <h3 className="mt-5 text-xl font-extrabold uppercase leading-tight">{f.title}</h3>
        <p className="mt-2 leading-relaxed text-body">{f.text}</p>
      </li>
    ))}
  </ul>
);

const Panels: Kit["Panels"] = ({ items }) => (
  <div className="grid gap-8 md:grid-cols-2">
    {items.map((p, i) => (
      <div key={p.label} className={`${box} flex flex-col`}>
        <p className="border-b-2 border-navy px-6 py-3 text-[0.78rem] font-bold uppercase tracking-[0.12em] text-navy" style={tint(i)}>
          {p.label}
        </p>
        <div className="p-6 sm:p-8">
          <h3 className={`font-extrabold ${p.points.length ? "text-2xl uppercase leading-tight" : "text-xl leading-snug sm:text-2xl"}`}>{p.title}</h3>
          {p.points.length > 0 && (
            <ul className="mt-6 space-y-3 text-lg leading-relaxed">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.55em] h-2.5 w-2.5 shrink-0 border-2 border-navy bg-cyan" />
                  {pt}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    ))}
  </div>
);

const NumberedGrid: Kit["NumberedGrid"] = ({ items, accent }) => (
  <ul className="mt-12 flex flex-wrap gap-4">
    {items.map((t, i) => (
      <li key={t} className="flex items-center border-2 border-navy bg-white font-bold text-navy shadow-[3px_3px_0_var(--color-navy)]">
        <span className="border-r-2 border-navy px-3 py-2.5 font-display text-white" style={{ background: accent ?? "var(--color-navy)" }}>
          {num(i)}
        </span>
        <span className="px-4 py-2.5">{plain(t)}</span>
      </li>
    ))}
  </ul>
);

const ArticleList: Kit["ArticleList"] = ({ articles }) => (
  <ul className="mt-14 grid gap-7 md:grid-cols-3">
    {articles.map((a, i) => (
      <li key={a.slug}>
        <article className={`${box} ${lift} group relative flex h-full flex-col`}>
          <p className="border-b-2 border-navy px-6 py-3 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-navy" style={tint(i)}>
            {a.category}
          </p>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-xl font-extrabold leading-snug">
              <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0">
                {a.title}
              </Link>
            </h3>
            <p className="mt-3 leading-relaxed">{a.excerpt}</p>
            <p className="mt-auto pt-6 text-sm font-semibold text-navy">
              <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingMinutes} min
            </p>
          </div>
        </article>
      </li>
    ))}
  </ul>
);

const CTA: Kit["CTA"] = ({ title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <section className="border-b-2 border-navy" style={tint(0)}>
    <div className="container-x py-20 sm:py-28">
      <h2 className={`${head} max-w-5xl text-[2.5rem] sm:text-[4.25rem]`}>{title}</h2>
      <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-navy">{text}</p>
      <div className="mt-10 flex flex-wrap gap-5">
        <BoxLink href="/contact">Start a Conversation</BoxLink>
        <BoxLink href="/contact?intent=consultation" fill="cyan">
          Schedule a Consultation
        </BoxLink>
      </div>
    </div>
  </section>
);

function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      <section className="border-b-2 border-navy" style={tint(0)}>
        <div className="container-x grid gap-14 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <Tag>{copy.eyebrow}</Tag>
            <h1 className={`${head} mt-6 text-[2.9rem] sm:text-[4.5rem] lg:text-[5.5rem]`}>
              {copy.headline}{" "}
              <span className="inline-block -rotate-2 border-2 border-navy bg-navy px-3 text-white shadow-[5px_5px_0_var(--color-purple)]">{copy.headlineEnd}</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg font-medium leading-relaxed text-navy sm:text-xl">{copy.lead}</p>
            <div className="mt-10 flex flex-wrap gap-5">
              <BoxLink href="/contact">{copy.primary}</BoxLink>
              <BoxLink href="#capabilities" fill="cyan">
                {copy.secondary}
              </BoxLink>
            </div>
          </div>
          <ul className="space-y-5">
            {site.pillars.map((p, i) => (
              <li key={p.title} className={`border-2 border-navy p-5 shadow-[5px_5px_0_var(--color-navy)] ${["-rotate-1", "rotate-1 lg:ml-8", "-rotate-1"][i % 3]}`} style={{ background: i === 1 ? "#fff" : tints[(i + 1) % 3] }}>
                <p className="font-display text-sm font-extrabold text-navy">{num(i)}</p>
                <h2 className="mt-1 text-xl font-extrabold uppercase">{p.title}</h2>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-navy/80">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Capability strip */}
      <section className="border-b-2 border-navy bg-navy">
        <ul className="container-x flex flex-wrap items-center gap-x-8 gap-y-2 py-4 text-sm font-bold uppercase tracking-[0.08em] text-white">
          {site.capabilities.map((c) => (
            <li key={c.title} className="flex items-center gap-3">
              <span aria-hidden="true" className="h-2.5 w-2.5 bg-cyan" />
              {c.title}
            </li>
          ))}
        </ul>
      </section>

      <Section>
        <Intro {...copy.intro} />
      </Section>

      <Section tone="soft" id="capabilities">
        <Heading {...copy.capabilities} />
        <ul className="mt-14 grid gap-7 md:grid-cols-2">
          {site.capabilities.map((c, i) => (
            <li key={c.title} className={`${box} p-7`}>
              <span className="flex h-14 w-14 items-center justify-center border-2 border-navy text-navy" style={tint(i)}>
                <Icon name={c.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-2xl font-extrabold uppercase leading-tight">{c.title}</h3>
              <p className="mt-3 leading-relaxed">{c.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {c.points.map((pt) => (
                  <li key={pt} className="border-2 border-navy px-2.5 py-1 text-[0.8rem] font-semibold text-navy">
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
        <ul className="mt-14 grid gap-8 md:grid-cols-2">
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className={`${box} ${lift} flex h-full flex-col p-7`}>
                <Endorsement />
                <span className="mt-5 font-display text-4xl font-extrabold uppercase" style={{ color: p.accent }}>
                  {p.name}
                </span>
                <span className="mt-3 leading-relaxed">{p.summary}</span>
                <span className="mt-5 border-t-2 border-navy pt-4 text-sm font-semibold text-navy">Lotus role: {copy.work.role}</span>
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

export const bold: Kit = {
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
  card: box,
  chip: "border-2 border-navy bg-white px-3 py-1.5 text-sm font-semibold text-navy",
  articleLayout: "sidebar",
  insightsStyle: "grid",
};
