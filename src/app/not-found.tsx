import { Chrome } from "@/components/chrome";
import { ButtonLink, PageHero } from "@/components/ui";
import { getActive } from "@/lib/content";

export default function NotFound() {
  return (
    <Chrome design={getActive().design}>
      <PageHero
        eyebrow="Error 404"
        title="We Couldn't Find That Page."
        lead="The page may have moved or the address may be mistyped. These links will get you back on track."
      >
        <ButtonLink href="/" variant="light">
          Back to Home
        </ButtonLink>
        <ButtonLink href="/services" variant="outlineLight" arrow={false}>
          Explore Our Services
        </ButtonLink>
        <ButtonLink href="/contact" variant="outlineLight" arrow={false}>
          Contact Us
        </ButtonLink>
      </PageHero>
    </Chrome>
  );
}
