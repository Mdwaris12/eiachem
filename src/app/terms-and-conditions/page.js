import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { legalConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

const TITLE = "Terms & Conditions";
const DESCRIPTION = `Terms for using the ${siteConfig.name} website and for quotes and orders.`;

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalPage slug="terms-and-conditions" title={TITLE} description={DESCRIPTION}>
      <p>
        These terms apply to your use of {siteConfig.url} and to quotes and orders placed with{" "}
        {siteConfig.legalName}. By using the website you agree to these terms.
      </p>

      <h2>Products and information</h2>
      <p>
        We try to keep product names, specifications, images and documents accurate, but most of this
        data comes from manufacturers and can change without notice. Packaging may also look
        different from the images shown.
      </p>

      <h2>Prices and quotes</h2>
      <ul>
        <li>Prices shown on the website are for reference and may change without notice.</li>
        <li>
          A quote request sent from the website is not an order. The final price, taxes, delivery
          charges and availability are confirmed in our written quotation.
        </li>
        <li>Quotations are valid for the period stated on them.</li>
      </ul>

      <h2>Orders and payment</h2>
      <p>
        An order is accepted only when we confirm it in writing. Payment terms are as stated in the
        quotation or invoice.
      </p>

      <h2>Use and handling of chemicals</h2>
      <ul>
        <li>Products are intended for laboratory, research, educational and industrial use only.</li>
        <li>
          Buyers are responsible for safe storage, handling, use and disposal in line with the safety
          data sheet and applicable laws.
        </li>
        <li>
          Certain chemicals are regulated. We may ask for licences, end-use declarations or other
          documents before supplying them, and we may decline orders that do not meet legal
          requirements.
        </li>
      </ul>

      <h2>Delivery, returns and claims</h2>
      <p>
        Delivery timelines are estimates. Please inspect goods on delivery and report damage, shortage
        or incorrect items within the period stated in our quotation. For safety reasons, opened
        chemicals cannot be returned.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, our liability for any claim relating to a product is limited
        to the price paid for that product. We are not liable for losses arising from misuse or
        improper handling.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India, and courts in {legalConfig.jurisdiction} have
        jurisdiction.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Visit our <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}