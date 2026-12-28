import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getArticle, getArticles, getIndustry, getProduct, getService, industries, products, services, site } from "@/lib/content";
import type { DesignId } from "@/lib/designs";
import { pageMeta } from "@/lib/seo";
import * as classicAbout from "./classic/about";
import * as classicArticle from "./classic/article";
import * as classicCareers from "./classic/careers";
import * as classicContact from "./classic/contact";
import * as classicHome from "./classic/home";
import * as classicIndustries from "./classic/industries";
import * as classicIndustry from "./classic/industry";
import * as classicInsights from "./classic/insights";
import * as classicPrivacy from "./classic/privacy";
import * as classicProduct from "./classic/product";
import * as classicProducts from "./classic/products";
import * as classicService from "./classic/service";
import * as classicServices from "./classic/services";
import * as classicTerms from "./classic/terms";
import * as classicWork from "./classic/work";
import type { Kit } from "./kit";
import { kits } from "./kits";
import * as pages from "./pages";

export type Route = { meta: Metadata; render: (design: DesignId) => ReactNode };

/** Picks the concept's own page: a kit-built page, or Concept 1's hand-built one. */
const page = (classic: () => ReactNode, kit: (k: Kit) => ReactNode) => (design: DesignId) => {
  const k = kits[design];
  return k ? kit(k) : classic();
};

/**
 * Every page of the site, by path. Used by the normal routes (which render the
 * concept in use) and by the /concept-N preview routes (which render concept N).
 */
export function resolveRoute(path: string[]): Route | null | undefined {
  const [section, slug, ...rest] = path;
  if (rest.length > 0) return null;

  if (!section) {
    return { meta: {}, render: page(() => <classicHome.HomePage />, (k) => <k.Home />) };
  }

  if (slug) {
    switch (section) {
      case "services": {
        const s = getService(slug);
        return s && {
          meta: pageMeta({ title: s.title, description: s.summary, path: `/services/${slug}` }),
          render: page(() => <classicService.ServicePage slug={slug} />, (k) => <pages.ServicePage k={k} slug={slug} />),
        };
      }
      case "products": {
        const p = getProduct(slug);
        return p && {
          meta: pageMeta({ title: `${p.name}: ${p.category}`, description: p.description, path: `/products/${slug}` }),
          render: page(() => <classicProduct.ProductPage slug={slug} />, (k) => <pages.ProductPage k={k} slug={slug} />),
        };
      }
      case "industries": {
        const i = getIndustry(slug);
        return i && {
          meta: pageMeta({ title: `Technology Solutions for ${i.title}`, description: i.summary, path: `/industries/${slug}` }),
          render: page(() => <classicIndustry.IndustryPage slug={slug} />, (k) => <pages.IndustryPage k={k} slug={slug} />),
        };
      }
      case "insights": {
        const a = getArticle(slug);
        return a && {
          meta: {
            ...pageMeta({ title: a.title, description: a.excerpt, path: `/insights/${slug}`, type: "article" }),
            authors: [{ name: a.author }],
          },
          render: page(() => <classicArticle.ArticlePage slug={slug} />, (k) => <pages.ArticlePage k={k} slug={slug} />),
        };
      }
      default:
        return null;
    }
  }

  switch (section) {
    case "about":
      return {
        meta: pageMeta({
          title: "About Us",
          description: "Lotus Digital Technology combines software engineering, AI and business understanding to deliver technology services and build its own digital products from Nepal.",
          path: "/about",
        }),
        render: page(() => <classicAbout.AboutPage />, (k) => <pages.AboutPage k={k} />),
      };
    case "services":
      return {
        meta: pageMeta({
          title: "Services",
          description: "Custom software development, AI and automation, web design and development, digital marketing, technology consulting, and cloud and DevOps services from Lotus Digital Technology.",
          path: "/services",
        }),
        render: page(() => <classicServices.ServicesPage />, (k) => <pages.ServicesPage k={k} />),
      };
    case "products":
      return {
        meta: pageMeta({
          title: "Products",
          description: "Digital products conceived, built and operated by Lotus Digital Technology, including YatraHyve, a travel technology platform, and Simrayu, an eSIM and global connectivity platform.",
          path: "/products",
        }),
        render: page(() => <classicProducts.ProductsPage />, (k) => <pages.ProductsPage k={k} />),
      };
    case "industries":
      return {
        meta: pageMeta({
          title: "Industries",
          description: "Technology opportunities across travel and tourism, healthcare, education, retail and e-commerce, financial services, logistics, professional services and startups.",
          path: "/industries",
        }),
        render: page(() => <classicIndustries.IndustriesPage />, (k) => <pages.IndustriesPage k={k} />),
      };
    case "work":
      return {
        meta: pageMeta({
          title: "Our Work",
          description: "Digital platforms designed and built by Lotus Digital Technology, including our own products YatraHyve and Simrayu.",
          path: "/work",
        }),
        render: page(() => <classicWork.WorkPage />, (k) => <pages.WorkPage k={k} />),
      };
    case "insights":
      return {
        meta: pageMeta({
          title: "Insights",
          description: "Articles and perspectives from Lotus Digital Technology on artificial intelligence, software engineering, digital transformation, automation, product development and travel technology.",
          path: "/insights",
        }),
        render: page(() => <classicInsights.InsightsPage />, (k) => <pages.InsightsPage k={k} />),
      };
    case "contact":
      return {
        meta: pageMeta({
          title: "Contact Us",
          description: "Tell Lotus Digital Technology about your project. Talk to our team about software development, AI and automation, digital marketing or technology consulting.",
          path: "/contact",
        }),
        render: page(() => <classicContact.ContactPage />, (k) => <pages.ContactPage k={k} />),
      };
    case "careers":
      return {
        meta: pageMeta({
          title: "Careers",
          description: "Work with Lotus Digital Technology on client solutions and our own digital products.",
          path: "/careers",
        }),
        render: page(() => <classicCareers.CareersPage />, (k) => <pages.CareersPage k={k} />),
      };
    case "privacy":
      return {
        meta: pageMeta({
          title: "Privacy Policy",
          description: `How ${site.legalName} collects, uses and protects information submitted through this website.`,
          path: "/privacy",
        }),
        render: page(
          () => <classicPrivacy.PrivacyPage />,
          (k) => (
            <pages.LegalPage k={k} title={classicPrivacy.privacyTitle}>
              <classicPrivacy.PrivacyBody />
            </pages.LegalPage>
          ),
        ),
      };
    case "terms":
      return {
        meta: pageMeta({
          title: "Terms & Conditions",
          description: `Terms governing the use of the ${site.legalName} website.`,
          path: "/terms",
        }),
        render: page(
          () => <classicTerms.TermsPage />,
          (k) => (
            <pages.LegalPage k={k} title={classicTerms.termsTitle}>
              <classicTerms.TermsBody />
            </pages.LegalPage>
          ),
        ),
      };
    default:
      return null;
  }
}

/** Every path the site serves, as segment lists. */
export function allPaths(): string[][] {
  return [
    [],
    ...["about", "services", "products", "industries", "work", "insights", "contact", "careers", "privacy", "terms"].map((s) => [s]),
    ...services.map((s) => ["services", s.slug]),
    ...products.map((p) => ["products", p.slug]),
    ...industries.map((i) => ["industries", i.slug]),
    ...getArticles().map((a) => ["insights", a.slug]),
  ];
}
