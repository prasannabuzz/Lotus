import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, Orbitron, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/ui";
import { brandAsset, site, siteUrl } from "@/lib/content";
import { organizationSchema } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  const logoSrc = brandAsset("logo-mark");
  const logoLightSrc = brandAsset("logo-mark-light");

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${logoFont.variable} ${logoSubFont.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <Header nav={site.nav} logoSrc={logoSrc} logoLightSrc={logoLightSrc} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer logoSrc={logoSrc} logoLightSrc={logoLightSrc} />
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
