import type { Metadata, Viewport } from "next";
import { Archivo, Fraunces, Inter, Manrope, Montserrat, Orbitron, Plus_Jakarta_Sans, Sora, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { ThemeBar } from "@/components/theme-bar";
import { JsonLd } from "@/components/ui";
import { getActive, site, siteUrl } from "@/lib/content";
import { PREVIEW_KEY, themeCss } from "@/lib/themes";
import { organizationSchema } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
// Heading faces for the alternative designs (src/app/themes.css). Not preloaded: only the design in use downloads its font.
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap", preload: false });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap", preload: false });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap", preload: false });
const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"], display: "swap", preload: false });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap", preload: false });
// Logo lettering only.
const logoFont = Orbitron({ variable: "--font-orbitron", subsets: ["latin"], weight: ["800"], display: "swap" });
const logoSubFont = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], weight: ["600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | Software, AI & Digital Transformation Company in Nepal`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} | Technology That Moves Businesses Forward`,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0B1430" };

const gaId = process.env.NEXT_PUBLIC_GA_ID;

// Runs before paint. "?theme=b" starts a design preview for this tab and "?theme=off" ends it.
// Thumbnails on /designs pass "embed=1" so they never change the tab's own preview.
const previewScript = `(function(){try{var q=new URLSearchParams(location.search),p=q.get("theme"),k="${PREVIEW_KEY}",e=q.get("embed")||window.self!==window.top,t=null;if(e){t=p}else{if(p==="off")sessionStorage.removeItem(k);else if(p)sessionStorage.setItem(k,p);t=sessionStorage.getItem(k)}if(t&&/^[a-z]$/.test(t)){var h=document.documentElement;h.dataset.instant="1";h.dataset.theme=t;setTimeout(function(){delete h.dataset.instant},80)}if(e)document.documentElement.dataset.embed="1"}catch(_){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { design, theme } = getActive();

  return (
    <html
      lang="en"
      data-theme={theme}
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} ${manrope.variable} ${sora.variable} ${fraunces.variable} ${grotesk.variable} ${archivo.variable} ${logoFont.variable} ${logoSubFont.variable} antialiased`}
    >
      <head>
        {/* Colour themes for every layout concept, generated from src/lib/themes.ts */}
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
      </head>
      <body>
        <Script id="design-preview" strategy="beforeInteractive">
          {previewScript}
        </Script>
        {children}
        <ThemeBar design={design} theme={theme} />
        <JsonLd data={organizationSchema()} />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
