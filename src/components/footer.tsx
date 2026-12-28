import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { products, services, site } from "@/lib/content";
import { Logo } from "./logo";
import { Year } from "./year";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] !text-white/50">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-[0.95rem] text-white/75 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ logoSrc, logoLightSrc }: { logoSrc: string | null; logoLightSrc: string | null }) {
  const { email, phone, address } = site.contact;

  return (
    <footer className="bg-deep text-white">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2.7fr]">
          <div>
            <Link href="/" aria-label="Lotus Digital Technology, home" className="inline-block">
              <Logo src={logoSrc} lightSrc={logoLightSrc} onDark />
            </Link>
            <p className="mt-6 max-w-xs font-display text-lg font-semibold leading-snug text-white">
              Engineering Digital Experiences.
              <br />
              Enabling Business Growth.
            </p>
            <ul className="mt-7 space-y-3 text-[0.95rem] text-white/75">
              {email && (
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                  <a href={`mailto:${email}`} className="hover:text-white">
                    {email}
                  </a>
                </li>
              )}
              {phone && (
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                  <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-white">
                    {phone}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>{address ? `${address}, ${site.country}` : site.country}</span>
              </li>
            </ul>
            {site.social.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/75 underline-offset-4 hover:text-white hover:underline"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <Column
              title="Company"
              links={[
                { label: "About Us", href: "/about" },
                { label: "Our Team", href: "/about#team" },
                { label: "Careers", href: "/careers" },
                { label: "Contact", href: "/contact" },
              ]}
            />
            <Column
              title="Services"
              links={services.map((s) => ({ label: s.footerLabel, href: `/services/${s.slug}` }))}
            />
            <Column
              title="Products"
              links={[
                ...products.map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
                { label: "All Products", href: "/products" },
              ]}
            />
            <Column
              title="Resources"
              links={[
                { label: "Insights", href: "/insights" },
                { label: "Blogs", href: "/insights" },
                { label: "Case Studies", href: "/work" },
                { label: "Industries", href: "/industries" },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {site.legalName} All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
