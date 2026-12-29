/**
 * Colour themes. Every layout concept has its own set of four (A to D),
 * chosen to suit it. A theme sets the colour palette, the heading typeface
 * and the corner shapes. Theme A is always the Lotus logo colours in the
 * concept's own shapes.
 *
 * This file is the single source: the root layout turns it into CSS
 * (themeCss), and the /designs page and preview bar read names from it.
 * The theme in use is stored in content/theme.json.
 */
import { designs, type DesignId } from "./designs";

/* ---------- Palettes ---------- */

type Palette = {
  /** Darkest surface */
  deep: string;
  /** Dark surface, and the colour of headings and "ink" */
  navy: string;
  /** Primary: buttons and links. White text must read on it. */
  blue: string;
  /** Accent used on dark surfaces */
  cyan: string;
  /** Secondary: labels on light surfaces, and the end of gradients */
  purple: string;
  /** Tinted light background */
  mist: string;
  /** Body text */
  body: string;
  /** Rules and borders */
  line: string;
};

const palettes = {
  lotus: { deep: "#0b1430", navy: "#101a3a", blue: "#1769e0", cyan: "#12bfe0", purple: "#8429d8", mist: "#f7f9fc", body: "#526078", line: "#e1e7f0" },
  graphite: { deep: "#090b10", navy: "#12161f", blue: "#1f6feb", cyan: "#19d3c5", purple: "#0b7f78", mist: "#f4f5f7", body: "#4a5261", line: "#dfe2e8" },
  violet: { deep: "#130b2e", navy: "#1d1245", blue: "#6d3df0", cyan: "#4fd8f5", purple: "#b02bd9", mist: "#f8f6fd", body: "#5a5672", line: "#e6e0f3" },
  slate: { deep: "#0d1b2e", navy: "#14263f", blue: "#1a5fcc", cyan: "#7cc4f0", purple: "#1a5fcc", mist: "#f6f4ef", body: "#4e5866", line: "#e2ded5" },
  forest: { deep: "#08201a", navy: "#0f2e26", blue: "#0b7d55", cyan: "#5fe0b0", purple: "#1d6f8f", mist: "#f3f7f4", body: "#4c5a54", line: "#dde6e0" },
  ember: { deep: "#1f0f0a", navy: "#2b1610", blue: "#c2410c", cyan: "#ffb454", purple: "#a8320a", mist: "#fbf6f1", body: "#5e5148", line: "#ece2d8" },
  ocean: { deep: "#04202b", navy: "#0a2e3d", blue: "#0b7a9e", cyan: "#5fd6ec", purple: "#0e6f8f", mist: "#f1f7f9", body: "#48606a", line: "#d9e6ea" },
  mono: { deep: "#0a0a0a", navy: "#171717", blue: "#262626", cyan: "#a8a29e", purple: "#525252", mist: "#f5f5f4", body: "#57534e", line: "#e7e5e4" },
  rose: { deep: "#2a0a1e", navy: "#3a1029", blue: "#c2185b", cyan: "#ff9ec4", purple: "#9c1458", mist: "#fdf5f8", body: "#5f4d55", line: "#f0dde5" },
  indigo: { deep: "#0f1030", navy: "#1a1c4a", blue: "#3b3fd8", cyan: "#f5c84b", purple: "#5a2fc2", mist: "#f7f7fc", body: "#50537a", line: "#e3e4f2" },
  sand: { deep: "#1c1a17", navy: "#2a2723", blue: "#8a5a1c", cyan: "#e8c48a", purple: "#7a4a12", mist: "#f8f5ef", body: "#5c564d", line: "#e8e1d3" },
} satisfies Record<string, Palette>;

const paletteLabels: Record<keyof typeof palettes, string> = {
  lotus: "the logo's navy, blue, cyan and purple",
  graphite: "near-black with a teal accent",
  violet: "deep violet with magenta and sky accents",
  slate: "slate blue on warm paper with a single blue accent",
  forest: "deep green with a mint accent",
  ember: "warm brown-black with burnt orange and amber",
  ocean: "deep teal with an aqua accent",
  mono: "black, white and warm greys",
  rose: "plum with a rose accent",
  indigo: "indigo with a gold accent",
  sand: "warm charcoal and sand with a bronze accent",
};

/* ---------- Typefaces and corners ---------- */

const fonts = {
  jakarta: { name: "Plus Jakarta Sans", variable: "--font-jakarta" },
  manrope: { name: "Manrope", variable: "--font-manrope" },
  sora: { name: "Sora", variable: "--font-sora" },
  fraunces: { name: "Fraunces", variable: "--font-fraunces" },
  grotesk: { name: "Space Grotesk", variable: "--font-grotesk" },
  archivo: { name: "Archivo", variable: "--font-archivo" },
};

const corners = {
  /** Keep the concept's own shapes. */
  own: null,
  square: { md: "2px", lg: "2px", xl: "3px", "2xl": "4px", "3xl": "6px", button: "2px", label: "square corners" },
  soft: { md: "0.5rem", lg: "0.625rem", xl: "0.875rem", "2xl": "1.25rem", "3xl": "1.75rem", button: "0.5rem", label: "soft corners" },
  round: { md: "0.75rem", lg: "1rem", xl: "1.25rem", "2xl": "1.75rem", "3xl": "2.25rem", button: "9999px", label: "round corners and pill buttons" },
};

/* ---------- The four themes of each concept ---------- */

export type ThemeId = "a" | "b" | "c" | "d";
const ids: ThemeId[] = ["a", "b", "c", "d"];

type Def = [name: string, palette: keyof typeof palettes, font: keyof typeof fonts, corner: keyof typeof corners];

const sets: Record<DesignId, [Def, Def, Def, Def]> = {
  // 1 Signature
  "1": [
    ["Lotus Night", "lotus", "jakarta", "own"],
    ["Graphite", "graphite", "manrope", "square"],
    ["Violet Bloom", "violet", "sora", "round"],
    ["Boardroom", "slate", "fraunces", "square"],
  ],
  // 2 Editorial
  "2": [
    ["Lotus", "lotus", "jakarta", "own"],
    ["Ink", "mono", "fraunces", "square"],
    ["Slate", "slate", "manrope", "square"],
    ["Forest", "forest", "fraunces", "soft"],
  ],
  // 3 Showcase
  "3": [
    ["Lotus", "lotus", "jakarta", "own"],
    ["Violet", "violet", "sora", "own"],
    ["Ocean", "ocean", "manrope", "own"],
    ["Ember", "ember", "sora", "soft"],
  ],
  // 4 Advisory
  "4": [
    ["Lotus", "lotus", "jakarta", "own"],
    ["Boardroom", "slate", "fraunces", "square"],
    ["Graphite", "graphite", "manrope", "square"],
    ["Forest", "forest", "manrope", "soft"],
  ],
  // 5 Strategy
  "5": [
    ["Lotus", "lotus", "jakarta", "own"],
    ["Ocean", "ocean", "manrope", "own"],
    ["Sand", "sand", "fraunces", "soft"],
    ["Indigo & Gold", "indigo", "sora", "own"],
  ],
  // 6 Blueprint
  "6": [
    ["Lotus", "lotus", "jakarta", "own"],
    ["Graphite", "graphite", "grotesk", "own"],
    ["Signal", "ember", "grotesk", "own"],
    ["Mono", "mono", "grotesk", "own"],
  ],
  // 7 Partner
  "7": [
    ["Lotus", "lotus", "jakarta", "own"],
    ["Violet", "violet", "sora", "own"],
    ["Forest", "forest", "jakarta", "own"],
    ["Rose", "rose", "fraunces", "soft"],
  ],
  // 8 System
  "8": [
    ["Lotus", "lotus", "jakarta", "own"],
    ["Mint", "forest", "grotesk", "own"],
    ["Violet", "violet", "sora", "own"],
    ["Graphite", "graphite", "manrope", "square"],
  ],
  // 9 Atlas
  "9": [
    ["Lotus", "lotus", "jakarta", "own"],
    ["Graphite", "graphite", "manrope", "square"],
    ["Slate", "slate", "grotesk", "square"],
    ["Indigo & Gold", "indigo", "sora", "round"],
  ],
  // 10 Bold
  "10": [
    ["Lotus", "lotus", "jakarta", "own"],
    ["Ember", "ember", "archivo", "own"],
    ["Violet", "violet", "archivo", "own"],
    ["Mono", "mono", "grotesk", "own"],
  ],
  // 11 Narrative
  "11": [
    ["Lotus", "lotus", "jakarta", "own"],
    ["Paper", "sand", "fraunces", "own"],
    ["Ink", "mono", "fraunces", "square"],
    ["Rose", "rose", "sora", "own"],
  ],
  // 12 Aurora
  "12": [
    ["Lotus", "lotus", "jakarta", "own"],
    ["Violet", "violet", "sora", "own"],
    ["Ocean", "ocean", "manrope", "own"],
    ["Ember", "ember", "grotesk", "own"],
  ],
};

export type Theme = {
  id: ThemeId;
  name: string;
  /** One line on the colours. */
  idea: string;
  /** Typeface and corners. */
  type: string;
  swatches: string[];
};

/** The four themes of a layout concept, for display. */
export function themesFor(design: DesignId): Theme[] {
  return sets[design].map(([name, palette, font, corner], i) => {
    const p = palettes[palette];
    const shape = corners[corner];
    return {
      id: ids[i],
      name,
      idea: `${paletteLabels[palette][0].toUpperCase()}${paletteLabels[palette].slice(1)}.`,
      type: `${fonts[font].name} headings, ${shape ? shape.label : "the concept's own corners"}`,
      swatches: [p.deep, p.navy, p.blue, p.cyan, p.purple, p.mist],
    };
  });
}

export const DEFAULT_THEME: ThemeId = "a";

export const isThemeId = (value: unknown): value is ThemeId => typeof value === "string" && (ids as string[]).includes(value);

/** Per-tab storage key for the theme being previewed. */
export const PREVIEW_KEY = "lotus-preview-theme";

/**
 * CSS for every concept's themes. The layout concept is marked on a wrapper
 * (data-design) and the theme on <html> (data-theme), so a theme only ever
 * applies inside its own concept.
 */
export function themeCss(): string {
  const rules: string[] = [];
  for (const { id: design } of designs) {
    sets[design].forEach(([, palette, font, corner], i) => {
      const p = palettes[palette];
      const vars: string[] = [];
      // Concept 12 is dark throughout and sets its own ink and surface colours, so it takes only the hues.
      const keys: (keyof Palette)[] = design === "12" ? ["deep", "blue", "cyan", "purple"] : ["deep", "navy", "blue", "cyan", "purple", "mist", "body", "line"];
      if (palette !== "lotus") for (const k of keys) vars.push(`--color-${k}:${p[k]}`);
      if (font !== "jakarta") vars.push(`--theme-display:var(${fonts[font].variable})`);
      const shape = corners[corner];
      if (shape) {
        for (const k of ["md", "lg", "xl", "2xl", "3xl"] as const) vars.push(`--radius-${k}:${shape[k]}`);
        vars.push(`--theme-button-radius:${shape.button}`);
      }
      if (vars.length) rules.push(`[data-theme="${ids[i]}"] [data-design="${design}"]{${vars.join(";")}}`);
    });
  }
  return rules.join("\n");
}
