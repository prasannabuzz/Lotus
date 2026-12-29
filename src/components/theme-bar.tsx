"use client";

import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import { conceptSegment, designs, type DesignId } from "@/lib/designs";
import { PREVIEW_KEY, isThemeId, themesFor, type ThemeId } from "@/lib/themes";
import Link, { useConceptPrefix, useSitePath } from "./site-link";

const EVENT = "lotus-theme-change";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

/** "embed" inside a /designs thumbnail, otherwise the colour theme previewed in this tab ("" if none). */
function readPreview(): string {
  if (window.self !== window.top) return "embed";
  try {
    const value = sessionStorage.getItem(PREVIEW_KEY);
    return isThemeId(value) ? value : "";
  } catch {
    return "";
  }
}

/** Start, switch or (with null) end a colour-theme preview. `fallback` is the theme in use. */
export function setPreview(theme: ThemeId | null, fallback: ThemeId) {
  try {
    if (theme) sessionStorage.setItem(PREVIEW_KEY, theme);
    else sessionStorage.removeItem(PREVIEW_KEY);
  } catch {}
  const root = document.documentElement;
  // Switch colours at once rather than fading every element.
  root.dataset.instant = "1";
  root.dataset.theme = theme ?? fallback;
  setTimeout(() => delete root.dataset.instant, 80);
  window.dispatchEvent(new Event(EVENT));
}

const pill = (on: boolean) =>
  `inline-flex h-7 min-w-7 items-center justify-center rounded-full border px-1.5 text-xs font-bold ${
    on ? "border-[#1F2937] bg-[#1F2937] text-white" : "border-[#1F2937]/40 hover:border-[#1F2937]"
  }`;

/**
 * Bar shown while a design is being previewed. The layout concept comes from
 * the address (/concept-N/...); the colour theme is kept for this browser tab.
 */
export function ThemeBar({ design, theme }: { design: DesignId; theme: ThemeId }) {
  const router = useRouter();
  const prefix = useConceptPrefix();
  const path = useSitePath();
  const preview = useSyncExternalStore(subscribe, readPreview, () => "embed");

  if (preview === "embed" || (!prefix && !preview) || path.startsWith("/designs")) return null;

  const layout = (prefix ? prefix.replace("/concept-", "") : design) as DesignId;
  const colour = (preview || theme) as ThemeId;
  const rest = path === "/" ? "" : path;

  return (
    <aside
      aria-label="Design preview"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-black/10 bg-[#FDE68A] text-[#1F2937] shadow-[0_-8px_24px_rgba(0,0,0,0.18)]"
    >
      <div className="container-x flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 py-2 text-[0.82rem] font-semibold">
        <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
          Layout
          {designs.map((d) => (
            <Link
              key={d.id}
              href={`/${conceptSegment(d.id)}${rest}`}
              aria-current={d.id === layout ? "true" : undefined}
              aria-label={`Layout ${d.id}: ${d.name}`}
              title={d.name}
              className={pill(d.id === layout)}
            >
              {d.id}
            </Link>
          ))}
        </span>
        <span className="inline-flex items-center gap-1.5">
          Colours
          {themesFor(layout).map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === colour}
              aria-label={`Colour theme ${t.id.toUpperCase()}: ${t.name}`}
              title={t.name}
              onClick={() => setPreview(t.id, theme)}
              className={pill(t.id === colour)}
            >
              {t.id.toUpperCase()}
            </button>
          ))}
        </span>
        <Link href="/designs" className="underline underline-offset-4 hover:no-underline">
          All designs
        </Link>
        <button
          type="button"
          onClick={() => {
            setPreview(null, theme);
            router.push(path);
          }}
          className="underline underline-offset-4 hover:no-underline"
        >
          Exit preview
        </button>
      </div>
    </aside>
  );
}
