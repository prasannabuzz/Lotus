import Link from "@/components/site-link";
import { site } from "@/lib/content";
import type { Crumb } from "../kit";

export const num = (i: number) => String(i + 1).padStart(2, "0");
export const plain = (text: string) => text.replace(/\.$/, "");

/** Wording shared by every concept's homepage, so the message stays the same while the layout changes. */
export const copy = {
  eyebrow: "Software · AI · Digital Transformation",
  headline: "Technology That Moves Businesses",
  headlineEnd: "Forward.",
  lead: "We design, develop and deliver intelligent digital solutions that help businesses innovate, operate smarter and grow with confidence.",
  primary: "Let's Discuss Your Project",
  secondary: "Explore Our Capabilities",
  intro: {
    eyebrow: "Who we are",
    title: "Turning Business Challenges Into Digital Opportunities.",
    paragraphs: [
      `${site.legalName} is a technology company based in Nepal, working with businesses at home and internationally. We bring software engineering, artificial intelligence, automation and a clear understanding of how businesses operate into one team.`,
      "That combination matters. Technology only creates value when it shortens a process, opens a new channel, improves a customer experience or helps people make better decisions. We start from those outcomes and work back to the right solution.",
      "We also build and operate our own digital products, so the advice we give clients is grounded in the realities of running software in the real world.",
    ],
    link: { href: "/about", label: "More about Lotus" },
  },
  capabilities: {
    eyebrow: "Core capabilities",
    title: "Technology Built to Solve Real Business Challenges.",
    lead: "Four connected areas of expertise. Most engagements draw on more than one.",
  },
  services: {
    eyebrow: "Services",
    title: "Technology Solutions Built Around Your Business.",
    lead: "Six service lines, delivered individually or combined into a single engagement.",
    action: { href: "/services", label: "Explore Our Services" },
  },
  why: {
    eyebrow: "Why Lotus",
    title: "More Than a Development Company. Your Technology Partner.",
    lead: "What you can expect when you work with us.",
  },
  products: {
    eyebrow: "Our products",
    title: "Building Digital Products That Create Real-World Value.",
    lead: "At Lotus, we don't just build technology for clients. We also conceptualize, develop and operate our own digital products designed to solve real-world problems.",
    action: { href: "/products", label: "Explore Our Products" },
  },
  industries: {
    eyebrow: "Industries",
    title: "Technology for Businesses Across Industries.",
    lead: "Every sector has its own pressures. These are the areas where we see technology making a practical difference.",
    action: { href: "/industries", label: "All Industries" },
  },
  approach: {
    eyebrow: "Our approach",
    title: "From Idea to Implementation.",
    lead: "A clear delivery method, so you always know what is happening now and what comes next.",
  },
  work: {
    eyebrow: "Our work",
    title: "Ideas Into Working Digital Solutions.",
    lead: "Our portfolio begins with the platforms we have conceived and built ourselves.",
    action: { href: "/work", label: "View Our Work" },
    role: "concept, design, engineering and operation",
  },
  insights: {
    eyebrow: "Insights",
    title: "Ideas, Insights & Perspectives.",
    lead: "Practical thinking on AI, software engineering, automation and digital products.",
    action: { href: "/insights", label: "All Insights" },
  },
};

export function Crumbs({ items, dark = false, center = false }: { items: Crumb[]; dark?: boolean; center?: boolean }) {
  const hover = dark ? "hover:text-white" : "hover:text-navy";
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${dark ? "text-white/55" : "text-body/80"}`}>
      <ol className={`flex flex-wrap items-center gap-2 ${center ? "justify-center" : ""}`}>
        <li>
          <Link href="/" className={hover}>
            Home
          </Link>
        </li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {c.href ? (
              <Link href={c.href} className={hover}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white/85" : "text-navy"}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Headline size steps down for long titles such as article headlines. */
export const isLong = (title: unknown) => typeof title === "string" && title.length > 38;

/**
 * Two-tone headline: for a title of two sentences ("Six Service Lines. One
 * Accountable Team."), the second sentence takes the accent class.
 */
export function twoTone(title: unknown, accent: string) {
  if (typeof title !== "string") return title as React.ReactNode;
  const cut = title.indexOf(". ");
  if (cut < 0) return title;
  return (
    <>
      {title.slice(0, cut + 1)} <span className={accent}>{title.slice(cut + 2)}</span>
    </>
  );
}
