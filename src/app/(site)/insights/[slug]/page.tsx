import { notFound } from "next/navigation";
import { getActive, getArticles } from "@/lib/content";
import { resolveRoute } from "@/site/routes";

// Every page here is fully prerendered per slug, so a shared instant shell adds nothing.
export const instant = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  return resolveRoute(["insights", slug])?.meta ?? {};
}

export default async function Page({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const route = resolveRoute(["insights", slug]);
  if (!route) notFound();
  return route.render(getActive().design);
}
