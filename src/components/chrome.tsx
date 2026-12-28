import type { CSSProperties, ReactNode } from "react";
import { brandAsset, site } from "@/lib/content";
import type { DesignId } from "@/lib/designs";
import { Footer } from "./footer";
import { Header } from "./header";

/** Space a page must leave at the top for a header that floats over it. */
const headerOffset: Record<DesignId, string> = { "1": "4.5rem", "2": "0rem", "3": "5.5rem", "4": "0rem", "5": "5.5rem", "6": "0rem", "7": "0rem", "8": "0rem", "9": "0rem", "10": "0rem", "11": "0rem", "12": "0rem" };

/** Header, main area and footer for a layout concept. */
export function Chrome({ design, children }: { design: DesignId; children: ReactNode }) {
  const logoSrc = brandAsset("logo-mark");
  const logoLightSrc = brandAsset("logo-mark-light");
  return (
    <div data-design={design} className="flex min-h-screen flex-col" style={{ "--header-offset": headerOffset[design] } as CSSProperties}>
      <Header design={design} nav={site.nav} tagline={site.tagline} logoSrc={logoSrc} logoLightSrc={logoLightSrc} />
      {/* Concept 9 has its menu down the left side on wide screens. */}
      <div className={`flex flex-1 flex-col ${design === "9" ? "xl:pl-64" : ""}`}>
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer design={design} logoSrc={logoSrc} logoLightSrc={logoLightSrc} />
      </div>
    </div>
  );
}
