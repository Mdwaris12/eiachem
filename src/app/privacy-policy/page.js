import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

const TITLE = "Privacy Policy";
const DESCRIPTION = `How ${siteConfig.name} collects, uses and protects your information.`;

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/privacy-policy" });

export default function PrivacyPolicyPage() {
  const [email] = siteConfig.contact.emails;

  return (
    <LegalPage slug="privacy-policy" title={TITLE} description={DESCRIPTION}>
      <p>
        This Privacy Policy explains how {siteConfig.legalName} (&ldquo;{siteConfig.name}&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles information when you use {siteConfig.url}.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Details you share with us:</strong> when you request a quote or send an enquiry, you
          enter your name, organisation, contact number, email address and delivery address. This
          information is placed into a WhatsApp message that you choose to send to us.
        </li>
        <li>
          <strong>Information saved in your browser:</strong> your quote list and form details are
          stored in your own browser (local storage) so they are available on your next visit. We do
          not receive this data unless you send a quote request.
        </li>
        <li>
          <strong>Usage information:</strong> we use analytics tools such as Google Analytics and
          Microsoft Clarity to understand how visitors use the website, for example which pages are
          viewed and which buttons are clicked. These tools may use cookies.
        </li>
      </ul>

      <h2>How we use information</h2>
      <ul>
        <li>To respond to quote requests and enquiries</li>
        <li>To process and deliver orders</li>
        <li>To improve the website and our product range</li>
        <li>To meet legal, tax and regulatory obligations</li>
      </ul>

      <h2>Sharing of information</h2>
      <p>
        We do not sell your personal information. We share it only with service providers who help us
        run our business (such as delivery partners and analytics providers) or when required by law.
        Messages you send on WhatsApp are also subject to WhatsApp&rsquo;s own privacy policy.
      </p>

      <h2>Cookies</h2>
      <p>
        Analytics tools may set cookies in your browser. You can block or delete cookies in your
        browser settings. The website will continue to work without them.
      </p>

      <h2>Data retention and security</h2>
      <p>
        We keep enquiry and order information only as long as needed for the purposes above and for
        our legal obligations, and we take reasonable measures to protect it.
      </p>

      <h2>Your choices</h2>
      <p>
        You can clear your saved quote list and form details at any time by clearing your browser
        data. To ask about, correct or delete information you have sent us, please contact us.
      </p>

      <h2>Contact</h2>
      <p>
        For privacy questions, email{" "}
        {email ? <a href={`mailto:${email.address}`}>{email.address}</a> : "us"} or visit our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}