import { notFound } from "next/navigation";
import { getActive, products } from "@/lib/content";
import { resolveRoute } from "@/site/routes";

// Every page here is fully prerendered per slug, so a shared instant shell adds nothing.
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  return resolveRoute(["products", slug])?.meta ?? {};
}

export default async function Page({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const route = resolveRoute(["products", slug]);
  if (!route) notFound();
  return route.render(getActive().design);
}
