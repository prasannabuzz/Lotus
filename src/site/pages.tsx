/* eslint-disable @next/next/no-img-element */
/**
 * Inner pages for the layout concepts that are built from a kit (src/site/kits).
 * Each page is an outline of content; the kit decides how every block looks.
 * Concept 1 keeps its own hand-built pages in src/site/classic.
 */
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { InsightsExplorer } from "@/components/insights-explorer";
import { Endorsement, ProductMark, ProductVisual } from "@/components/product";
import Link from "@/components/site-link";
import { ButtonLink, Icon, JsonLd, TextLink } from "@/components/ui";
import {
  careers,
  clientWork,
  formatDate,
  getArticle,
  getArticles,
  getIndustry,
  getProduct,
  getService,
  industries,
  partnerships,
  products,
  services,
  site,
  siteUrl,
  team,
  testimonials,
  type WorkItem,
} from "@/lib/content";
import { breadcrumbSchema } from "@/lib/seo";
import type { Kit, ReactNode } from "./kit";

type P = { k: Kit };

/* ---------- Small shared parts, styled by the kit's class names ---------- */

function Note({ k, children, href, label }: P & { children: ReactNode; href: string; label: string }) {
  return (
    <div className={`${k.card} mt-10 flex flex-col gap-5 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10`}>
      <p className="max-w-2xl text-lg leading-relaxed">{children}</p>
      <TextLink href={href}>{label}</TextLink>
    </div>
  );
}

function Engagement({ k }: P) {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {site.engagement.map((e) => (
        <div key={e.title} className={`${k.card} p-7`}>
          <h3 className="text-lg font-bold">{e.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed">{e.text}</p>
        </div>
      ))}
    </div>
  );
}

function Tags({ k, items }: P & { items: string[] }) {
  return (
    <ul className="mt-7 flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className={k.chip}>
          {t}
        </li>
      ))}
    </ul>
  );
}

function LinkCards({ k, items }: P & { items: { href: string; title: string; text?: string; icon?: string; color?: string }[] }) {
  return (
    <ul className="mt-10 grid gap-5 md:grid-cols-2">
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href} className={`${k.card} group flex h-full items-start gap-5 p-7 transition-colors hover:border-blue`}>
            {i.icon && (
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-mist text-blue">
                <Icon name={i.icon} className="h-6 w-6" />
              </span>
            )}
            <span className="flex-1">
              <span className="font-display text-xl font-bold text-navy" style={i.color ? { color: i.color } : undefined}>
                {i.title}
              </span>
              {i.text && <span className="mt-2 block leading-relaxed">{i.text}</span>}
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-navy/40 transition-colors group-hover:text-blue" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ---------- About ---------- */

export function AboutPage({ k }: P) {
  return (
    <>
      <k.PageHero
        eyebrow="About Lotus"
        title="Technical Expertise, Grounded in How Businesses Work."
        lead="We are a technology company from Nepal that builds software for clients and digital products of our own."
        crumbs={[{ label: "About Us" }]}
      />
      <k.Section>
        <k.Intro
          eyebrow="Who we are"
          title="A Technology Company With Two Sides."
          paragraphs={[
            `${site.legalName} provides software development, artificial intelligence and automation, digital marketing and technology consulting to businesses in Nepal and internationally.`,
            `We are also a product company. We conceive, build and operate our own platforms, currently ${products.map((p) => p.name).join(" and ")}, and we plan to introduce more.`,
            "Each side strengthens the other. Client work keeps us close to real business problems across industries. Product work gives us first-hand experience of owning software after launch: supporting users, managing costs and improving it release after release.",
          ]}
        />
      </k.Section>
      <k.Section tone="soft">
        <k.Panels
          items={[
            {
              label: "Our vision",
              title: "To be a trusted technology company from Nepal, known for digital solutions and products that create lasting value for businesses and the people they serve.",
              points: [],
            },
            {
              label: "Our mission",
              title: "To help organizations innovate, operate smarter and grow by combining sound engineering, practical AI and a genuine understanding of their business.",
              points: [],
            },
          ]}
        />
      </k.Section>
      <k.Section>
        <k.Heading eyebrow="Our values" title="What Guides Our Work." />
        <k.FeatureGrid items={site.values} />
      </k.Section>
      <k.Section tone="dark">
        <k.Heading
          dark
          eyebrow="Business philosophy"
          title="Business First. Technology in Service of It."
          lead="We believe the right question is rarely “what should we build?” It is “what needs to change in the business, and what is the simplest dependable way to make that happen?” Sometimes the answer is a new platform. Sometimes it is an integration, an automated workflow or a better use of a system you already own. We will tell you which, and why."
        />
        <k.FeatureGrid dark items={site.differentiators} />
      </k.Section>
      <k.Section tone="soft">
        <k.Intro
          eyebrow="Technology & innovation"
          title="Proven Foundations, Applied With Curiosity."
          paragraphs={[
            "We choose established, well-supported technology for the foundations of a system, and we adopt newer capabilities, including AI, where they deliver a clear benefit.",
            "Our own products are where we test ideas under real conditions before recommending them to others.",
          ]}
          link={{ href: "/products", label: "See Lotus products" }}
        />
      </k.Section>
      <k.Section id="team">
        <k.Heading
          eyebrow="Leadership & team"
          title="The People Behind Lotus."
          lead="Engineers, designers, marketers and consultants working as one team, from first conversation to long-term support."
        />
        {team.length > 0 ? (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => {
              const words = m.name.split(" ");
              return (
                <li key={m.name} className={`${k.card} flex items-center gap-5 p-6`}>
                  {m.photo ? (
                    <img src={m.photo} alt={m.name} className="h-16 w-16 shrink-0 rounded-full object-cover" />
                  ) : (
                    <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy font-display font-bold text-cyan">
                      {words[0][0]}
                      {words.length > 1 ? words[words.length - 1][0] : ""}
                    </span>
                  )}
                  <div>
                    <h3 className="text-lg font-bold leading-snug">{m.name}</h3>
                    {m.role && <p className="mt-1 text-sm font-semibold text-purple">{m.role}</p>}
                    {m.bio && <p className="mt-2 text-[0.95rem] leading-relaxed">{m.bio}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <Note k={k} href="/contact" label="Talk to Our Experts">
            Want to know who you would be working with? Get in touch and we will introduce the people who would lead
            your project.
          </Note>
        )}
      </k.Section>
      <k.CTA />
    </>
  );
}

/* ---------- Services ---------- */

export function ServicesPage({ k }: P) {
  return (
    <>
      <k.PageHero
        eyebrow="Services"
        title="Technology Solutions Built Around Your Business."
        lead="From a first idea to a system running in production, we provide the strategy, design, engineering and marketing to get you there."
        crumbs={[{ label: "Services" }]}
      >
        <ButtonLink href="/contact">Let&apos;s Discuss Your Project</ButtonLink>
      </k.PageHero>
      <k.Section>
        <k.Heading
          eyebrow="What we do"
          title="Six Service Lines. One Accountable Team."
          lead="Choose a single service or combine several. Either way, you work with one team that owns the outcome."
        />
        <k.ServiceList items={services} />
      </k.Section>
      <k.Section tone="soft">
        <k.Heading eyebrow="How we deliver" title="From Idea to Implementation." />
        <k.Process />
      </k.Section>
      <k.Section>
        <k.Heading
          eyebrow="Engagement options"
          title="Ways of Working Together."
          lead="We agree the model that fits your goals, budget and internal team."
        />
        <Engagement k={k} />
      </k.Section>
      <k.CTA />
    </>
  );
}

export function ServicePage({ k, slug }: P & { slug: string }) {
  const service = getService(slug);
  if (!service) notFound();
  const related = service.related.map(getService).filter((s) => s !== undefined);

  return (
    <>
      <k.PageHero
        eyebrow="Service"
        title={service.title}
        lead={service.summary}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
      >
        <ButtonLink href={`/contact?service=${service.slug}`}>Let&apos;s Discuss Your Project</ButtonLink>
        <ButtonLink href="/services" variant="outline" arrow={false}>
          All Services
        </ButtonLink>
      </k.PageHero>
      <k.Section>
        <k.Intro eyebrow="Overview" title={service.benefit} paragraphs={[service.overview]} />
      </k.Section>
      <k.Section tone="soft">
        <k.Panels
          items={[
            { label: "The challenges", title: "Business Challenges We Address.", points: service.challenges },
            { label: "What we deliver", title: "Capabilities Within This Service.", points: service.items },
          ]}
        />
      </k.Section>
      <k.Section>
        <k.Heading eyebrow="Our development approach" title="A Clear Path From First Conversation to Launch." />
        <k.Process />
      </k.Section>
      <k.Section tone="soft">
        <k.Heading
          eyebrow="Relevant technologies"
          title="Tools for the Job."
          lead="We select technology to suit each project. These are the tools and methods most relevant to this service."
        />
        <Tags k={k} items={service.technologies} />
      </k.Section>
      <k.Section>
        <k.Heading eyebrow="Engagement options" title="Ways of Working Together." />
        <Engagement k={k} />
      </k.Section>
      {related.length > 0 && (
        <k.Section tone="soft">
          <k.Heading eyebrow="Related services" title="Often Combined With." />
          <LinkCards k={k} items={related.map((r) => ({ href: `/services/${r.slug}`, title: r.title, text: r.summary, icon: r.icon }))} />
        </k.Section>
      )}
      <k.CTA
        title={`Let's Talk About ${service.title}.`}
        text="Tell us what you are trying to achieve. We will come back with questions, ideas and a sensible next step."
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          serviceType: service.title,
          url: `${siteUrl}/services/${service.slug}`,
          provider: { "@type": "Organization", name: site.legalName, url: siteUrl },
          areaServed: [{ "@type": "Country", name: "Nepal" }, "Worldwide"],
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
    </>
  );
}

/* ---------- Products ---------- */

export function ProductsPage({ k }: P) {
  return (
    <>
      <k.PageHero
        eyebrow="Lotus products"
        title="Building Digital Products That Create Real-World Value."
        lead="At Lotus, we don't just build technology for clients. We also conceptualize, develop and operate our own digital products designed to solve real-world problems."
        crumbs={[{ label: "Products" }]}
      />
      <k.Section>
        <k.ProductShowcase items={products} />
      </k.Section>
      <k.Section tone="soft">
        <k.Intro
          eyebrow="Why we build products"
          title="Independent Brands. One Parent Company."
          paragraphs={[
            "Each Lotus product has its own name, identity and audience, and is developed and owned by Lotus Digital Technology. Our product portfolio will grow as we identify problems worth solving.",
            "Owning products keeps our teams accountable for the full life of software, well beyond launch. That experience shapes how we design, build and support technology for our clients.",
          ]}
          link={{ href: "/services", label: "See how we work with clients" }}
        />
      </k.Section>
      <k.CTA
        title="Have a Product Idea of Your Own?"
        text="We help founders and businesses turn ideas into scalable digital products, using the same approach we apply to our own."
      />
    </>
  );
}

export function ProductPage({ k, slug }: P & { slug: string }) {
  const product = getProduct(slug);
  if (!product) notFound();
  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      {/* The product's own colours take over here; the Lotus frame stays around it. */}
      <section className="brand-light" style={{ background: product.accentSoft, paddingTop: "var(--header-offset)" }}>
        <div className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-navy/70 hover:text-navy">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Lotus products
            </Link>
            <div className="mt-10">
              <Endorsement />
            </div>
            <h1 className="mt-5">
              <ProductMark product={product} size="lg" />
              <span className="mt-4 block text-base font-semibold uppercase tracking-[0.14em]" style={{ color: product.accent }}>
                {product.category}
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-xl leading-relaxed text-navy/80">{product.description}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              {product.url && (
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn group inline-flex items-center gap-2 rounded-md px-6 py-3.5 font-semibold text-white hover:opacity-90"
                  style={{ background: product.accent }}
                >
                  Visit {product.name}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <Link
                href={`/contact?product=${product.slug}`}
                className="btn inline-flex items-center gap-2 rounded-md border border-navy/20 bg-white px-6 py-3.5 font-semibold text-navy hover:border-navy"
              >
                Ask about {product.name}
              </Link>
            </div>
          </div>
          <ProductVisual product={product} />
        </div>
      </section>
      <k.Section>
        <k.Heading
          eyebrow="Capabilities"
          title={product.summary}
          lead={`The capabilities listed here describe the intended scope of the ${product.name} platform.`}
        />
        <k.NumberedGrid items={product.capabilities} accent={product.accent} />
      </k.Section>
      <k.Section tone="soft">
        <k.Heading eyebrow="Who it is for" title={`Built for the People Around ${product.name}.`} />
        <k.FeatureGrid items={product.audiences} />
      </k.Section>
      {others.length > 0 && (
        <k.Section>
          <k.Heading eyebrow="More from Lotus" title="Other Lotus Products." />
          <LinkCards k={k} items={others.map((o) => ({ href: `/products/${o.slug}`, title: o.name, text: o.category, color: o.accent }))} />
        </k.Section>
      )}
      <k.CTA
        title={`Interested in ${product.name}?`}
        text="For partnership, business or media inquiries about this product, contact the Lotus team."
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: product.name,
          applicationCategory: product.category,
          description: product.description,
          url: product.url ?? `${siteUrl}/products/${product.slug}`,
          publisher: { "@type": "Organization", name: site.legalName, url: siteUrl },
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
    </>
  );
}

/* ---------- Industries ---------- */

export function IndustriesPage({ k }: P) {
  return (
    <>
      <k.PageHero
        eyebrow="Industries"
        title="Technology for Businesses Across Industries."
        lead="Each sector faces its own pressures. We look at the challenges first, then at where software, AI and automation can make a practical difference."
        crumbs={[{ label: "Industries" }]}
      />
      <k.Section>
        <k.IndustryList items={industries} />
      </k.Section>
      <k.CTA
        title="Don't See Your Industry? Let's Talk Anyway."
        text="Good technology starts with understanding the business. Tell us about yours and we will explore where we can help."
      />
    </>
  );
}

export function IndustryPage({ k, slug }: P & { slug: string }) {
  const industry = getIndustry(slug);
  if (!industry) notFound();
  const others = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <k.PageHero
        eyebrow="Industry"
        title={industry.title}
        lead={industry.summary}
        crumbs={[{ label: "Industries", href: "/industries" }, { label: industry.title }]}
      >
        <ButtonLink href="/contact">Talk to Our Experts</ButtonLink>
      </k.PageHero>
      <k.Section>
        <k.Panels
          items={[
            { label: "The challenges", title: "What Businesses in This Sector Face.", points: industry.challenges },
            { label: "The opportunities", title: "Where Technology Can Help.", points: industry.opportunities },
          ]}
        />
        {industry.note && (
          <p className="mt-8 text-[0.95rem]">
            {industry.note}{" "}
            <Link href="/products" className="font-semibold text-blue underline-offset-4 hover:underline">
              See Lotus products
            </Link>
          </p>
        )}
      </k.Section>
      <k.Section tone="soft">
        <k.Heading
          eyebrow="How we can help"
          title="Services We Bring to This Sector."
          lead="The right mix depends on your goals. These are the capabilities we draw on."
        />
        <k.ServiceList items={services} />
      </k.Section>
      <k.Section>
        <k.Heading eyebrow="Other industries" title="Explore Another Sector." />
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/industries/${o.slug}`} className={`${k.chip} inline-flex items-center gap-2 transition-colors hover:border-blue hover:text-blue`}>
                <Icon name={o.icon} className="h-4 w-4" />
                {o.title}
              </Link>
            </li>
          ))}
        </ul>
      </k.Section>
      <k.CTA />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.title, path: `/industries/${industry.slug}` },
        ])}
      />
    </>
  );
}

/* ---------- Our Work ---------- */

function WorkGrid({ k, items, label }: P & { items: WorkItem[]; label: string }) {
  return (
    <ul className="mt-10 grid gap-6 md:grid-cols-2">
      {items.map((w) => (
        <li key={w.slug} className={`${k.card} flex flex-col overflow-hidden`}>
          {w.image && <img src={w.image} alt={w.title} className="aspect-[16/9] w-full object-cover" />}
          <div className="flex flex-1 flex-col p-8">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-purple">
              {label} · {w.industry}
            </p>
            <h3 className="mt-4 text-2xl font-bold">{w.title}</h3>
            <p className="mt-1 text-sm font-semibold text-navy/60">{w.client}</p>
            <p className="mt-4 leading-relaxed">{w.summary}</p>
            <Tags k={k} items={w.services} />
            {w.url && (
              <a href={w.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-blue hover:text-navy">
                Visit project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function WorkPage({ k }: P) {
  return (
    <>
      <k.PageHero
        eyebrow="Our work"
        title="Ideas Into Working Digital Solutions."
        lead="The platforms we have conceived, designed and built, clearly labelled by who owns them."
        crumbs={[{ label: "Our Work" }]}
      />
      <k.Section>
        <k.Heading
          eyebrow="Proprietary Lotus products"
          title="Built and Owned by Lotus."
          lead="These platforms are our own. Lotus is responsible for the concept, design, engineering and operation."
        />
        <k.ProductShowcase items={products} />
      </k.Section>
      <k.Section tone="soft">
        <k.Heading eyebrow="Client projects" title="Work Delivered for Clients." />
        {clientWork.length > 0 ? (
          <WorkGrid k={k} items={clientWork} label="Client project" />
        ) : (
          <Note k={k} href="/contact" label="Talk to Our Experts">
            We publish client case studies only with our clients&apos; permission. They will appear here as they are
            approved. In the meantime, we are happy to walk you through relevant experience in conversation.
          </Note>
        )}
      </k.Section>
      {partnerships.length > 0 && (
        <k.Section>
          <k.Heading eyebrow="Strategic partnerships" title="Built Together With Partners." />
          <WorkGrid k={k} items={partnerships} label="Partnership" />
        </k.Section>
      )}
      {testimonials.length > 0 && (
        <k.Section>
          <k.Heading eyebrow="Client feedback" title="In Our Clients' Words." />
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <li key={t.name} className={`${k.card} p-8`}>
                <blockquote className="font-display text-xl font-semibold leading-relaxed text-navy">&ldquo;{t.quote}&rdquo;</blockquote>
                <p className="mt-6 text-sm">
                  <span className="font-semibold text-navy">{t.name}</span>, {t.role}, {t.company}
                </p>
              </li>
            ))}
          </ul>
        </k.Section>
      )}
      <k.CTA title="Your Project Could Be Next." />
    </>
  );
}

/* ---------- Insights ---------- */

const categories = [
  "Artificial Intelligence",
  "Software Engineering",
  "Digital Transformation",
  "Business Automation",
  "Technology Strategy",
  "Product Development",
  "Travel Technology",
  "Digital Connectivity",
];

export function InsightsPage({ k }: P) {
  const articles = getArticles().map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    category: a.category,
    date: a.date,
    dateLabel: formatDate(a.date),
    readingMinutes: a.readingMinutes,
  }));
  return (
    <>
      <k.PageHero
        eyebrow="Insights"
        title="Ideas, Insights & Perspectives."
        lead="Practical thinking on technology and the businesses it serves, from the team at Lotus."
        crumbs={[{ label: "Insights" }]}
      />
      <k.Section>
        <InsightsExplorer articles={articles} categories={categories} style={k.insightsStyle} />
      </k.Section>
      <k.CTA />
    </>
  );
}

export function ArticlePage({ k, slug }: P & { slug: string }) {
  const article = getArticle(slug);
  if (!article) notFound();
  const all = getArticles().filter((a) => a.slug !== article.slug);
  const related = [...all.filter((a) => a.category === article.category), ...all.filter((a) => a.category !== article.category)].slice(0, 3);
  const centered = k.articleLayout === "centered";

  const meta = (
    <dl className={centered ? "flex flex-wrap gap-x-10 gap-y-4 border-y border-line py-5 text-sm" : "grid grid-cols-2 gap-6 border-t-2 border-navy pt-6 text-sm lg:grid-cols-1"}>
      <div>
        <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/50">Written by</dt>
        <dd className="mt-1 font-semibold text-navy">{article.author}</dd>
        {article.authorRole && <dd>{article.authorRole}</dd>}
      </div>
      <div>
        <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/50">Published</dt>
        <dd className="mt-1 font-semibold text-navy">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
        </dd>
        <dd>{article.readingMinutes} min read</dd>
      </div>
    </dl>
  );
  const back = (
    <Link href="/insights" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-navy">
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      All insights
    </Link>
  );

  return (
    <>
      <k.PageHero
        eyebrow={article.category}
        title={article.title}
        lead={article.excerpt}
        crumbs={[{ label: "Insights", href: "/insights" }, { label: article.category }]}
      />
      <k.Section>
        {centered ? (
          <article className="mx-auto max-w-[44rem]">
            {meta}
            <div className="prose-lotus mt-10" dangerouslySetInnerHTML={{ __html: article.html }} />
            {back}
          </article>
        ) : (
          <article className="grid gap-12 lg:grid-cols-[16rem_minmax(0,44rem)] lg:gap-20">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              {meta}
              {back}
            </aside>
            <div className="prose-lotus" dangerouslySetInnerHTML={{ __html: article.html }} />
          </article>
        )}
      </k.Section>
      {related.length > 0 && (
        <k.Section tone="soft">
          <k.Heading eyebrow="Keep reading" title="Related Articles." />
          <k.ArticleList articles={related} />
        </k.Section>
      )}
      <k.CTA />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          articleSection: article.category,
          author: { "@type": "Organization", name: article.author },
          publisher: { "@type": "Organization", name: site.legalName, url: siteUrl },
          mainEntityOfPage: `${siteUrl}/insights/${article.slug}`,
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />
    </>
  );
}

/* ---------- Contact ---------- */

const nextSteps = [
  { title: "You tell us about your project", text: "Share as much or as little as you have. A rough idea is enough to start." },
  { title: "We review and respond", text: "The right person on our team reads your inquiry and replies by email." },
  { title: "We talk it through", text: "A conversation to understand your goals, ask questions and agree a sensible next step." },
];

export function ContactPage({ k }: P) {
  const { email, phone, whatsapp, address } = site.contact;
  return (
    <>
      <k.PageHero
        eyebrow="Contact us"
        title="Let's Discuss Your Project."
        lead="Whether you're planning a new digital product, modernizing your business systems or exploring AI opportunities, our team is ready to help."
        crumbs={[{ label: "Contact Us" }]}
      />
      <k.Section>
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-3xl font-bold">Start a conversation</h2>
            <p className="mt-3 max-w-xl leading-relaxed">
              Fill in the form and we will get back to you. Fields marked optional can be left blank.
            </p>
            <div className="mt-9">
              <ContactForm services={services.map((s) => ({ slug: s.slug, title: s.title }))} />
            </div>
          </div>
          <aside className="space-y-8">
            <div className={`${k.card} p-8`}>
              <h2 className="text-xl font-bold">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {nextSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-xs font-bold tabular-nums text-purple">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-bold">{s.title}</h3>
                      <p className="mt-1 text-[0.95rem] leading-relaxed">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className={`${k.card} p-8`}>
              <h2 className="text-xl font-bold">Contact details</h2>
              <ul className="mt-6 space-y-4">
                {email && (
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
                    <a href={`mailto:${email}`} className="hover:text-navy">
                      {email}
                    </a>
                  </li>
                )}
                {phone && (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
                    <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-navy">
                      {phone}
                    </a>
                  </li>
                )}
                {whatsapp && (
                  <li className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
                    <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="hover:text-navy">
                      Chat on WhatsApp
                    </a>
                  </li>
                )}
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
                  <span>
                    {site.legalName}
                    <br />
                    {address ? `${address}, ${site.country}` : site.country}
                  </span>
                </li>
              </ul>
              {site.social.length > 0 && (
                <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-6 text-sm">
                  {site.social.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-medium text-blue underline-offset-4 hover:underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </k.Section>
    </>
  );
}

/* ---------- Careers ---------- */

export function CareersPage({ k }: P) {
  return (
    <>
      <k.PageHero
        eyebrow="Careers"
        title="Build Technology That Matters, From Nepal."
        lead="At Lotus you work on client solutions and on products we own, across software, AI, design and marketing."
        crumbs={[{ label: "Careers" }]}
      />
      <k.Section>
        <k.Heading eyebrow="Open roles" title="Current Opportunities." />
        {careers.length > 0 ? (
          <ul className="mt-10 space-y-5">
            {careers.map((c) => (
              <li key={c.title} className={`${k.card} grid gap-3 p-7 lg:grid-cols-[1.2fr_1.6fr_auto] lg:items-center lg:gap-10`}>
                <div>
                  <h3 className="text-2xl font-bold">{c.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-purple">
                    {c.type} · {c.location}
                  </p>
                </div>
                <p className="leading-relaxed">{c.summary}</p>
                <TextLink href={c.applyUrl ?? "/contact"}>Apply</TextLink>
              </li>
            ))}
          </ul>
        ) : (
          <Note k={k} href="/contact" label="Introduce yourself">
            There are no open roles listed right now. If you believe you would be a good fit for Lotus, we are still
            glad to hear from you.
          </Note>
        )}
      </k.Section>
      <k.CTA />
    </>
  );
}

/* ---------- Legal ---------- */

export function LegalPage({ k, title, children }: P & { title: string; children: ReactNode }) {
  return (
    <>
      <k.PageHero eyebrow="Legal" title={title} crumbs={[{ label: title }]} />
      <k.Section>
        <div className="prose-lotus max-w-3xl">{children}</div>
      </k.Section>
    </>
  );
}
