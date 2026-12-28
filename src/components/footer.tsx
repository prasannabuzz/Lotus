import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { products, services, site } from "@/lib/content";
import type { DesignId } from "@/lib/designs";
import { Logo } from "./logo";
import Link from "./site-link";
import { Year } from "./year";

type LogoProps = { logoSrc: string | null; logoLightSrc: string | null };

const columns = () => [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/about#team" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  { title: "Services", links: services.map((s) => ({ label: s.footerLabel, href: `/services/${s.slug}` })) },
  {
    title: "Products",
    links: [...products.map((p) => ({ label: p.name, href: `/products/${p.slug}` })), { label: "All Products", href: "/products" }],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/insights" },
      { label: "Blogs", href: "/insights" },
      { label: "Case Studies", href: "/work" },
      { label: "Industries", href: "/industries" },
    ],
  },
];

function Columns({ dark }: { dark: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
      {columns().map((c) => (
        <div key={c.title}>
          <h2 className={`text-[0.78rem] font-semibold uppercase tracking-[0.16em] ${dark ? "!text-white/50" : "!text-navy/50"}`}>
            {c.title}
          </h2>
          <ul className="mt-5 space-y-3">
            {c.links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className={`text-[0.95rem] transition-colors ${dark ? "text-white/75 hover:text-white" : "text-navy/80 hover:text-blue"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Contact({ dark }: { dark: boolean }) {
  const { email, phone, address } = site.contact;
  const icon = `mt-0.5 h-4 w-4 shrink-0 ${dark ? "text-cyan" : "text-blue"}`;
  const hover = dark ? "hover:text-white" : "hover:text-blue";
  return (
    <>
      <ul className={`space-y-3 text-[0.95rem] ${dark ? "text-white/75" : "text-navy/80"}`}>
        {email && (
          <li className="flex items-start gap-3">
            <Mail className={icon} aria-hidden="true" />
            <a href={`mailto:${email}`} className={hover}>
              {email}
            </a>
          </li>
        )}
        {phone && (
          <li className="flex items-start gap-3">
            <Phone className={icon} aria-hidden="true" />
            <a href={`tel:${phone.replace(/\s+/g, "")}`} className={hover}>
              {phone}
            </a>
          </li>
        )}
        <li className="flex items-start gap-3">
          <MapPin className={icon} aria-hidden="true" />
          <span>{address ? `${address}, ${site.country}` : site.country}</span>
        </li>
      </ul>
      {site.social.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {site.social.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={`underline-offset-4 hover:underline ${dark ? "text-white/75" : "text-navy/80"}`}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Legal({ dark }: { dark: boolean }) {
  return (
    <div className={`border-t ${dark ? "border-white/10" : "border-line"}`}>
      <div className={`container-x flex flex-col gap-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between ${dark ? "text-white/55" : "text-body"}`}>
        <p>
          © <Year /> {site.legalName} All rights reserved.
        </p>
        <ul className="flex gap-6">
          <li>
            <Link href="/privacy" className={dark ? "hover:text-white" : "hover:text-navy"}>
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link href="/terms" className={dark ? "hover:text-white" : "hover:text-navy"}>
              Terms &amp; Conditions
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

const HomeLogo = ({ logoSrc, logoLightSrc, dark }: LogoProps & { dark: boolean }) => (
  <Link href="/" aria-label="Lotus Digital Technology, home" className="inline-block">
    <Logo src={logoSrc} lightSrc={logoLightSrc} onDark={dark} />
  </Link>
);

/** Site footer, with a layout for each concept. */
export function Footer({ design, ...logo }: LogoProps & { design: DesignId }) {
  // 2 Editorial: light, led by the tagline set large.
  if (design === "2") {
    return (
      <footer className="border-t-2 border-navy bg-white">
        <div className="container-x py-16 sm:py-20">
          <p className="max-w-4xl font-display text-[2rem] font-bold leading-[1.1] tracking-tight text-navy sm:text-[3.25rem]">
            Engineering Digital Experiences. <span className="text-navy/35">Enabling Business Growth.</span>
          </p>
          <div className="mt-14 grid gap-12 border-t border-line pt-12 lg:grid-cols-[1.2fr_2.8fr]">
            <div>
              <HomeLogo {...logo} dark={false} />
              <div className="mt-7">
                <Contact dark={false} />
              </div>
            </div>
            <Columns dark={false} />
          </div>
        </div>
        <Legal dark={false} />
      </footer>
    );
  }

  // 3 Showcase: a rounded dark slab with the products called out.
  if (design === "3") {
    return (
      <footer className="px-3 pb-3">
        <div className="overflow-hidden rounded-[2.5rem] bg-deep text-white">
          <div className="container-x py-16 sm:py-20">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <HomeLogo {...logo} dark />
                <p className="mt-6 max-w-md font-display text-xl font-semibold leading-snug">{site.tagline}</p>
              </div>
              <ul className="flex flex-wrap gap-3">
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-2 pl-2 pr-5 transition-colors hover:border-white/40"
                    >
                      <span className="h-8 w-8 rounded-full" style={{ background: p.accent }} />
                      <span>
                        <span className="block text-sm font-bold leading-tight">{p.name}</span>
                        <span className="block text-[0.7rem] text-white/60">{p.category}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-14 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-[1fr_3fr]">
              <Contact dark />
              <Columns dark />
            </div>
          </div>
          <Legal dark />
        </div>
      </footer>
    );
  }

  // 4 Advisory: a contact band above a structured navy footer.
  if (design === "4") {
    return (
      <footer className="bg-navy text-white">
        <div className="bg-blue">
          <div className="container-x flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-lg font-semibold">Not sure where to start? Tell us the problem.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline">
              Talk to Our Experts <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.2fr_2.8fr]">
          <div>
            <HomeLogo {...logo} dark />
            <p className="mt-6 max-w-xs leading-relaxed text-white/70">{site.tagline}</p>
            <div className="mt-7">
              <Contact dark />
            </div>
          </div>
          <Columns dark />
        </div>
        <Legal dark />
      </footer>
    );
  }

  // 5 Strategy: a dark footer that opens with a two-tone line and a pill button.
  if (design === "5") {
    return (
      <footer className="bg-deep text-white">
        <div className="container-x py-16 sm:py-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-2xl font-display text-[2rem] font-bold leading-[1.1] sm:text-[2.75rem]">
              Engineering Digital Experiences. <span className="text-cyan">Enabling Business Growth.</span>
            </p>
            <Link href="/contact" className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-white py-2 pl-6 pr-2 font-semibold text-navy hover:bg-cyan">
              Talk to Our Experts
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
          <div className="mt-14 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-[1.2fr_2.8fr]">
            <div>
              <HomeLogo {...logo} dark />
              <div className="mt-7">
                <Contact dark />
              </div>
            </div>
            <Columns dark />
          </div>
        </div>
        <Legal dark />
      </footer>
    );
  }

  // 6 Blueprint: ruled cells on grid paper.
  if (design === "6") {
    return (
      <footer className="paper border-t border-navy/15">
        <div className="container-x py-14">
          <div className="grid border border-navy/15 bg-white lg:grid-cols-[1.2fr_2.8fr]">
            <div className="border-b border-navy/15 p-8 lg:border-b-0 lg:border-r">
              <HomeLogo {...logo} dark={false} />
              <p className="mt-6 font-mono text-[0.72rem] uppercase leading-relaxed tracking-[0.14em] text-navy/60">{site.tagline}</p>
              <div className="mt-7">
                <Contact dark={false} />
              </div>
            </div>
            <div className="p-8">
              <Columns dark={false} />
            </div>
          </div>
        </div>
        <Legal dark={false} />
      </footer>
    );
  }

  // 7 Partner: a white card on cream.
  if (design === "7") {
    return (
      <footer className="cream">
        <div className="container-x py-14">
          <div className="grid gap-12 rounded-3xl border border-navy/10 bg-white p-8 sm:p-12 lg:grid-cols-[1.2fr_2.8fr]">
            <div>
              <HomeLogo {...logo} dark={false} />
              <p className="mt-6 max-w-xs font-display text-lg font-bold leading-snug text-navy">{site.tagline}</p>
              <div className="mt-7">
                <Contact dark={false} />
              </div>
            </div>
            <Columns dark={false} />
          </div>
        </div>
        <Legal dark={false} />
      </footer>
    );
  }

  // 8 System: a colour wash with a monospace status line.
  if (design === "8") {
    return (
      <footer className="wash border-t border-line">
        <div className="container-x py-16">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_2.8fr]">
            <div>
              <HomeLogo {...logo} dark={false} />
              <p className="mt-6 inline-flex items-center gap-2 rounded-md border border-cyan/40 bg-white px-2.5 py-1 font-mono text-[0.72rem] text-navy">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan" />
                {services.length} services · {products.length} products · {site.country}
              </p>
              <div className="mt-7">
                <Contact dark={false} />
              </div>
            </div>
            <Columns dark={false} />
          </div>
        </div>
        <Legal dark={false} />
      </footer>
    );
  }

  // 9 Atlas: plain and ruled, to sit beside the side menu.
  if (design === "9") {
    return (
      <footer className="border-t border-line bg-white">
        <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.2fr_2.8fr]">
          <div>
            <p className="font-display text-lg font-bold leading-snug text-navy">{site.tagline}</p>
            <div className="mt-6">
              <Contact dark={false} />
            </div>
          </div>
          <Columns dark={false} />
        </div>
        <Legal dark={false} />
      </footer>
    );
  }

  // 10 Bold: a flat colour band above a navy block.
  if (design === "10") {
    return (
      <footer className="border-t-2 border-navy bg-navy text-white">
        <div className="border-b-2 border-navy bg-cyan">
          <p className="container-x py-7 font-display text-[1.6rem] font-extrabold uppercase leading-tight text-navy sm:text-[2.4rem]">{site.tagline}</p>
        </div>
        <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.2fr_2.8fr]">
          <div>
            <HomeLogo {...logo} dark />
            <div className="mt-7">
              <Contact dark />
            </div>
          </div>
          <Columns dark />
        </div>
        <Legal dark />
      </footer>
    );
  }

  // 11 Narrative: centred, like the last page of a book.
  if (design === "11") {
    return (
      <footer className="border-t border-line bg-mist">
        <div className="container-x py-16">
          <div className="flex flex-col items-center text-center">
            <HomeLogo {...logo} dark={false} />
            <p className="mt-6 max-w-md font-display text-xl font-semibold leading-snug text-navy">{site.tagline}</p>
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl gap-12 border-t border-line pt-12 lg:grid-cols-[1fr_3fr]">
            <Contact dark={false} />
            <Columns dark={false} />
          </div>
        </div>
        <Legal dark={false} />
      </footer>
    );
  }

  // 1 Signature
  return (
    <footer className="bg-deep text-white">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2.7fr]">
          <div>
            <HomeLogo {...logo} dark />
            <p className="mt-6 max-w-xs font-display text-lg font-semibold leading-snug text-white">
              Engineering Digital Experiences.
              <br />
              Enabling Business Growth.
            </p>
            <div className="mt-7">
              <Contact dark />
            </div>
          </div>
          <Columns dark />
        </div>
      </div>
      <Legal dark />
    </footer>
  );
}
