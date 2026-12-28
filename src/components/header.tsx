"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import type { DesignId } from "@/lib/designs";
import { Logo } from "./logo";
import Link, { useSitePath } from "./site-link";

type NavItem = { label: string; href: string };

/**
 * Site header. One component, four layouts:
 *  1 Signature: transparent over the dark hero, white once scrolled
 *  2 Editorial: plain white bar with a rule beneath
 *  3 Showcase:  dark floating pill
 *  4 Advisory:  navy utility strip above a white bar
 *  5 Strategy:  white floating bar with rounded corners
 *  6 Blueprint: ruled translucent bar, square button
 *  7 Partner:   white bar with a dark pill button
 *  8 System:    translucent bar with the menu in a centred pill
 */
export function Header({
  design,
  nav,
  tagline,
  logoSrc,
  logoLightSrc,
}: {
  design: DesignId;
  nav: NavItem[];
  tagline: string;
  logoSrc: string | null;
  logoLightSrc: string | null;
}) {
  const pathname = useSitePath();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const solid = scrolled || open;
  // Whether the bar currently sits on a dark surface.
  const dark = design === "3" || (design === "1" && !solid);

  const outer = {
    "1": `fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
      solid ? "border-b border-line bg-white/95 shadow-[0_1px_24px_rgba(16,26,58,0.06)] backdrop-blur" : "border-b border-transparent"
    }`,
    "2": "sticky top-0 z-50 border-b border-line bg-white",
    "3": "fixed inset-x-0 top-3 z-50 px-3",
    "4": `sticky top-0 z-50 bg-white ${scrolled ? "shadow-[0_1px_24px_rgba(16,26,58,0.1)]" : "border-b border-line"}`,
    "5": "fixed inset-x-0 top-3 z-50 px-3",
    "6": "sticky top-0 z-50 border-b border-navy/15 bg-white/90 backdrop-blur",
    "7": `sticky top-0 z-50 bg-white ${scrolled ? "shadow-[0_1px_24px_rgba(16,26,58,0.08)]" : ""}`,
    "8": "sticky top-0 z-50 bg-white/75 backdrop-blur-md",
  }[design];

  const bar =
    design === "3"
      ? "mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 rounded-full border border-white/10 bg-deep/85 pl-5 pr-2.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md"
      : design === "5"
        ? "mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 rounded-2xl border border-line bg-white pl-5 pr-2.5 shadow-[0_12px_40px_-16px_rgba(16,26,58,0.35)]"
        : "container-x flex h-[4.5rem] items-center justify-between gap-6";

  const link = (active: boolean) =>
    dark ? (active ? "text-white" : "text-white/70 hover:text-white") : active ? "text-blue" : "text-navy/80 hover:text-navy";

  const cta = {
    "1": solid ? "bg-blue text-white hover:bg-navy" : "bg-white text-navy hover:bg-cyan",
    "2": "border border-navy text-navy hover:bg-navy hover:text-white",
    "3": "!rounded-full bg-brand-gradient text-white hover:opacity-90",
    "4": "bg-blue text-white hover:bg-navy",
    "5": "!rounded-full bg-navy text-white hover:bg-blue",
    "6": "!rounded-none bg-blue text-white hover:bg-navy",
    "7": "!rounded-full bg-navy text-white hover:bg-blue",
    "8": "!rounded-full bg-blue text-white hover:bg-navy",
  }[design];

  const menuItem = (active: boolean) =>
    design === "3" ? (active ? "text-cyan" : "text-white") : active ? "text-blue" : "text-navy";

  return (
    <header className={outer}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>

      {design === "4" && (
        <div className="hidden bg-navy text-[0.8rem] text-white/80 md:block">
          <div className="container-x flex h-9 items-center justify-between">
            <p>{tagline}</p>
            <Link href="/contact" className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-cyan">
              Talk to Our Experts <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      <div className={bar}>
        <Link href="/" aria-label="Lotus Digital Technology, home" onClick={() => setOpen(false)} className="shrink-0">
          <Logo src={logoSrc} lightSrc={logoLightSrc} onDark={dark} />
        </Link>

        <nav
          aria-label="Primary"
          className={`hidden xl:block ${design === "8" ? "rounded-full border border-line bg-white px-2 py-1 shadow-[0_1px_2px_rgba(16,26,58,0.06)]" : ""}`}
        >
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative whitespace-nowrap rounded-md px-2.5 py-2 text-[0.9rem] font-medium transition-colors 2xl:px-3 ${link(active)}`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-2.5 ${
                          design === "4" ? "-bottom-[1.1rem] h-[3px] bg-blue" : "-bottom-0.5 h-0.5 bg-brand-gradient"
                        }`}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={`btn group hidden items-center gap-2 whitespace-nowrap rounded-md px-5 py-2.5 text-[0.9rem] font-semibold transition-colors sm:inline-flex ${cta}`}
          >
            Let&apos;s Discuss Your Project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full xl:hidden ${
              dark ? "text-white hover:bg-white/10" : "text-navy hover:bg-mist"
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className={
            design === "3"
              ? "mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-7xl overflow-y-auto rounded-3xl border border-white/10 bg-deep xl:hidden"
              : design === "5"
                ? "mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-7xl overflow-y-auto rounded-2xl border border-line bg-white xl:hidden"
                : "h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white xl:hidden"
          }
        >
          <nav aria-label="Mobile" className={design === "3" ? "p-6" : "container-x py-6"}>
            <ul>
              {nav.map((item, i) => (
                <li key={item.href} className={`border-b ${design === "3" ? "border-white/10" : "border-line"}`}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex items-baseline gap-4 py-4 font-display text-2xl font-bold ${menuItem(isActive(item.href))}`}
                  >
                    <span className={`w-6 text-xs font-semibold tabular-nums ${design === "3" ? "text-white/40" : "text-body/60"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className={`btn mt-8 flex items-center justify-center gap-2 rounded-md px-6 py-4 font-semibold text-white ${
                design === "3" ? "bg-brand-gradient" : "bg-blue"
              }`}
            >
              Let&apos;s Discuss Your Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
