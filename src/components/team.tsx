/* eslint-disable @next/next/no-img-element */
import { getTeam } from "@/lib/content";

/**
 * The people behind Lotus: a portrait, name and company title for each.
 * Used on the About page in every layout concept; `card` is the concept's
 * own panel style. Until a photo is added to /public/team, the person's
 * initials stand in for it.
 */
export function TeamGrid({ card }: { card: string }) {
  const people = getTeam();
  return (
    <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {people.map((m) => (
        <li key={m.name} className={`${card} flex flex-col overflow-hidden`}>
          {m.photo ? (
            <img src={m.photo} alt={`Portrait of ${m.name}`} loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
          ) : (
            <div aria-hidden="true" className="flex aspect-[4/5] w-full items-center justify-center bg-mist">
              <span className="flex h-28 w-28 items-center justify-center rounded-full bg-navy/10 font-display text-4xl font-bold tracking-wide text-navy/45">
                {m.initials}
              </span>
            </div>
          )}
          <div className="flex-1 p-6">
            <h3 className="text-xl font-bold leading-snug">{m.name}</h3>
            {m.role && <p className="mt-1.5 text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-purple">{m.role}</p>}
            {m.bio && <p className="mt-3 text-[0.95rem] leading-relaxed">{m.bio}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
