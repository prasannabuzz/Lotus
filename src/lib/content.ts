import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import siteJson from "../../content/site.json";
import servicesJson from "../../content/services.json";
import productsJson from "../../content/products.json";
import industriesJson from "../../content/industries.json";
import teamJson from "../../content/team.json";
import testimonialsJson from "../../content/testimonials.json";
import careersJson from "../../content/careers.json";
import workJson from "../../content/work.json";
import partnershipsJson from "../../content/partnerships.json";
import { DEFAULT_DESIGN, isDesignId, type DesignId } from "./designs";
import { DEFAULT_THEME, isThemeId, type ThemeId } from "./themes";

/* ---------- Types ---------- */

export type SocialLink = { label: string; href: string };

export type Site = {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  country: string;
  contact: {
    email: string | null;
    phone: string | null;
    whatsapp: string | null;
    address: string | null;
  };
  social: SocialLink[];
  nav: { label: string; href: string }[];
  pillars: { title: string; text: string }[];
  capabilities: { title: string; icon: string; text: string; points: string[] }[];
  differentiators: { title: string; icon: string; text: string }[];
  process: { step: string; text: string }[];
  engagement: { title: string; text: string }[];
  values: { title: string; text: string }[];
};

export type Service = {
  slug: string;
  title: string;
  footerLabel: string;
  icon: string;
  summary: string;
  benefit: string;
  /** The business problem this service answers, in a buyer's words. */
  problem: string;
  /** Outcome group: build, run or grow. */
  outcome: string;
  overview: string;
  items: string[];
  challenges: string[];
  technologies: string[];
  related: string[];
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  logo: string | null;
  accent: string;
  accentSoft: string;
  visual: string;
  url: string | null;
  description: string;
  summary: string;
  capabilities: string[];
  audiences: { title: string; text: string }[];
};

export type Industry = {
  slug: string;
  title: string;
  icon: string;
  summary: string;
  challenges: string[];
  opportunities: string[];
  note?: string;
};

export type TeamMember = { name: string; role?: string; bio?: string; photo?: string };
export type Testimonial = { quote: string; name: string; role: string; company: string };
export type Career = { title: string; type: string; location: string; summary: string; applyUrl?: string };
export type WorkItem = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  summary: string;
  services: string[];
  image?: string;
  url?: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  authorRole?: string;
  readingMinutes: number;
  html: string;
};

/* ---------- Structured collections (content/*.json) ---------- */

export const site = siteJson as Site;
export const services = servicesJson as Service[];
export const products = productsJson as Product[];
export const industries = industriesJson as Industry[];
export const team = teamJson as TeamMember[];
export const testimonials = testimonialsJson as Testimonial[];
export const careers = careersJson as Career[];
export const clientWork = workJson as WorkItem[];
export const partnerships = partnershipsJson as WorkItem[];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/* ---------- Brand assets (public/brand) ---------- */

/** Returns the public path of the first matching file in /public/brand, or null. */
export function brandAsset(basename: string): string | null {
  for (const ext of ["svg", "png", "webp", "jpg"]) {
    const file = path.join(process.cwd(), "public", "brand", `${basename}.${ext}`);
    if (fs.existsSync(file)) return `/brand/${basename}.${ext}`;
  }
  return null;
}

/* ---------- Team (content/team.json, photos in public/team) ---------- */

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Team members with their photo and initials resolved. A photo set in
 * team.json wins; otherwise a file in /public/team named after the person
 * (samudra-man-bajracharya.jpg) is picked up automatically.
 */
export function getTeam(): (TeamMember & { initials: string })[] {
  return team.map((m) => {
    const words = m.name.trim().split(/\s+/);
    let photo = m.photo || undefined;
    if (!photo) {
      const ext = ["jpg", "jpeg", "png", "webp"].find((e) => fs.existsSync(path.join(process.cwd(), "public", "team", `${slugify(m.name)}.${e}`)));
      if (ext) photo = `/team/${slugify(m.name)}.${ext}`;
    }
    return {
      ...m,
      role: m.role?.trim() || undefined,
      photo,
      initials: `${words[0][0]}${words.length > 1 ? words[words.length - 1][0] : ""}`.toUpperCase(),
    };
  });
}

/* ---------- Design in use (content/theme.json) ---------- */

/** The layout concept and colour theme in use. Read from disk so a change made on /designs shows without a restart. */
export function getActive(): { design: DesignId; theme: ThemeId } {
  let saved: { design?: unknown; theme?: unknown } = {};
  try {
    saved = JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", "theme.json"), "utf8"));
  } catch {}
  return {
    design: isDesignId(saved.design) ? saved.design : DEFAULT_DESIGN,
    theme: isThemeId(saved.theme) ? saved.theme : DEFAULT_THEME,
  };
}

/* ---------- Articles (content/insights/*.md) ---------- */

const insightsDir = path.join(process.cwd(), "content", "insights");

let articleCache: Article[] | null = null;

export function getArticles(): Article[] {
  if (articleCache && process.env.NODE_ENV === "production") return articleCache;
  const files = fs.existsSync(insightsDir)
    ? fs.readdirSync(insightsDir).filter((f) => f.endsWith(".md"))
    : [];
  const articles = files.map((file) => {
    const raw = fs.readFileSync(path.join(insightsDir, file), "utf8");
    const { data, content } = matter(raw);
    const words = content.split(/\s+/).filter(Boolean).length;
    return {
      slug: file.replace(/\.md$/, ""),
      title: String(data.title ?? ""),
      excerpt: String(data.excerpt ?? ""),
      category: String(data.category ?? "Insights"),
      date: String(data.date ?? ""),
      author: String(data.author ?? site.name),
      authorRole: data.authorRole ? String(data.authorRole) : undefined,
      readingMinutes: Math.max(1, Math.round(words / 220)),
      html: marked.parse(content, { async: false }) as string,
    } satisfies Article;
  });
  articles.sort((a, b) => (a.date < b.date ? 1 : -1));
  articleCache = articles;
  return articles;
}

export const getArticle = (slug: string) => getArticles().find((a) => a.slug === slug);

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}
