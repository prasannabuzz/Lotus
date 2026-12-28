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
] as const;

export type DesignId = (typeof designs)[number]["id"];

export const DEFAULT_DESIGN: DesignId = "1";

export const isDesignId = (value: unknown): value is DesignId =>
  typeof value === "string" && designs.some((d) => d.id === value);

/** Preview addresses look like /concept-2/services. */
export const conceptSegment = (id: DesignId) => `concept-${id}`;
export const conceptPattern = /^\/concept-([1-9])(?=\/|$)/;
export const designFromSegment = (segment: string): DesignId | null => {
  const id = segment.replace(/^concept-/, "");
  return segment.startsWith("concept-") && isDesignId(id) ? id : null;
};
