import Link from "next/link";
import { LegalPage } from "@/components/legal";
import { site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: `How ${site.legalName} collects, uses and protects information submitted through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" crumb="Privacy Policy">
      <p>
        This policy explains how {site.legalName} (&ldquo;Lotus&rdquo;, &ldquo;we&rdquo;) handles information collected
        through this website.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Information you provide.</strong> When you submit the contact form we receive your name, email
          address, and any company name, phone number, budget range and project details you choose to share.
        </li>
        <li>
          <strong>Usage information.</strong> If analytics are enabled on this website, we may collect general
          information about visits, such as pages viewed and approximate location, to understand how the site is used.
        </li>
      </ul>

      <h2>How we use information</h2>
      <ul>
        <li>To respond to your inquiry and discuss a potential engagement.</li>
        <li>To maintain and improve this website.</li>
        <li>To meet legal obligations that apply to us.</li>
      </ul>
      <p>We do not sell personal information.</p>

      <h2>Sharing</h2>
      <p>
        We share information only with service providers who help us operate this website and respond to inquiries,
        and where required by law.
      </p>

      <h2>Retention</h2>
      <p>We keep inquiry details for as long as needed to respond and to maintain a record of our correspondence.</p>

      <h2>Your choices</h2>
      <p>
        You may ask us to access, correct or delete the personal information you have submitted. To make a request,
        please use the <Link href="/contact">contact page</Link>.
      </p>

      <h2>Lotus products</h2>
      <p>
        Lotus products such as YatraHyve and Simrayu operate their own websites and applications, which are governed
        by their own privacy policies.
      </p>

      <h2>Changes</h2>
      <p>We may update this policy from time to time. The current version will always be available on this page.</p>
    </LegalPage>
  );
}
