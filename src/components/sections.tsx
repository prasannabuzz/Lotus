import Link from "@/components/site-link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, site, type Article, type Product, type Service } from "@/lib/content";
import { Endorsement, ProductMark, ProductVisual } from "./product";
import { Reveal } from "./reveal";
import { Bullet, ButtonLink, Icon, TextLink } from "./ui";

/* ---------- Services: numbered rows rather than a card grid ---------- */

export function ServiceRows({ items }: { items: Service[] }) {
  return (
    <ol className="border-t border-line">
      {items.map((s, i) => (
        <li key={s.slug} className="border-b border-line">
          <Reveal>
            <Link
              href={`/services/${s.slug}`}
              className="group grid gap-x-10 gap-y-4 py-8 transition-colors hover:bg-mist sm:px-4 lg:grid-cols-[5rem_1.1fr_1.4fr_auto] lg:items-center lg:py-10"
            >
              <span className="font-display text-sm font-bold tabular-nums text-purple">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-line bg-white text-blue transition-colors group-hover:border-blue group-hover:bg-blue group-hover:text-white">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <span className="font-display text-xl font-bold leading-tight text-navy sm:text-2xl">{s.title}</span>
              </span>
              <span>
                <span className="block leading-relaxed">{s.summary}</span>
                <span className="mt-2 block text-[0.95rem] font-medium text-navy">{s.benefit}</span>
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue">
                Explore Service
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Product showcase panel ---------- */

export function ProductPanel({ product, flip = false }: { product: Product; flip?: boolean }) {
  return (
    <article
      className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-2"
      style={{ background: product.accentSoft }}
    >
      <div className={`flex flex-col justify-center p-8 sm:p-12 lg:p-14 ${flip ? "lg:order-2" : ""}`}>
        <Endorsement />
        <div className="mt-6">
          <ProductMark product={product} />
        </div>
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em]" style={{ color: product.accent }}>
          {product.category}
        </p>
        <p className="mt-6 text-lg leading-relaxed text-navy/80">{product.description}</p>
        <ul className="mt-7 flex flex-wrap gap-2">
          {product.capabilities.map((c) => (
            <li key={c} className="rounded-full border border-navy/10 bg-white px-3.5 py-1.5 text-[0.82rem] font-medium text-navy/80">
              {c}
            </li>
          ))}
        </ul>
        <div className="mt-9">
          <Link
            href={`/products/${product.slug}`}
            className="group inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-[0.95rem] font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: product.accent }}
          >
            Explore {product.name}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className={`flex items-center justify-center p-8 sm:p-12 ${flip ? "lg:order-1" : ""}`}>
        <ProductVisual product={product} />
      </div>
    </article>
  );
}

/* ---------- Delivery process ---------- */

export function ProcessSteps({ light = false }: { light?: boolean }) {
  return (
    <ol className="relative grid gap-0 lg:grid-cols-6 lg:gap-6">
      <span
        aria-hidden="true"
        className={`absolute left-[1.15rem] top-3 bottom-3 w-px lg:left-0 lg:right-0 lg:top-[1.15rem] lg:bottom-auto lg:h-px lg:w-auto ${
          light ? "bg-white/15" : "bg-line"
        }`}
      />
      {site.process.map((p, i) => (
        <li key={p.step} className="relative pb-9 pl-14 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-14">
          <span
            className={`absolute left-0 top-0 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full border text-xs font-bold tabular-nums ${
              light ? "border-white/25 bg-navy text-cyan" : "border-line bg-white text-purple"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={`text-xl font-bold ${light ? "!text-white" : ""}`}>{p.step}</h3>
          <p className={`mt-2 text-[0.95rem] leading-relaxed ${light ? "text-white/65" : ""}`}>{p.text}</p>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Article card ---------- */

export function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col border-t-2 border-navy pt-6">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.78rem] font-semibold uppercase tracking-[0.12em]">
        <span className="text-purple">{article.category}</span>
        <span className="text-body/60">{article.readingMinutes} min read</span>
      </p>
      <h3 className={`mt-4 font-bold leading-snug ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
        <Link href={`/insights/${article.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-blue">
          {article.title}
        </Link>
      </h3>
      <p className="mt-3 leading-relaxed">{article.excerpt}</p>
      <p className="mt-auto pt-6 text-sm text-body/70">
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </p>
    </article>
  );
}

/* ---------- Service / industry detail helpers ---------- */

export function CheckList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="space-y-3 leading-relaxed">
      {items.map((i) => (
        <Bullet key={i} light={light}>
          {i}
        </Bullet>
      ))}
    </ul>
  );
}

export function EngagementOptions() {
  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
      {site.engagement.map((e) => (
        <div key={e.title} className="bg-white p-7">
          <h3 className="text-lg font-bold">{e.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed">{e.text}</p>
        </div>
      ))}
    </div>
  );
}

export { ButtonLink, TextLink };
