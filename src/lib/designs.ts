/**
 * Layout concepts. Each has its own header, footer and page layouts; all share
 * the content in /content. Concept 1 is the default. The concept in use is
 * stored in content/theme.json and chosen on the /designs page.
 * Colour themes (src/lib/themes.ts) apply on top of any concept.
 */
export const designs = [
  {
    id: "1",
    name: "Signature",
    idea: "A dark hero with the lotus illustration, numbered service rows and large product panels.",
    good: "Closest to the logo and the most visual. Shows technology and products with equal weight.",
    cost: "Dark, gradient-led heroes are common among technology companies.",
  },
  {
    id: "2",
    name: "Editorial",
    idea: "Light and type-led. Large headlines on white, thin rules, services as a two-column index and no illustration.",
    good: "Calm, confident and fast to read. Lets the words carry the positioning and feels like an established firm.",
    cost: "Less visual drama. Relies on strong copy, and the products get less of a stage.",
  },
  {
    id: "3",
    name: "Showcase",
    idea: "Product-led. A floating menu, a hero that puts YatraHyve and Simrayu up front, and services in a tile grid.",
    good: "Energetic and modern. Makes it obvious at once that Lotus builds and owns products.",
    cost: "Products compete with services for attention, which matters more as the portfolio grows.",
  },
  {
    id: "4",
    name: "Advisory",
    idea: "Problem-led. The hero asks what you are trying to solve, services are grouped by outcome and the delivery process is the centrepiece.",
    good: "Speaks to buyers in their own terms and guides them to the right service. Suits consulting-led sales.",
    cost: "More structured and text-heavy, with a less distinctive visual identity.",
  },
  {
    id: "5",
    name: "Strategy",
    idea: "Consulting-led, drawn from Aerion. A floating white menu over a dark hero, two-tone headings, pill buttons, split panels and the delivery process as a connected timeline.",
    good: "Business-first and reassuring. Leads with the challenges buyers recognise before it talks about technology.",
    cost: "The reference relies on photography of people at work; without real photos the hero uses the lotus illustration instead.",
  },
  {
    id: "6",
    name: "Blueprint",
    idea: "Technical and exact, drawn from Devfinity. Grid-paper backgrounds, a framed hero, content in ruled cells with hatched fillers, monospace labels and one accent colour.",
    good: "Looks engineered. Very structured, quick to scan and distinctive among agency sites.",
    cost: "Cooler and more austere. Less warmth for marketing-led buyers.",
  },
  {
    id: "7",
    name: "Partner",
    idea: "Warm and confident, drawn from EB Pearls. A centred hero on cream, dark pill buttons, a row of capabilities and numbered service cards that each end in a clear button.",
    good: "Friendly and conversion-minded. Every service card has its own call to action.",
    cost: "The reference leans on statistics, awards and client logos, which are left out until Lotus has real ones to show.",
  },
  {
    id: "8",
    name: "System",
    idea: "AI-forward, drawn from Maitri. A soft colour wash, a centred pill menu, monospace tags, heavy two-tone headlines and a live-looking diagram of how Lotus fits together.",
    good: "Feels current and product-minded. The diagram explains the company at a glance.",
    cost: "The most stylised of the set, so it may date faster than the calmer concepts.",
  },
  {
    id: "9",
    name: "Atlas",
    idea: "The menu runs down the left side and stays put, like an application. Content reads as lists, tables and window-style panels in a single left-aligned column.",
    good: "Very easy to navigate and scales well as services, products and articles are added.",
    cost: "Feels more like a product or documentation site than a marketing site, with less visual impact above the fold.",
  },
  {
    id: "10",
    name: "Bold",
    idea: "Thick outlines, hard offset shadows, flat colour blocks and uppercase headlines. Loud, graphic and a little playful.",
    good: "Impossible to mistake for another technology company. Strong personality and very clear buttons.",
    cost: "The least corporate of the set. May feel too informal for enterprise, financial or public-sector buyers.",
  },
  {
    id: "11",
    name: "Narrative",
    idea: "The site reads as a story. Each section is a numbered chapter marked on a line that runs down the page, in a narrow, centred reading column.",
    good: "Guides a visitor through the argument in order and gives long copy room to breathe.",
    cost: "Slower to scan for a visitor who wants one specific thing, and needs well-written copy to work.",
  },
  {
    id: "12",
    name: "Aurora",
    idea: "Dark on every page, not only the hero. Soft glowing colour behind translucent glass panels, with light text throughout.",
    good: "Striking and modern, and the logo's blues and purples glow against it. Suits an AI and product-led image.",
    cost: "Long passages of text are harder to read on dark backgrounds, and product colours have less contrast.",
  },
] as const;

export type DesignId = (typeof designs)[number]["id"];

export const DEFAULT_DESIGN: DesignId = "1";

export const isDesignId = (value: unknown): value is DesignId =>
  typeof value === "string" && designs.some((d) => d.id === value);

/** Preview addresses look like /concept-2/services. */
export const conceptSegment = (id: DesignId) => `concept-${id}`;
export const conceptPattern = /^\/concept-(\d+)(?=\/|$)/;
export const designFromSegment = (segment: string): DesignId | null => {
  const id = segment.replace(/^concept-/, "");
  return segment.startsWith("concept-") && isDesignId(id) ? id : null;
};
