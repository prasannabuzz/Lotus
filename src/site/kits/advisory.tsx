/**
 * Concept 4: Advisory. Problem-led and structured: the hero asks what you are
 * trying to solve, services are grouped by outcome, and the delivery process
 * is the centrepiece. Squared panels, a single blue accent, no gradients.
 */
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Endorsement, ProductMark } from "@/components/product";
import Link from "@/components/site-link";
import { Bullet, ButtonLink, Icon, TextLink } from "@/components/ui";
import { formatDate, getArticles, industries, products, services, site, type Service } from "@/lib/content";
import { ctaDefaults, type Kit } from "../kit";
import { Crumbs, copy, isLong, num, plain } from "./shared";

const label = (dark = false) => `text-[0.78rem] font-semibold uppercase tracking-[0.16em] ${dark ? "text-cyan" : "text-blue"}`;
const Bar = ({ dark = false }: { dark?: boolean }) => <span aria-hidden="true" className={`block h-1 w-12 ${dark ? "bg-cyan" : "bg-blue"}`} />;
const panel = "rounded-md border border-line bg-white";

const outcomes = [
  { id: "build", label: "Build", question: "Need a product, platform or website built?" },
  { id: "run", label: "Run", question: "Too much manual work, or infrastructure holding you back?" },
  { id: "grow", label: "Grow", question: "Unsure what to invest in, or how to reach customers?" },
];

const PageHero: Kit["PageHero"] = ({ eyebrow, title, lead, crumbs, children }) => (
  <section className="bg-mist">
    <div className="container-x pb-14 pt-7 sm:pb-20">
      {crumbs && <Crumbs items={crumbs} />}
      <div className={`mt-7 grid overflow-hidden rounded-md border border-line ${lead || children ? "lg:grid-cols-[1.35fr_1fr]" : ""}`}>
        <div className="bg-navy p-8 sm:p-14">
          <p className={label(true)}>{eyebrow}</p>
          <h1 className={`mt-5 font-bold leading-[1.08] !text-white ${isLong(title) ? "text-[2rem] sm:text-[2.6rem]" : "text-[2.3rem] sm:text-[3.25rem]"}`}>
            {title}
          </h1>
        </div>
        {(lead || children) && (
          <div className="flex flex-col justify-center bg-white p-8 sm:p-12">
            <Bar />
            {lead && <p className="mt-6 text-lg leading-relaxed">{lead}</p>}
            {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
          </div>
        )}
      </div>
    </div>
  </section>
);

const Section: Kit["Section"] = ({ tone = "plain", id, children }) => (
  <section id={id} className={tone === "dark" ? "bg-navy text-white/70" : tone === "soft" ? "bg-mist" : "bg-white"}>
    <div className="container-x py-16 sm:py-24">{children}</div>
  </section>
);

const Heading: Kit["Heading"] = ({ eyebrow, title, lead, dark, action }) => (
  <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
    <div className="max-w-3xl">
      <Bar dark={dark} />
      {eyebrow && <p className={`${label(dark)} mt-5`}>{eyebrow}</p>}
      <h2 className={`mt-3 text-[1.9rem] font-bold leading-[1.12] sm:text-[2.5rem] ${dark ? "!text-white" : ""}`}>{title}</h2>
      {lead && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/70" : ""}`}>{lead}</p>}
    </div>
    {action && (
      <ButtonLink href={action.href} variant={dark ? "outlineLight" : "outline"} className="shrink-0 self-start lg:self-auto">
        {action.label}
      </ButtonLink>
    )}
  </div>
);

const Intro: Kit["Intro"] = ({ eyebrow, title, paragraphs, link }) => (
  <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
    <div>
      <Bar />
      <p className={`${label()} mt-5`}>{eyebrow}</p>
      <h2 className="mt-3 text-[1.9rem] font-bold leading-[1.12] sm:text-[2.5rem]">{title}</h2>
    </div>
    <div>
      <div className="space-y-5 text-lg leading-relaxed">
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
  </div>
);

function ServiceGroup({ title, question, list }: { title: string; question: string; list: Service[] }) {
  return (
    <div className={`${panel} grid overflow-hidden lg:grid-cols-[17rem_1fr]`}>
      <div className="bg-navy p-7">
        <p className={label(true)}>{title}</p>
        <p className="mt-3 font-display text-xl font-bold leading-snug text-white">{question}</p>
      </div>
      <ul className="grid divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {list.map((s) => (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}`} className="group flex h-full flex-col p-7 transition-colors hover:bg-mist">
              <Icon name={s.icon} className="h-7 w-7 text-blue" />
              <span className="mt-4 font-display text-xl font-bold leading-tight text-navy">{s.title}</span>
              <span className="mt-2 leading-relaxed">{s.summary}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-blue">
                Explore Service
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const ServiceList: Kit["ServiceList"] = ({ items }) => {
  const other = items.filter((s) => !outcomes.some((o) => o.id === s.outcome));
  return (
    <div className="mt-12 space-y-5">
      {outcomes.map((o) => {
        const list = items.filter((s) => s.outcome === o.id);
        return list.length > 0 && <ServiceGroup key={o.id} title={o.label} question={o.question} list={list} />;
      })}
      {other.length > 0 && <ServiceGroup title="More" question="Other ways we can help." list={other} />}
    </div>
  );
};

const ProductShowcase: Kit["ProductShowcase"] = ({ items }) => (
  <div className="mt-12 space-y-6">
    {items.map((p) => (
      <article key={p.slug} className={`${panel} grid overflow-hidden lg:grid-cols-[1fr_1.3fr_1fr]`}>
        <div className="flex flex-col justify-center p-8" style={{ background: p.accentSoft }}>
          <Endorsement />
          <h3 className="mt-5">
            <ProductMark product={p} />
          </h3>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em]" style={{ color: p.accent }}>
            {p.category}
          </p>
        </div>
        <div className="border-t border-line p-8 lg:border-l lg:border-t-0">
          <p className={label()}>What it is</p>
          <p className="mt-4 text-lg leading-relaxed">{p.description}</p>
          <div className="mt-6">
            <TextLink href={`/products/${p.slug}`}>Explore {p.name}</TextLink>
          </div>
        </div>
        <div className="border-t border-line p-8 lg:border-l lg:border-t-0">
          <p className={label()}>Capabilities</p>
          <ul className="mt-4 space-y-2.5 text-[0.95rem] text-navy">
            {p.capabilities.map((c) => (
              <li key={c} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: p.accent }} aria-hidden="true" />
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
  <ul className="mt-12 grid gap-5 md:grid-cols-2">
    {items.map((ind) => (
      <li key={ind.slug}>
        <Link
          href={`/industries/${ind.slug}`}
          className={`${panel} group flex h-full gap-5 border-l-4 border-l-blue p-6 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(16,26,58,0.35)]`}
        >
          <Icon name={ind.icon} className="mt-1 h-7 w-7 shrink-0 text-blue" />
          <span className="flex-1">
            <span className="font-display text-xl font-bold text-navy">{ind.title}</span>
            <span className="mt-2 block leading-relaxed">{ind.summary}</span>
            <span className="mt-4 block text-sm font-medium text-body/80">
              {ind.challenges.length} challenges · {ind.opportunities.length} technology opportunities
            </span>
          </span>
          <ArrowRight className="mt-1.5 h-5 w-5 shrink-0 text-navy/30 transition-all group-hover:translate-x-1 group-hover:text-blue" aria-hidden="true" />
        </Link>
      </li>
    ))}
  </ul>
);

const Process: Kit["Process"] = ({ dark }) => (
  <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0">
    {site.process.map((p, i) => (
      <li
        key={p.step}
        className={`relative border p-6 lg:-ml-px lg:first:ml-0 ${dark ? "border-white/15 bg-white/5" : "border-line bg-white"}`}
      >
        <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 ${dark ? "bg-cyan" : "bg-blue"}`} style={{ opacity: 0.3 + i * 0.14 }} />
        <span className={label(dark)}>Step {num(i)}</span>
        <h3 className={`mt-3 text-xl font-bold ${dark ? "!text-white" : ""}`}>{p.step}</h3>
        <p className={`mt-2 text-[0.92rem] leading-relaxed ${dark ? "text-white/65" : ""}`}>{p.text}</p>
        {i < site.process.length - 1 && (
          <span
            aria-hidden="true"
            className={`absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border lg:flex ${
              dark ? "border-white/20 bg-navy text-cyan" : "border-line bg-white text-blue"
            }`}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
        )}
      </li>
    ))}
  </ol>
);

const FeatureGrid: Kit["FeatureGrid"] = ({ items, dark }) => (
  <ul className={`mt-10 grid gap-x-14 border-t md:grid-cols-2 ${dark ? "border-white/15" : "border-line"}`}>
    {items.map((f, i) => (
      <li key={f.title} className={`flex gap-5 border-b py-6 ${dark ? "border-white/15" : "border-line"}`}>
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-sm font-bold tabular-nums ${
            dark ? "bg-white/10 text-cyan" : "bg-mist text-blue"
          }`}
        >
          {f.icon ? <Icon name={f.icon} className="h-5 w-5" /> : num(i)}
        </span>
        <div>
          <h3 className={`text-lg font-bold ${dark ? "!text-white" : ""}`}>{f.title}</h3>
          <p className={`mt-1 leading-relaxed ${dark ? "text-white/65" : ""}`}>{f.text}</p>
        </div>
      </li>
    ))}
  </ul>
);

const Panels: Kit["Panels"] = ({ items }) => (
  <div className="grid gap-6 md:grid-cols-2">
    {items.map((p, i) => (
      <div key={p.label} className={`${panel} overflow-hidden`}>
        <p className={`px-7 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white ${i % 2 ? "bg-blue" : "bg-navy"}`}>{p.label}</p>
        <div className="p-7 sm:p-9">
          <h3 className={`font-bold ${p.points.length ? "text-2xl" : "text-xl leading-snug sm:text-2xl"}`}>{p.title}</h3>
          {p.points.length > 0 && (
            <ul className="mt-5 space-y-3 leading-relaxed">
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
  <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((t) => (
      <li key={t} className={`${panel} flex items-start gap-3 p-5`}>
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue text-white" style={accent ? { background: accent } : undefined}>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="font-semibold leading-snug text-navy">{plain(t)}</span>
      </li>
    ))}
  </ul>
);

const ArticleList: Kit["ArticleList"] = ({ articles }) => (
  <ul className="mt-12 grid gap-5 md:grid-cols-3">
    {articles.map((a) => (
      <li key={a.slug}>
        <article className={`${panel} group relative flex h-full flex-col p-7 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(16,26,58,0.35)]`}>
          <p>
            <span className="rounded bg-mist px-2.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-blue">{a.category}</span>
          </p>
          <h3 className="mt-5 text-xl font-bold leading-snug">
            <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0">
              {a.title}
            </Link>
          </h3>
          <p className="mt-3 leading-relaxed">{a.excerpt}</p>
          <p className="mt-auto flex items-center justify-between pt-6 text-sm">
            <time dateTime={a.date} className="text-body/70">
              {formatDate(a.date)}
            </time>
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue">
              Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </p>
        </article>
      </li>
    ))}
  </ul>
);

const startSteps = ["Tell us about your project", "We review it and reply by email", "We agree a sensible next step"];

const CTA: Kit["CTA"] = ({ title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <section className="bg-mist">
    <div className="container-x py-16 sm:py-24">
      <div className="grid overflow-hidden rounded-md border border-line lg:grid-cols-[1.3fr_1fr]">
        <div className="bg-navy p-8 sm:p-14">
          <Bar dark />
          <h2 className="mt-6 text-[2rem] font-bold leading-[1.1] !text-white sm:text-[2.75rem]">{title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{text}</p>
        </div>
        <div className="bg-white p-8 sm:p-12">
          <p className={label()}>How to get started</p>
          <ol className="mt-5 space-y-3">
            {startSteps.map((s, i) => (
              <li key={s} className="flex items-center gap-3 font-semibold text-navy">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-mist text-xs font-bold tabular-nums text-blue">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href="/contact">Start a Conversation</ButtonLink>
            <TextLink href="/contact?intent=consultation">Schedule a Consultation</TextLink>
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
      {/* Hero: start from the visitor's problem */}
      <section className="bg-mist">
        <div className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <Bar />
            <p className={`${label()} mt-5`}>{copy.eyebrow}</p>
            <h1 className="mt-4 text-[2.6rem] font-bold leading-[1.05] sm:text-[3.75rem] lg:text-[4.25rem]">
              {copy.headline} <span className="text-blue">{copy.headlineEnd}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">{copy.lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">{copy.primary}</ButtonLink>
              <ButtonLink href="#capabilities" variant="outline" arrow={false}>
                {copy.secondary}
              </ButtonLink>
            </div>
          </div>
          <div className={`${panel} overflow-hidden shadow-[0_30px_60px_-36px_rgba(16,26,58,0.45)]`}>
            <h2 className="bg-navy px-7 py-5 text-xl font-bold !text-white">What are you trying to solve?</h2>
            <ul className="divide-y divide-line">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group flex items-center gap-4 px-7 py-4 transition-colors hover:bg-mist">
                    <Icon name={s.icon} className="h-6 w-6 shrink-0 text-blue" />
                    <span className="flex-1">
                      <span className="block font-semibold leading-snug text-navy">{s.problem}</span>
                      <span className="block text-sm text-body/80">{s.title}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-navy/30 transition-all group-hover:translate-x-1 group-hover:text-blue" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className="bg-navy">
        <ul className="container-x grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {site.pillars.map((p) => (
            <li key={p.title} className="py-7 md:px-8 md:py-9 md:first:pl-0 md:last:pr-0">
              <h2 className="text-lg font-bold !text-white">{p.title}</h2>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-white/65">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Section>
        <Heading {...copy.approach} />
        <Process />
      </Section>

      <Section tone="soft">
        <Heading {...copy.services} title="Start From the Outcome You Need." lead="Six services, grouped by what they help you achieve." />
        <ServiceList items={services} />
      </Section>

      <Section>
        <Intro {...copy.intro} />
      </Section>

      <Section tone="soft" id="capabilities">
        <Heading {...copy.capabilities} />
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {site.capabilities.map((c) => (
            <li key={c.title} className={`${panel} flex gap-5 p-7`}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-navy text-cyan">
                <Icon name={c.icon} className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="mt-2 leading-relaxed">{c.text}</p>
                <ul className="mt-4 space-y-1.5 text-[0.95rem] font-medium text-navy">
                  {c.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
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
        <div className={`${panel} mt-12 overflow-hidden`}>
          {products.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group grid gap-2 border-b border-line p-7 transition-colors last:border-b-0 hover:bg-mist md:grid-cols-[1fr_1fr_1.4fr_auto] md:items-center md:gap-8"
            >
              <span className="font-display text-2xl font-extrabold" style={{ color: p.accent }}>
                {p.name}
              </span>
              <span className="text-sm font-semibold text-navy/70">{p.category}</span>
              <span className="text-sm">
                <span className="font-semibold text-navy">Lotus-owned product.</span> Role: {copy.work.role}
              </span>
              <ArrowRight className="h-5 w-5 text-navy/30 transition-all group-hover:translate-x-1 group-hover:text-blue" aria-hidden="true" />
            </Link>
          ))}
        </div>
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

export const advisory: Kit = {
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
  chip: "rounded-md border border-line bg-white px-3.5 py-2 text-sm font-medium text-navy",
  articleLayout: "sidebar",
  insightsStyle: "grid",
};
