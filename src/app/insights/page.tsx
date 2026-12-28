import { InsightsExplorer } from "@/components/insights-explorer";
import { CTASection, PageHero } from "@/components/ui";
import { formatDate, getArticles } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Insights",
  description:
    "Articles and perspectives from Lotus Digital Technology on artificial intelligence, software engineering, digital transformation, automation, product development and travel technology.",
  path: "/insights",
});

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

export default function InsightsPage() {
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
      <PageHero
        eyebrow="Insights"
        title="Ideas, Insights & Perspectives."
        lead="Practical thinking on technology and the businesses it serves, from the team at Lotus."
        crumbs={[{ label: "Insights" }]}
      />
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <InsightsExplorer articles={articles} categories={categories} />
        </div>
      </section>
      <CTASection />
    </>
  );
}
