# Lotus Digital Technology — Corporate Website

Next.js (App Router), React, TypeScript, Tailwind CSS v4, Motion and Lucide icons.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public address, used for canonical URLs, sitemap and Open Graph |
| `CONTACT_WEBHOOK_URL` | Endpoint that receives contact form inquiries as JSON. Without it, the form does not deliver in production |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 ID |

## Managing content (no application code changes)

All company content lives in `/content`:

| File | Controls |
|---|---|
| `site.json` | Contact details, social links, navigation, pillars, capabilities, differentiators, process, engagement models, values |
| `services.json` | Service list and each service detail page |
| `products.json` | Product portfolio. Add an object to add a product and its page |
| `industries.json` | Industries and each industry page |
| `team.json` | Leadership and team (`name`, `role` for the company title, optional `bio`). Photos go in `public/team`, named after the person; see the note in that folder |
| `work.json` | Client projects shown on Our Work |
| `partnerships.json` | Strategic partnerships shown on Our Work |
| `testimonials.json` | Client testimonials (`quote`, `name`, `role`, `company`) |
| `careers.json` | Open roles (`title`, `type`, `location`, `summary`, `applyUrl`) |
| `insights/*.md` | Articles. Front matter: `title`, `excerpt`, `category`, `date`, `author`, `authorRole` |

Empty collections hide their sections or show a neutral empty state. Contact details that are `null` are not displayed.

### Brand assets

Place files in `/public/brand`:

- `logo-mark.png` (or `.svg`) — the lotus flower mark, used in the header and footer. The "LOTUS / DIGITAL TECHNOLOGY" lettering beside it is live text
- `logo-mark-light.*` — optional mark for dark backgrounds
- `logo-stacked.png` — the full stacked logo, referenced in search-engine data
- Product logos: add the file, then set `"logo": "/brand/yatrahyve.svg"` in `products.json`. Set each product's `accent`, `accentSoft` and `url` there too

Because content is plain JSON and Markdown in the repository, a Git-based CMS (for example Decap CMS or Keystatic) can be added later to give non-technical editors a form interface, with no database or hosting cost.

## Designs: layouts and colours

The site has twelve **layout concepts**. Each concept has its own four **colour themes** (A to D), and a theme sets the colour palette, the heading typeface and the corner shapes. Theme A is always the Lotus logo colours.

| Concept | Layout |
|---|---|
| 1 Signature (default) | Dark hero with the lotus illustration, numbered service rows, product panels |
| 2 Editorial | Light and type-led, thin rules, services as a two-column index |
| 3 Showcase | Product-led, floating menu, rounded dark slabs, tile grids |
| 4 Advisory | Problem-led hero, services grouped by outcome, process as the centrepiece |
| 5 Strategy | Drawn from Aerion: floating white menu over a dark hero, two-tone headings, pill buttons, process timeline |
| 6 Blueprint | Drawn from Devfinity: grid paper, framed hero, ruled cells with hatching, monospace labels |
| 7 Partner | Drawn from EB Pearls: centred hero on cream, dark pill buttons, numbered service cards with their own buttons |
| 8 System | Drawn from Maitri: colour wash, pill menu, monospace tags, heavy headlines, a diagram of how Lotus fits together |
| 9 Atlas | Menu down the left side; content as lists, tables and window-style panels |
| 10 Bold | Thick outlines, hard offset shadows, flat colour blocks, uppercase headlines |
| 11 Narrative | Numbered chapters marked on a line down the page, in a narrow reading column |
| 12 Aurora | Dark on every page, with glowing colour behind glass panels |

- Open `/designs` to compare them, preview the whole site in any layout and colour theme, and apply your choice.
- A layout preview lives at its own address, for example `/concept-2/services`. Colour previews apply to your browser tab only. A bar at the bottom switches both or exits.
- "Apply" works on a development machine only. It writes `content/theme.json` (`design` and `theme`); commit that file to release the change.
- `/designs` and `/concept-*` are not linked from the site, are excluded from the sitemap and are marked not to be indexed.

### How it is built

| Path | What it holds |
|---|---|
| `src/site/routes.tsx` | Every page of the site by path, with its metadata. Used by the normal routes and the preview routes |
| `src/site/classic/` | Concept 1's hand-built pages |
| `src/site/pages.tsx` | Page outlines shared by concepts 2 to 12 |
| `src/site/kit.ts` | The set of building blocks a concept must supply |
| `src/site/kits/` | One file per concept: its homepage and its version of every block |
| `src/components/header.tsx`, `footer.tsx` | Header and footer, with a layout per concept |
| `src/lib/themes.ts` | Colour themes: the palettes, typefaces and corner shapes, and which four each concept offers. The page styles are generated from this file |
| `src/app/themes.css` | Theme plumbing and per-concept style helpers |

To add a layout concept: add it to `src/lib/designs.ts`, write a kit in `src/site/kits/`, register it in `src/site/kits/index.ts`, and add header and footer variants. To change a concept's themes, edit its row in `sets` in `src/lib/themes.ts`; to add a palette, add it to `palettes` in the same file.

Once a layout is chosen for good, the others can be deleted: remove their kit files and entries, and the `src/app/[concept]` preview routes.
