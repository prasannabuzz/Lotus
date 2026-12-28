import { notFound } from "next/navigation";
import { Chrome } from "@/components/chrome";
import { designFromSegment } from "@/lib/designs";

/** Preview addresses such as /concept-2/services: the whole site in one layout concept. */
export default async function ConceptLayout({ children, params }: LayoutProps<"/[concept]">) {
  const design = designFromSegment((await params).concept);
  if (!design) notFound();
  return <Chrome design={design}>{children}</Chrome>;
}
