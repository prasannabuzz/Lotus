import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/ui";
import { services, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us",
  description:
    "Tell Lotus Digital Technology about your project. Talk to our team about software development, AI and automation, digital marketing or technology consulting.",
  path: "/contact",
});

const steps = [
  { title: "You tell us about your project", text: "Share as much or as little as you have. A rough idea is enough to start." },
  { title: "We review and respond", text: "The right person on our team reads your inquiry and replies by email." },
  { title: "We talk it through", text: "A conversation to understand your goals, ask questions and agree a sensible next step." },
];

export default function ContactPage() {
  const { email, phone, whatsapp, address } = site.contact;

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's Discuss Your Project."
        lead="Whether you're planning a new digital product, modernizing your business systems or exploring AI opportunities, our team is ready to help."
        crumbs={[{ label: "Contact Us" }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-3xl font-bold">Start a conversation</h2>
            <p className="mt-3 max-w-xl leading-relaxed">
              Fill in the form and we will get back to you. Fields marked optional can be left blank.
            </p>
            <div className="mt-9">
              <ContactForm services={services.map((s) => ({ slug: s.slug, title: s.title }))} />
            </div>
          </div>

          <aside className="space-y-10">
            <div>
              <h2 className="text-xl font-bold">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-xs font-bold tabular-nums text-purple">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-bold">{s.title}</h3>
                      <p className="mt-1 text-[0.95rem] leading-relaxed">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-navy p-8 text-white">
              <h2 className="text-xl font-bold !text-white">Contact details</h2>
              <ul className="mt-6 space-y-4 text-white/80">
                {email && (
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                    <a href={`mailto:${email}`} className="hover:text-white">
                      {email}
                    </a>
                  </li>
                )}
                {phone && (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                    <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-white">
                      {phone}
                    </a>
                  </li>
                )}
                {whatsapp && (
                  <li className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                    <a
                      href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      Chat on WhatsApp
                    </a>
                  </li>
                )}
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                  <span>
                    {site.legalName}
                    <br />
                    {address ? `${address}, ${site.country}` : site.country}
                  </span>
                </li>
              </ul>
              {site.social.length > 0 && (
                <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-sm">
                  {site.social.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/80 underline-offset-4 hover:text-white hover:underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
