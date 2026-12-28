/**
 * Concept 6: Blueprint. Technical and exact, drawn from Devfinity: grid-paper
 * backgrounds, a framed hero, content in ruled cells with hatched fillers,
 * monospace labels, square buttons and a single accent colour.
 */
import { ArrowUpRight } from "lucide-react";
import { Endorsement, ProductMark, ProductVisual } from "@/components/product";
import Link from "@/components/site-link";
import { ButtonLink, Icon } from "@/components/ui";
import { formatDate, getArticles, industries, products, services, site } from "@/lib/content";
import { ctaDefaults, type Kit } from "../kit";
import { Crumbs, copy, isLong, num, plain, twoTone } from "./shared";

const mono = "font-mono text-[0.72rem] uppercase tracking-[0.14em]";
const rule = (dark = false) => (dark ? "border-white/15" : "border-navy/15");
/** A ruled grid: cells share borders. */
const grid = (dark = false) => `grid border-l border-t ${rule(dark)}`;
const cell = (dark = false) => `border-b border-r ${rule(dark)} ${dark ? "" : "bg-white"}`;

const Tag = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <p className={`${mono} inline-flex items-center gap-2 rounded-full border px-3 py-1 ${dark ? "border-white/20 text-white/80" : "border-navy/20 bg-white text-navy/80"}`}>
    <span aria-hidden="true" className="h-1.5 w-1.5 bg-blue" />
    {children}
  </p>
);

/** Corner marks for a framed box. */
const Ticks = () => (
  <>
    {["-left-px -top-px border-l-2 border-t-2", "-right-px -top-px border-r-2 border-t-2", "-bottom-px -left-px border-b-2 border-l-2", "-bottom-px -right-px border-b-2 border-r-2"].map((c) => (
      <span key={c} aria-hidden="true" className={`absolute h-3 w-3 border-blue ${c}`} />
    ))}
  </>
);

const TextArrow = ({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) => (
  <Link href={href} className={`${mono} group inline-flex items-center gap-2 font-semibold ${dark ? "text-white hover:text-cyan" : "text-blue hover:text-navy"}`}>
    {children}
    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
  </Link>
);

const PageHero: Kit["PageHero"] = ({ eyebrow, title, lead, crumbs, children }) => (
  <section className="paper border-b border-navy/15">
    <div className="container-x pb-14 pt-8 sm:pb-20">
      {crumbs && (
        <div className="font-mono">
          <Crumbs items={crumbs} />
        </div>
      )}
      <div className="relative mt-8 border border-navy/15 bg-white px-6 py-14 text-center sm:px-12 sm:py-20">
        <Ticks />
        <Tag>{eyebrow}</Tag>
        <h1
          className={`mx-auto mt-7 max-w-4xl font-bold leading-[1.08] ${
            isLong(title) ? "text-[2rem] sm:text-[2.75rem]" : "text-[2.4rem] sm:text-[3.5rem] lg:text-[4rem]"
          }`}
        >
          {twoTone(title, "text-blue")}
        </h1>
        {lead && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed">{lead}</p>}
        {children && <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </div>
  </section>
);

const Section: Kit["Section"] = ({ tone = "plain", id, children }) => (
  <section id={id} className={tone === "dark" ? "bg-deep text-white/70" : tone === "soft" ? "bg-mist" : "paper"}>
    <div className="container-x py-20 sm:py-24">{children}</div>
  </section>
);

const Heading: Kit["Heading"] = ({ eyebrow, title, lead, dark, action }) => (
  <div className="mx-auto max-w-3xl text-center">
    {eyebrow && <Tag dark={dark}>{eyebrow}</Tag>}
    <h2 className={`mt-6 text-[2rem] font-bold leading-[1.12] sm:text-[2.6rem] ${dark ? "!text-white" : ""}`}>
      {twoTone(title, dark ? "text-cyan" : "text-blue")}
    </h2>
    {lead && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : ""}`}>{lead}</p>}
    {action && (
      <div className="mt-7">
        <TextArrow href={action.href} dark={dark}>
          {action.label}
        </TextArrow>
      </div>
    )}
  </div>
);

const Intro: Kit["Intro"] = ({ eyebrow, title, paragraphs, link }) => (
  <div className={`${grid()} lg:grid-cols-[1fr_1.4fr]`}>
    <div className={`${cell()} p-8 sm:p-11`}>
      <Tag>{eyebrow}</Tag>
      <h2 className="mt-6 text-[1.9rem] font-bold leading-[1.12] sm:text-[2.5rem]">{twoTone(title, "text-blue")}</h2>
      {link && (
        <div className="mt-8">
          <TextArrow href={link.href}>{link.label}</TextArrow>
        </div>
      )}
    </div>
    <div className={cell()}>
      {paragraphs.map((p, i) => (
        <div key={i} className={`flex gap-6 p-8 sm:px-11 ${i > 0 ? "border-t border-navy/15" : ""}`}>
          <span className={`${mono} mt-1.5 shrink-0 text-blue`}>/{num(i)}</span>
          <p className="text-lg leading-relaxed">{p}</p>
        </div>
      ))}
    </div>
  </div>
);

const ServiceList: Kit["ServiceList"] = ({ items }) => (
  <ul className={`${grid()} mt-14 md:grid-cols-2 lg:grid-cols-3`}>
    {items.map((s, i) => (
      <li key={s.slug} className={cell()}>
        <Link href={`/services/${s.slug}`} className="group flex h-full flex-col p-8 transition-colors hover:bg-mist">
          <span className="flex items-center justify-between">
            <span className={`${mono} text-blue`}>SVC—{num(i)}</span>
            <ArrowUpRight className="h-5 w-5 text-navy/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue" aria-hidden="true" />
          </span>
          <Icon name={s.icon} className="mt-8 h-9 w-9 text-navy" />
          <span className="mt-5 font-display text-xl font-bold leading-tight text-navy">{s.title}</span>
          <span className="mt-3 leading-relaxed">{s.summary}</span>
          <span className={`${mono} mt-auto block pt-6 leading-relaxed text-navy/55`}>{s.items.slice(0, 3).map(plain).join(" / ")}</span>
        </Link>
      </li>
    ))}
  </ul>
);

const ProductShowcase: Kit["ProductShowcase"] = ({ items }) => (
  <div className={`${grid()} mt-14 lg:grid-cols-2`}>
    {items.map((p, i) => (
      <article key={p.slug} className={`${cell()} flex flex-col`}>
        <div className="flex items-center justify-between border-b border-navy/15 px-8 py-4">
          <span className={`${mono} text-navy/60`}>PRD—{num(i)}</span>
          <Endorsement />
        </div>
        <div className="flex justify-center border-b border-navy/15 p-8 sm:p-10" style={{ background: p.accentSoft }}>
          <ProductVisual product={p} />
        </div>
        <div className="flex flex-1 flex-col p-8">
          <h3>
            <ProductMark product={p} />
          </h3>
          <p className={`${mono} mt-3`} style={{ color: p.accent }}>
            {p.category}
          </p>
          <p className="mt-5 leading-relaxed">{p.description}</p>
          <ul className={`${mono} mt-6 grid gap-x-6 gap-y-2 text-navy/70 sm:grid-cols-2`}>
            {p.capabilities.map((c) => (
              <li key={c} className="flex gap-2">
                <span style={{ color: p.accent }}>+</span>
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <TextArrow href={`/products/${p.slug}`}>Explore {p.name}</TextArrow>
          </div>
        </div>
      </article>
    ))}
  </div>
);

const IndustryList: Kit["IndustryList"] = ({ items }) => (
  <ul className={`${grid()} mt-14 sm:grid-cols-2 lg:grid-cols-4`}>
    {items.map((ind, i) => (
      <li key={ind.slug} className={cell()}>
        <Link href={`/industries/${ind.slug}`} className="group flex h-full flex-col p-7 transition-colors hover:bg-mist">
          <span className="flex items-center justify-between">
            <span className={`${mono} text-navy/50`}>IND—{num(i)}</span>
            <Icon name={ind.icon} className="h-6 w-6 text-blue" />
          </span>
          <span className="mt-8 font-display text-lg font-bold text-navy">{ind.title}</span>
          <span className="mt-2 text-[0.92rem] leading-relaxed">{ind.summary}</span>
        </Link>
      </li>
    ))}
  </ul>
);

const Process: Kit["Process"] = ({ dark }) => (
  <ol className={`${grid(dark)} mt-14 sm:grid-cols-2 lg:grid-cols-6`}>
    {site.process.map((p, i) => (
      <li key={p.step} className={`${cell(dark)} flex flex-col`}>
        <span aria-hidden="true" className={`block h-3 border-b ${rule(dark)} ${dark ? "hatch-light" : "hatch"}`} />
        <div className="p-6">
          <span className={`${mono} ${dark ? "text-cyan" : "text-blue"}`}>STEP {num(i)}</span>
          <h3 className={`mt-4 text-xl font-bold ${dark ? "!text-white" : ""}`}>{p.step}</h3>
          <p className={`mt-2 text-[0.92rem] leading-relaxed ${dark ? "text-white/65" : ""}`}>{p.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

const FeatureGrid: Kit["FeatureGrid"] = ({ items, dark }) => {
  const fill = (3 - (items.length % 3)) % 3;
  return (
    <ul className={`${grid(dark)} mt-14 sm:grid-cols-2 lg:grid-cols-3`}>
      {items.map((f, i) => (
        <li key={f.title} className={`${cell(dark)} p-8`}>
          <span className="flex items-center justify-between">
            <span className={`${mono} ${dark ? "text-cyan" : "text-blue"}`}>{num(i)}</span>
            {f.icon && <Icon name={f.icon} className={`h-6 w-6 ${dark ? "text-white/60" : "text-navy/50"}`} />}
          </span>
          <h3 className={`mt-6 text-xl font-bold ${dark ? "!text-white" : ""}`}>{f.title}</h3>
          <p className={`mt-2 leading-relaxed ${dark ? "text-white/65" : ""}`}>{f.text}</p>
        </li>
      ))}
      {Array.from({ length: fill }, (_, i) => (
        <li key={`fill-${i}`} aria-hidden="true" className={`${cell(dark)} hidden min-h-24 lg:block ${dark ? "hatch-light" : "hatch"}`} />
      ))}
    </ul>
  );
};

const Panels: Kit["Panels"] = ({ items }) => (
  <div className={`${grid()} md:grid-cols-2`}>
    {items.map((p) => (
      <div key={p.label} className={`${cell()} p-8 sm:p-11`}>
        <Tag>{p.label}</Tag>
        <h3 className={`mt-6 font-bold ${p.points.length ? "text-2xl" : "text-xl leading-snug sm:text-2xl"}`}>{p.title}</h3>
        {p.points.length > 0 && (
          <ul className="mt-6 border-t border-navy/15">
            {p.points.map((pt, i) => (
              <li key={pt} className="flex gap-5 border-b border-navy/15 py-3.5 leading-relaxed">
                <span className={`${mono} mt-1 shrink-0 text-blue`}>{num(i)}</span>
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
  <ul className={`${grid()} mt-12 sm:grid-cols-2 lg:grid-cols-4`}>
    {items.map((t, i) => (
      <li key={t} className={`${cell()} p-6`}>
        <span className={`${mono} text-blue`} style={accent ? { color: accent } : undefined}>
          {num(i)}
        </span>
        <p className="mt-4 font-display font-bold leading-snug text-navy">{plain(t)}</p>
      </li>
    ))}
  </ul>
);

const ArticleList: Kit["ArticleList"] = ({ articles }) => (
  <ul className={`${grid()} mt-14 md:grid-cols-3`}>
    {articles.map((a) => (
      <li key={a.slug} className={cell()}>
        <article className="group relative flex h-full flex-col p-8 transition-colors hover:bg-mist">
          <p className={`${mono} flex justify-between gap-4 text-navy/55`}>
            <span className="text-blue">{a.category}</span>
            <time dateTime={a.date}>{formatDate(a.date)}</time>
          </p>
          <h3 className="mt-6 text-xl font-bold leading-snug">
            <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0">
              {a.title}
            </Link>
          </h3>
          <p className="mt-3 leading-relaxed">{a.excerpt}</p>
          <p className={`${mono} mt-auto flex items-center gap-2 pt-7 font-semibold text-blue`}>
            Read <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </p>
        </article>
      </li>
    ))}
  </ul>
);

const CTA: Kit["CTA"] = ({ title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <section className="bg-deep">
    <div className="container-x py-16 sm:py-24">
      <div className="grid border border-white/15 lg:grid-cols-[5rem_1fr_5rem]">
        <div aria-hidden="true" className="hatch-light hidden border-r border-white/15 lg:block" />
        <div className="px-6 py-16 text-center sm:px-12 sm:py-20">
          <Tag dark>Start a conversation</Tag>
          <h2 className="mx-auto mt-7 max-w-3xl text-[2.1rem] font-bold leading-[1.1] !text-white sm:text-[3.25rem]">{twoTone(title, "text-cyan")}</h2>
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
        <div aria-hidden="true" className="hatch-light hidden border-l border-white/15 lg:block" />
      </div>
    </div>
  </section>
);

function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      <section className="paper border-b border-navy/15">
        <div className="container-x py-12 sm:py-16">
          <div className="relative border border-navy/15 bg-white px-6 py-16 text-center sm:px-12 sm:py-24">
            <Ticks />
            <Tag>{copy.eyebrow}</Tag>
            <h1 className="mx-auto mt-8 max-w-4xl text-[2.6rem] font-bold leading-[1.06] sm:text-[4rem] lg:text-[4.75rem]">
              {copy.headline} <span className="text-blue">{copy.headlineEnd}</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl">{copy.lead}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/contact">{copy.primary}</ButtonLink>
              <ButtonLink href="#capabilities" variant="outline" arrow={false}>
                {copy.secondary}
              </ButtonLink>
            </div>
          </div>
          <ul className={`${grid()} -mt-px md:grid-cols-3`}>
            {site.pillars.map((p, i) => (
              <li key={p.title} className={`${cell()} p-7`}>
                <span className={`${mono} text-blue`}>{num(i)}</span>
                <h2 className="mt-4 text-lg font-bold">{p.title}</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The questions buyers arrive with, as ruled cells flanked by hatching */}
      <Section tone="dark">
        <Heading dark eyebrow="Where it starts" title="Every Engagement Begins With a Problem. Which One Is Yours?" />
        <div className="mt-14 grid border-l border-t border-white/15 lg:grid-cols-[4rem_1fr_4rem]">
          <div aria-hidden="true" className="hatch-light hidden border-b border-r border-white/15 lg:block" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-r border-white/15">
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col justify-between gap-8 p-7 transition-colors hover:bg-white/5">
                  <span className="font-display text-xl font-bold leading-snug text-white">{s.problem}</span>
                  <span className={`${mono} flex items-center justify-between gap-3 text-white/55 group-hover:text-cyan`}>
                    {s.footerLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="hatch-light hidden border-b border-r border-white/15 lg:block" />
        </div>
      </Section>

      <Section>
        <Intro {...copy.intro} />
      </Section>

      <Section tone="soft" id="capabilities">
        <Heading {...copy.capabilities} />
        <ul className={`${grid()} mt-14 md:grid-cols-2`}>
          {site.capabilities.map((c, i) => (
            <li key={c.title} className={`${cell()} p-8 sm:p-10`}>
              <span className="flex items-center justify-between">
                <span className={`${mono} text-blue`}>CAP—{num(i)}</span>
                <Icon name={c.icon} className="h-7 w-7 text-navy" />
              </span>
              <h3 className="mt-7 text-2xl font-bold">{c.title}</h3>
              <p className="mt-3 leading-relaxed">{c.text}</p>
              <ul className={`${mono} mt-6 space-y-2 text-navy/70`}>
                {c.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="text-blue">+</span>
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
        <ul className={`${grid()} mt-14`}>
          {products.map((p, i) => (
            <li key={p.slug} className={cell()}>
              <Link href={`/products/${p.slug}`} className="group grid gap-3 p-7 transition-colors hover:bg-mist md:grid-cols-[6rem_1fr_1fr_1.4fr_auto] md:items-center md:gap-8">
                <span className={`${mono} text-navy/50`}>PRD—{num(i)}</span>
                <span className="font-display text-2xl font-extrabold" style={{ color: p.accent }}>
                  {p.name}
                </span>
                <span className={`${mono} text-navy/60`}>{p.category}</span>
                <span className="text-sm">
                  <span className="font-semibold text-navy">Lotus-owned.</span> Role: {copy.work.role}
                </span>
                <ArrowUpRight className="h-5 w-5 text-navy/30 group-hover:text-blue" aria-hidden="true" />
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

export const blueprint: Kit = {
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
  card: "border border-navy/15 bg-white",
  chip: "border border-navy/20 bg-white px-3 py-1.5 font-mono text-[0.78rem] text-navy",
  articleLayout: "centered",
  insightsStyle: "grid",
};
