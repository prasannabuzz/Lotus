import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ArticleCard } from "@/components/sections";
import { CTASection, JsonLd, PageHero } from "@/components/ui";
import { formatDate, getArticle, getArticles, site, siteUrl } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

// Every page here is fully prerendered per slug, so a shared instant shell adds nothing.
export const instant = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    ...pageMeta({ title: article.title, description: article.excerpt, path: `/insights/${slug}`, type: "article" }),
    authors: [{ name: article.author }],
  };
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const all = getArticles().filter((a) => a.slug !== article.slug);
  const related = [...all.filter((a) => a.category === article.category), ...all.filter((a) => a.category !== article.category)].slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        lead={article.excerpt}
        crumbs={[{ label: "Insights", href: "/insights" }, { label: article.category }]}
      />

      <article className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[16rem_minmax(0,44rem)] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <dl className="grid grid-cols-2 gap-6 border-t-2 border-navy pt-6 text-sm lg:grid-cols-1">
              <div>
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/50">Written by</dt>
                <dd className="mt-1 font-semibold text-navy">{article.author}</dd>
                {article.authorRole && <dd className="text-body">{article.authorRole}</dd>}
              </div>
              <div>
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy/50">Published</dt>
                <dd className="mt-1 font-semibold text-navy">
                  <time dateTime={article.date}>{formatDate(article.date)}</time>
                </dd>
                <dd className="text-body">{article.readingMinutes} min read</dd>
              </div>
            </dl>
            <Link href="/insights" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-navy">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All insights
            </Link>
          </aside>
          <div className="prose-lotus" dangerouslySetInnerHTML={{ __html: article.html }} />
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-mist py-16 sm:py-24">
          <div className="container-x">
            <h2 className="text-3xl font-bold">Related articles</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />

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
