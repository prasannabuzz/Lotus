import type { Metadata } from "next";
import { DesignGallery } from "@/components/design-gallery";
import { getActive } from "@/lib/content";

export const metadata: Metadata = {
  title: "Website designs",
  description: "Internal page for previewing and choosing the website design.",
  robots: { index: false, follow: false },
};

export default function DesignsPage() {
  return (
    <section className="bg-white pb-24" style={{ paddingTop: "calc(var(--header-offset) + 4rem)" }}>
      <div className="container-x">
        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-purple">Internal · not linked from the site</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">Website designs</h1>
        <DesignGallery active={getActive()} canApply={process.env.NODE_ENV === "development"} />
      </div>
    </section>
  );
}
