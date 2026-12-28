import { InsightsExplorer } from "@/components/insights-explorer";
import { CTASection, PageHero } from "@/components/ui";
import { formatDate, getArticles } from "@/lib/content";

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

export function InsightsPage() {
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
