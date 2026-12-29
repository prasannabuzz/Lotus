"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { conceptSegment, designs, type DesignId } from "@/lib/designs";
import { themesFor, type ThemeId } from "@/lib/themes";
import { setPreview } from "./theme-bar";

const sizes = { desktop: [1440, 900], phone: [390, 844] } as const;
type Size = keyof typeof sizes;
type Active = { design: DesignId; theme: ThemeId };
type Said = { id: string; text: string; bad?: boolean };

const pages = [
  { path: "", name: "Home" },
  { path: "/services", name: "Services" },
  { path: "/services/ai-automation", name: "A service" },
  { path: "/products", name: "Products" },
  { path: "/industries/healthcare", name: "An industry" },
  { path: "/about", name: "About" },
  { path: "/insights", name: "Insights" },
  { path: "/contact", name: "Contact" },
];

/** A live, scaled-down view of a page in a given layout and colour theme. */
function Thumbnail({ design, theme, path, size, title }: { design: DesignId; theme: ThemeId; path: string; size: Size; title: string }) {
  const [w, h] = sizes[size];
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / w));
    observer.observe(el);
    return () => observer.disconnect();
  }, [w]);

  return (
    <div
      ref={box}
      className="relative w-full overflow-hidden rounded-lg border border-line bg-mist"
      style={{ aspectRatio: `${w} / ${h}`, maxWidth: size === "phone" ? 260 : undefined }}
    >
      {scale > 0 && (
        <iframe
          src={`/${conceptSegment(design)}${path}?theme=${theme}&embed=1`}
          title={title}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          width={w}
          height={h}
          className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
          style={{ transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}

const Badge = ({ children, tone }: { children: string; tone: "use" | "plain" }) => (
  <span
    className={`rounded-full px-3 py-1 font-sans text-sm font-semibold tracking-normal ${
      tone === "use" ? "bg-[#D1FAE5] text-[#065F46]" : "bg-mist text-navy/70"
    }`}
  >
    {children}
  </span>
);

const primary = "btn inline-flex items-center rounded-md bg-navy px-6 py-3.5 font-semibold text-white hover:bg-blue";
const secondary = "btn inline-flex items-center rounded-md border border-navy/30 px-6 py-3.5 font-semibold text-navy hover:border-navy disabled:opacity-60";

export function DesignGallery({ active, canApply }: { active: Active; canApply: boolean }) {
  const router = useRouter();
  const [size, setSize] = useState<Size>("desktop");
  const [busy, setBusy] = useState("");
  const [said, setSaid] = useState<Said | null>(null);

  const open = (design: DesignId, path = "", theme?: ThemeId) => {
    if (theme) setPreview(theme, active.theme);
    router.push(`/${conceptSegment(design)}${path}`);
  };

  const apply = async (id: string, change: Partial<Active>, done: string) => {
    setBusy(id);
    setSaid(null);
    try {
      const res = await fetch("/designs/apply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(change),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPreview(null, data.theme);
      setSaid({ id, text: `${done} Visitors see it after the next release.` });
      router.refresh();
    } catch (err) {
      setSaid({ id, bad: true, text: (err instanceof Error && err.message) || "That did not work. Try again." });
    }
    setBusy("");
  };

  const status = (id: string) => (
    <p role="status" className={`${said?.id === id ? "mt-3" : ""} font-semibold ${said?.bad ? "text-red-600" : "text-navy"}`}>
      {said?.id === id && said.text}
    </p>
  );

  return (
    <div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-2xl text-lg leading-relaxed">
          Choose a layout, then one of its four colour themes. Each layout has its own header, footer and page
          designs, and its own themes, which also set the heading typeface and corner shapes. Preview opens the whole
          site so you can browse it.
        </p>
        <div role="group" aria-label="Preview size" className="flex rounded-md border border-navy/30 p-1">
          {(Object.keys(sizes) as Size[]).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={size === s}
              onClick={() => setSize(s)}
              className={`rounded px-4 py-2 text-sm font-semibold capitalize ${size === s ? "bg-navy text-white" : "text-navy hover:bg-mist"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Layout concepts */}
      <h2 className="mt-16 text-3xl font-bold sm:text-4xl">1. Layout</h2>
      <div className="mt-8 grid gap-x-10 gap-y-16 md:grid-cols-2">
        {designs.map((d) => {
          const inUse = d.id === active.design;
          const id = `layout-${d.id}`;
          return (
            <section key={d.id} aria-labelledby={id} className="flex flex-col">
              <Thumbnail design={d.id} theme={inUse ? active.theme : "a"} path="" size={size} title={`Home in Concept ${d.id}`} />
              <h3 id={id} className="mt-6 flex flex-wrap items-center gap-3 text-3xl font-bold">
                Concept {d.id}: {d.name}
                {inUse && <Badge tone="use">In use</Badge>}
                {d.id === "1" && <Badge tone="plain">Default</Badge>}
              </h3>
              <p className="mt-3 text-lg leading-relaxed">{d.idea}</p>
              <dl className="mt-4 space-y-2">
                <div>
                  <dt className="inline font-semibold text-navy">Strength: </dt>
                  <dd className="inline">{d.good}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-navy">Trade-off: </dt>
                  <dd className="inline">{d.cost}</dd>
                </div>
              </dl>
              <p className="mt-6 text-sm font-semibold text-navy">Its colour themes. Select one to preview it.</p>
              <ul className="mt-2.5 grid grid-cols-2 gap-2">
                {themesFor(d.id).map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => open(d.id, "", t.id)}
                      aria-label={`Preview Concept ${d.id} in theme ${t.id.toUpperCase()}: ${t.name}`}
                      title={`${t.idea} ${t.type}.`}
                      className="flex w-full items-center gap-2.5 rounded-md border border-line px-3 py-2 text-left text-sm font-medium text-navy transition-colors hover:border-navy"
                    >
                      <span aria-hidden="true" className="flex shrink-0">
                        {t.swatches.slice(0, 5).map((c, i) => (
                          <span key={`${c}-${i}`} className="-ml-1.5 h-4 w-4 rounded-full border border-white first:ml-0" style={{ background: c }} />
                        ))}
                      </span>
                      <span className="truncate">
                        {t.id.toUpperCase()} · {t.name}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => open(d.id)} aria-label={`Preview Concept ${d.id}`} className={primary}>
                  Preview
                </button>
                {!inUse && canApply && (
                  <button
                    type="button"
                    disabled={busy !== ""}
                    onClick={() => apply(id, { design: d.id }, `The website on this computer now uses Concept ${d.id}.`)}
                    aria-label={`Apply Concept ${d.id}`}
                    className={secondary}
                  >
                    {busy === id ? "Applying" : "Apply this layout"}
                  </button>
                )}
              </div>
              {status(id)}
            </section>
          );
        })}
      </div>

      {/* Colour themes */}
      <h2 className="mt-24 text-3xl font-bold sm:text-4xl">2. Colours</h2>
      <p className="mt-2 text-lg">
        The four themes of Concept {active.design}, the layout in use. Apply another layout above to choose from its themes instead.
      </p>
      <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {themesFor(active.design).map((t) => {
          const inUse = t.id === active.theme;
          const id = `theme-${t.id}`;
          return (
            <section key={t.id} aria-labelledby={id} className="flex flex-col">
              <Thumbnail design={active.design} theme={t.id} path="" size={size} title={`Home in theme ${t.id.toUpperCase()}`} />
              <h3 id={id} className="mt-5 flex flex-wrap items-center gap-2 text-xl font-bold">
                {t.id.toUpperCase()}: {t.name}
                {inUse && <Badge tone="use">In use</Badge>}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed">{t.idea}</p>
              <p className="mt-2 text-sm text-body/80">{t.type}</p>
              <ul aria-label="Colours" className="mt-4 flex gap-1.5">
                {t.swatches.map((c, i) => (
                  <li key={`${c}-${i}`} title={c} className="h-6 w-6 rounded-full border border-black/10" style={{ background: c }} />
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => open(active.design, "", t.id)}
                  aria-label={`Preview colour theme ${t.id.toUpperCase()}`}
                  className={`${primary} !px-4 !py-2.5 text-sm`}
                >
                  Preview
                </button>
                {!inUse && canApply && (
                  <button
                    type="button"
                    disabled={busy !== ""}
                    onClick={() => apply(id, { theme: t.id }, `The website on this computer now uses colour theme ${t.id.toUpperCase()}.`)}
                    aria-label={`Apply colour theme ${t.id.toUpperCase()}`}
                    className={`${secondary} !px-4 !py-2.5 text-sm`}
                  >
                    {busy === id ? "Applying" : "Apply"}
                  </button>
                )}
              </div>
              {status(id)}
            </section>
          );
        })}
      </div>

      {/* Page by page */}
      <h2 className="mt-24 text-3xl font-bold sm:text-4xl">Page by page</h2>
      <p className="mt-2 text-lg">Select a picture to open that page in that layout.</p>
      <div className="mt-6">
        {pages.slice(1).map((p) => (
          <section key={p.path} aria-labelledby={`page-${p.name}`} className="border-t-2 border-navy py-8">
            <h3 id={`page-${p.name}`} className="text-2xl font-bold">
              {p.name}
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-5 lg:grid-cols-4">
              {designs.map((d) => (
                <button key={d.id} type="button" onClick={() => open(d.id, p.path)} aria-label={`Open ${p.name} in Concept ${d.id}`} className="group text-left">
                  <Thumbnail design={d.id} theme={d.id === active.design ? active.theme : "a"} path={p.path} size={size} title={`${p.name} in Concept ${d.id}`} />
                  <span className="mt-2 block text-sm font-semibold text-navy group-hover:text-blue">
                    Concept {d.id}: {d.name}
                  </span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
