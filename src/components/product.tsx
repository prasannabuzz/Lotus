/* eslint-disable @next/next/no-img-element */
import { Bus, Car, Globe, Hotel, MapPin, Plane, Signal, Wifi } from "lucide-react";
import type { CSSProperties } from "react";
import type { Product } from "@/lib/content";

/** Product wordmark. Uses the product's own logo file when one is set in content/products.json. */
export function ProductMark({ product, size = "md" }: { product: Product; size?: "md" | "lg" }) {
  if (product.logo) {
    return <img src={product.logo} alt={product.name} className={size === "lg" ? "h-14 w-auto" : "h-10 w-auto"} />;
  }
  return (
    <span
      className={`font-display font-extrabold tracking-tight ${size === "lg" ? "text-5xl sm:text-6xl" : "text-4xl"}`}
      style={{ color: product.accent }}
    >
      {product.name}
    </span>
  );
}

export function Endorsement({ light = false }: { light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] ${
        light ? "text-white/70" : "text-navy/60"
      }`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 bg-brand-gradient" />A Lotus Digital Technology Product
    </p>
  );
}

function Bar({ w, strong = false }: { w: string; strong?: boolean }) {
  return <span className={`block h-2 rounded-full ${strong ? "bg-navy/25" : "bg-navy/10"}`} style={{ width: w }} />;
}

function TravelVisual() {
  const tabs = [
    { icon: Plane, label: "Flights", active: true },
    { icon: Bus, label: "Buses" },
    { icon: Hotel, label: "Stays" },
    { icon: Car, label: "Rentals" },
  ];
  return (
    <div className="w-full max-w-md rounded-xl border border-navy/10 bg-white p-5 shadow-[0_30px_60px_-30px_rgba(16,26,58,0.35)]">
      <div className="flex gap-2">
        {tabs.map(({ icon: I, label, active }) => (
          <span
            key={label}
            className="flex flex-1 flex-col items-center gap-1.5 rounded-lg py-3 text-[0.7rem] font-semibold"
            style={
              active
                ? { background: "var(--accent)", color: "#fff" }
                : { background: "var(--accent-soft)", color: "var(--accent)" }
            }
          >
            <I className="h-4 w-4" aria-hidden="true" />
            {label}
          </span>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-lg border border-navy/10 p-4">
        <div className="space-y-2">
          <Bar w="40%" />
          <Bar w="75%" strong />
        </div>
        <span
          className="flex h-8 w-8 items-center justify-center rounded-full"
          style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
        >
          <Plane className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="flex flex-col items-end space-y-2">
          <Bar w="40%" />
          <Bar w="75%" strong />
        </div>
      </div>
      <ul className="mt-4 space-y-3">
        {[0, 1, 2].map((i) => (
          <li key={i} className="flex items-center gap-3 rounded-lg bg-mist p-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md"
              style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="flex-1 space-y-2">
              <Bar w={["62%", "48%", "70%"][i]} strong />
              <Bar w={["38%", "55%", "30%"][i]} />
            </div>
            <span className="h-6 w-14 rounded-md" style={{ background: "var(--accent)", opacity: i === 0 ? 1 : 0.25 }} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ConnectivityVisual() {
  return (
    <div className="relative w-full max-w-md">
      <div className="mx-auto w-60 rounded-[2rem] border border-navy/10 bg-white p-4 shadow-[0_30px_60px_-30px_rgba(16,26,58,0.35)]">
        <div className="mx-auto h-1.5 w-16 rounded-full bg-navy/10" />
        <div className="mt-5 rounded-2xl p-5 text-white" style={{ background: "var(--accent)" }}>
          <div className="flex items-center justify-between">
            <Globe className="h-6 w-6" aria-hidden="true" />
            <Signal className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="mt-8 space-y-2">
            <span className="block h-2 w-1/2 rounded-full bg-white/50" />
            <span className="block h-3 w-3/4 rounded-full bg-white" />
          </div>
        </div>
        <ul className="mt-4 space-y-2.5">
          {[0, 1, 2].map((i) => (
            <li key={i} className="flex items-center gap-3 rounded-xl bg-mist p-3">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
              >
                <Wifi className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="flex-1 space-y-1.5">
                <Bar w={["70%", "55%", "64%"][i]} strong />
                <Bar w={["40%", "32%", "46%"][i]} />
              </div>
            </li>
          ))}
        </ul>
        <span className="mt-4 block h-10 rounded-xl" style={{ background: "var(--accent)" }} />
      </div>
      {/* Coverage rings */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 -z-10 m-auto h-full w-full" aria-hidden="true">
        {[90, 140, 190].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="var(--accent)" strokeOpacity="0.18" strokeDasharray="3 7" />
        ))}
        {[
          [60, 120],
          [340, 150],
          [320, 310],
          [70, 290],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill="var(--accent)" />
        ))}
      </svg>
    </div>
  );
}

/** Illustrative interface sketch in the product's own colours. Not a screenshot. */
export function ProductVisual({ product }: { product: Product }) {
  const style = { "--accent": product.accent, "--accent-soft": product.accentSoft } as CSSProperties;
  return (
    <div style={style} className="brand-light relative isolate flex w-full justify-center" aria-hidden="true">
      {product.visual === "connectivity" ? <ConnectivityVisual /> : <TravelVisual />}
    </div>
  );
}
