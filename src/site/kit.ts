import type { ComponentType, ReactNode } from "react";
import type { Article, Industry, Product, Service } from "@/lib/content";

export type Crumb = { label: string; href?: string };
export type Feature = { title: string; text: string; icon?: string };
export type Panel = { label: string; title: string; points: string[] };

/**
 * A layout concept's building blocks. The pages in src/site/pages.tsx are
 * written once against this interface; each concept in src/site/kits
 * supplies its own version of every block, plus its own homepage.
 */
export type Kit = {
  /** The concept's homepage, composed freely. */
  Home: ComponentType;

  /** Opening band of an inner page. */
  PageHero: ComponentType<{ eyebrow: string; title: ReactNode; lead?: ReactNode; crumbs?: Crumb[]; children?: ReactNode }>;
  /** A page section with the concept's spacing and background. */
  Section: ComponentType<{ tone?: "plain" | "soft" | "dark"; id?: string; children: ReactNode }>;
  /** Section heading, with an optional link beside it. */
  Heading: ComponentType<{ eyebrow?: string; title: ReactNode; lead?: ReactNode; dark?: boolean; action?: { href: string; label: string } }>;
  /** Introductory copy: a heading with paragraphs and an optional link. */
  Intro: ComponentType<{ eyebrow: string; title: string; paragraphs: ReactNode[]; link?: { href: string; label: string } }>;

  ServiceList: ComponentType<{ items: Service[] }>;
  ProductShowcase: ComponentType<{ items: Product[] }>;
  IndustryList: ComponentType<{ items: Industry[] }>;
  Process: ComponentType<{ dark?: boolean }>;
  FeatureGrid: ComponentType<{ items: Feature[]; dark?: boolean }>;
  /** Side-by-side lists, e.g. challenges and opportunities. */
  Panels: ComponentType<{ items: Panel[] }>;
  /** Short items shown as a numbered grid, e.g. what a service delivers. */
  NumberedGrid: ComponentType<{ items: string[]; accent?: string }>;
  ArticleList: ComponentType<{ articles: Article[] }>;
  CTA: ComponentType<{ title?: string; text?: string }>;

  /** Class names for small shared parts. */
  card: string;
  chip: string;
  /** Article pages: meta beside the text, or above a centred column. */
  articleLayout: "sidebar" | "centered";
  /** Card style used by the Insights search page. */
  insightsStyle: "grid" | "rows" | "cards";
};

export const ctaDefaults = {
  title: "Have an Idea? Let's Build Something Meaningful.",
  text: "Whether you're planning a new digital product, modernizing your business systems or exploring AI opportunities, our team is ready to help.",
};

export type { ReactNode };
