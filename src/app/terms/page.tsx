import Link from "next/link";
import { LegalPage } from "@/components/legal";
import { site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms & Conditions",
  description: `Terms governing the use of the ${site.legalName} website.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" crumb="Terms & Conditions">
      <p>
        These terms apply to your use of this website, operated by {site.legalName} (&ldquo;Lotus&rdquo;,
        &ldquo;we&rdquo;). By using the website you agree to them.
      </p>

      <h2>Use of this website</h2>
      <p>
        You may use this website for lawful purposes only. You must not attempt to disrupt it, gain unauthorized
        access to it, or use it to send unsolicited or harmful material.
      </p>

      <h2>Information on this website</h2>
      <p>
        Content on this website is provided for general information about Lotus, its services and its products. It
        does not constitute an offer or a binding commitment. Services are provided under separate written
        agreements with each client.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The Lotus Digital Technology name and logo, the YatraHyve and Simrayu names and brands, and the content of
        this website belong to {site.legalName} or its licensors. You may not reuse them without permission.
      </p>

      <h2>Third-party links</h2>
      <p>
        This website may link to other websites, including the websites of Lotus products. We are not responsible for
        the content of websites we do not operate.
      </p>

      <h2>Liability</h2>
      <p>
        We take care to keep this website accurate and available, but we provide it without warranties of any kind
        and, to the extent permitted by law, we are not liable for loss arising from its use.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Nepal.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent through the <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
