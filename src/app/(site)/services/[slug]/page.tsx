import { notFound } from "next/navigation";
import { getActive, services } from "@/lib/content";
import { resolveRoute } from "@/site/routes";

// Every page here is fully prerendered per slug, so a shared instant shell adds nothing.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  return resolveRoute(["services", slug])?.meta ?? {};
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const route = resolveRoute(["services", slug]);
  if (!route) notFound();
  return route.render(getActive().design);
}
