"use client";

import Link from "@/components/site-link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

export type ArticleSummary = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  dateLabel: string;
  date: string;
  readingMinutes: number;
};

const styles = {
  grid: { list: "mt-6 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3", item: "group relative flex h-full flex-col border-t-2 border-navy pt-6" },
  rows: { list: "mt-6 border-t-2 border-navy", item: "group relative flex max-w-3xl flex-col border-b border-line py-8" },
  cards: { list: "mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3", item: "group relative flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(16,26,58,0.35)]" },
};

export function InsightsExplorer({
  articles,
  categories,
  style = "grid",
}: {
  articles: ArticleSummary[];
  categories: string[];
  style?: keyof typeof styles;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (category === "All" || a.category === category) &&
        (!q || `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(q)),
    );
  }, [articles, query, category]);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const a of articles) map.set(a.category, (map.get(a.category) ?? 0) + 1);
    return map;
  }, [articles]);

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {["All", ...categories].map((c) => {
            const count = c === "All" ? articles.length : (counts.get(c) ?? 0);
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                disabled={count === 0}
                onClick={() => setCategory(c)}
                className={`rounded-md border px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-navy bg-navy text-white"
                    : count === 0
                      ? "cursor-not-allowed border-line text-body/40"
                      : "border-line text-navy hover:border-navy"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
        <label className="relative block w-full lg:w-80">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body/60" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles"
            className="w-full rounded-md border border-line bg-white py-3 pl-10 pr-4 text-navy placeholder:text-body/60 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/20"
          />
        </label>
      </div>

      <p className="mt-8 text-sm text-body/80" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "article" : "articles"}
      </p>

      {filtered.length > 0 ? (
        <ul className={styles[style].list}>
          {filtered.map((a) => (
            <li key={a.slug}>
              <article className={styles[style].item}>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.78rem] font-semibold uppercase tracking-[0.12em]">
                  <span className="text-purple">{a.category}</span>
                  <span className="text-body/60">{a.readingMinutes} min read</span>
                </p>
                <h2 className="mt-4 text-xl font-bold leading-snug">
                  <Link href={`/insights/${a.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-blue">
                    {a.title}
                  </Link>
                </h2>
                <p className="mt-3 leading-relaxed">{a.excerpt}</p>
                <p className="mt-auto pt-6 text-sm text-body/70">
                  <time dateTime={a.date}>{a.dateLabel}</time>
                </p>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-navy/20 p-10 text-center">
          <p className="font-display text-xl font-bold text-navy">No articles match your search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 font-semibold text-blue underline-offset-4 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
