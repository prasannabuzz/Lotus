import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { conceptSegment, designFromSegment, designs } from "@/lib/designs";
import { allPaths, resolveRoute } from "@/site/routes";

type Props = PageProps<"/[concept]/[[...path]]">;

// Every preview page is prerendered, so a shared instant shell adds nothing.
export const instant = false;

export function generateStaticParams() {
  return designs.flatMap((d) => allPaths().map((path) => ({ concept: conceptSegment(d.id), path })));
}

/** Previews carry the real page's title, but are kept out of search engines and point to the real address. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { concept, path = [] } = await params;
  const route = designFromSegment(concept) && resolveRoute(path);
  return route ? { ...route.meta, robots: { index: false, follow: false } } : {};
}

export default async function ConceptPage({ params }: Props) {
  const { concept, path = [] } = await params;
  const design = designFromSegment(concept);
  const route = design && resolveRoute(path);
  if (!design || !route) notFound();
  return route.render(design);
}
