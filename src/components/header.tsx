"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "./logo";

type NavItem = { label: string; href: string };

export function Header({
  nav,
  logoSrc,
  logoLightSrc,
}: {
  nav: NavItem[];
  logoSrc: string | null;
  logoLightSrc: string | null;
}) {
  const pathname = usePathname();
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        solid
          ? "border-b border-line bg-white/95 shadow-[0_1px_24px_rgba(16,26,58,0.06)] backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label="Lotus Digital Technology, home" onClick={() => setOpen(false)} className="shrink-0">
          <Logo src={logoSrc} lightSrc={logoLightSrc} onDark={!solid} />
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-md px-2.5 py-2 text-[0.9rem] font-medium transition-colors 2xl:px-3 ${
                    solid
                      ? isActive(item.href)
                        ? "text-blue"
                        : "text-navy/80 hover:text-navy"
                      : isActive(item.href)
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span aria-hidden="true" className="absolute inset-x-2.5 -bottom-0.5 h-0.5 bg-brand-gradient" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={`group hidden items-center gap-2 whitespace-nowrap rounded-md px-5 py-2.5 text-[0.9rem] font-semibold transition-colors sm:inline-flex ${
              solid ? "bg-blue text-white hover:bg-navy" : "bg-white text-navy hover:bg-cyan"
            }`}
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
            className={`inline-flex h-11 w-11 items-center justify-center rounded-md xl:hidden ${
              solid ? "text-navy hover:bg-mist" : "text-white hover:bg-white/10"
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white xl:hidden"
        >
          <nav aria-label="Mobile" className="container-x py-6">
            <ul>
              {nav.map((item, i) => (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex items-baseline gap-4 py-4 font-display text-2xl font-bold ${
                      isActive(item.href) ? "text-blue" : "text-navy"
                    }`}
                  >
                    <span className="w-6 text-xs font-semibold tabular-nums text-body/60">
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
              className="mt-8 flex items-center justify-center gap-2 rounded-md bg-blue px-6 py-4 font-semibold text-white"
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
