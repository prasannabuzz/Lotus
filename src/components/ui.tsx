import Link from "@/components/site-link";
import {
  ArrowRight,
  Braces,
  BrainCircuit,
  Briefcase,
  CloudCog,
  Compass,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Lightbulb,
  Megaphone,
  MonitorSmartphone,
  Plane,
  Rocket,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

/* ---------- Icons (referenced by name from content files) ---------- */

const icons: Record<string, LucideIcon> = {
  Braces,
  BrainCircuit,
  Briefcase,
  CloudCog,
  Compass,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Lightbulb,
  Megaphone,
  MonitorSmartphone,
  Plane,
  Rocket,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Truck,
  Users,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = icons[name] ?? Sparkles;
  return <Cmp className={className} strokeWidth={1.6} aria-hidden="true" />;
}

/* ---------- Buttons ---------- */

type Variant = "primary" | "outline" | "light" | "outlineLight";

const variants: Record<Variant, string> = {
  primary: "btn-primary bg-blue text-white hover:bg-navy",
  outline: "btn-outline border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white",
  light: "bg-white text-navy hover:bg-cyan hover:text-deep",
  outlineLight: "border border-white/30 text-white hover:border-white hover:bg-white hover:text-navy",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`btn group inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-[0.95rem] font-semibold transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
      )}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  light = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-[0.95rem] font-semibold ${
        light ? "text-white hover:text-cyan" : "text-blue hover:text-navy"
      } transition-colors ${className}`}
    >
      <span className="border-b border-current/30 pb-0.5 group-hover:border-current">{children}</span>
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

/* ---------- Section primitives ---------- */

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] ${
        light ? "text-cyan" : "text-purple"
      }`}
    >
      <span aria-hidden="true" className="inline-block h-2 w-2 bg-brand-gradient" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  light = false,
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <Tag
        className={`mt-4 text-[2rem] font-bold leading-[1.12] sm:text-[2.6rem] lg:text-[3rem] ${
          light ? "!text-white" : ""
        }`}
      >
        {title}
      </Tag>
      {lead && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/70" : "text-body"}`}>{lead}</p>
      )}
    </div>
  );
}

/* ---------- Inner page hero ---------- */

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-deep pt-36 pb-20 sm:pt-44 sm:pb-24">
      <div aria-hidden="true" className="absolute inset-0 grid-lines" />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-purple/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-40 bottom-[-18rem] h-[30rem] w-[30rem] rounded-full bg-blue/25 blur-[120px]"
      />
      <div className="container-x relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/55">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {c.href ? (
                    <Link href={c.href} className="hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white/85">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-[2.4rem] font-bold leading-[1.08] !text-white sm:text-[3.4rem] lg:text-[4rem]">
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">{lead}</p>}
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

/* ---------- Closing call to action ---------- */

export function CTASection({
  title = "Have an Idea? Let's Build Something Meaningful.",
  text = "Whether you're planning a new digital product, modernizing your business systems or exploring AI opportunities, our team is ready to help.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div aria-hidden="true" className="absolute inset-0 grid-lines" />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(ellipse_at_80%_50%,color-mix(in_srgb,var(--color-purple)_45%,transparent),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-2/3 bg-[radial-gradient(ellipse_at_10%_100%,color-mix(in_srgb,var(--color-blue)_40%,transparent),transparent_60%)]"
      />
      <div className="container-x relative py-20 sm:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Eyebrow light>Start a conversation</Eyebrow>
            <h2 className="mt-5 max-w-3xl text-[2.1rem] font-bold leading-[1.1] !text-white sm:text-[3rem] lg:text-[3.5rem]">
              {title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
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
}

/* ---------- Misc ---------- */

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Bullet({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-brand-gradient" />
      <span className={light ? "text-white/75" : ""}>{children}</span>
    </li>
  );
}
