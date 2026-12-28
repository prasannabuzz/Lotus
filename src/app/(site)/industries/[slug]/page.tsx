import { notFound } from "next/navigation";
import { getActive, industries } from "@/lib/content";
import { resolveRoute } from "@/site/routes";

// Every page here is fully prerendered per slug, so a shared instant shell adds nothing.
export const instant = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  return resolveRoute(["industries", slug])?.meta ?? {};
}

export default async function Page({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const route = resolveRoute(["industries", slug]);
  if (!route) notFound();
  return route.render(getActive().design);
}
