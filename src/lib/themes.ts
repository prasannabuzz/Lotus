/**
 * Design themes. Design A is the default. The colours, type and shapes for
 * each theme live in src/app/themes.css; the theme in use is stored in
 * content/theme.json and can be changed from the /designs page.
 */
export const themes = [
  {
    id: "a",
    name: "Lotus Night",
    idea: "Deep navy surfaces with the logo's blue-to-purple gradient, a fine grid and rounded panels.",
    good: "Closest to the logo. Feels modern and product-led, and the gradient ties every page to the brand.",
    cost: "Blue and purple on navy is a familiar look among technology companies.",
    type: "Plus Jakarta Sans with Inter",
    swatches: ["#0B1430", "#101A3A", "#1769E0", "#12BFE0", "#8429D8", "#F7F9FC"],
  },
  {
    id: "b",
    name: "Graphite",
    idea: "Near-black surfaces, one teal accent, square corners and tighter headings. Engineering-led and precise.",
    good: "Sharp and confident. Reads as a serious software engineering firm and gives screenshots and diagrams room.",
    cost: "Furthest from the logo's purple, so the logo carries the brand colour on its own.",
    type: "Manrope with Inter",
    swatches: ["#090B10", "#12161F", "#1F6FEB", "#19D3C5", "#0B7F78", "#F4F5F7"],
  },
  {
    id: "c",
    name: "Violet Bloom",
    idea: "The logo's purple leads. Deep violet surfaces, pill-shaped buttons and softer, rounder panels.",
    good: "Distinctive and warm. Stands apart from the blue used by most technology companies.",
    cost: "More expressive, so it may feel less conservative to enterprise and financial buyers.",
    type: "Sora with Inter",
    swatches: ["#130B2E", "#1D1245", "#6D3DF0", "#4FD8F5", "#B02BD9", "#F8F6FD"],
  },
  {
    id: "d",
    name: "Boardroom",
    idea: "A consulting look. Serif headings, slate-blue surfaces, warm paper backgrounds and a single blue accent.",
    good: "Calm and credible. Suits consulting, advisory work and established enterprise clients.",
    cost: "Less of a product or AI feel, and the serif is a step away from the logo's lettering.",
    type: "Fraunces with Inter",
    swatches: ["#0D1B2E", "#14263F", "#1A5FCC", "#7CC4F0", "#1A5FCC", "#F6F4EF"],
  },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

export const DEFAULT_THEME: ThemeId = "a";

export const isThemeId = (value: unknown): value is ThemeId =>
  typeof value === "string" && themes.some((t) => t.id === value);

/** Per-tab storage key for the theme being previewed. */
export const PREVIEW_KEY = "lotus-preview-theme";
