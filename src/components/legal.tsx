import type { ReactNode } from "react";
import { PageHero } from "./ui";

export function LegalPage({ title, crumb, children }: { title: string; crumb: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} crumbs={[{ label: crumb }]} />
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <div className="prose-lotus max-w-3xl">{children}</div>
        </div>
      </section>
    </>
  );
}
