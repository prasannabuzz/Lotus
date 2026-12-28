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
| `team.json` | Leadership and team (`name`, and optionally `role`, `bio`, `photo`) |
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
