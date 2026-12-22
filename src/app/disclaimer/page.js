import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

const TITLE = "Disclaimer";
const DESCRIPTION = `Important information about products and content on the ${siteConfig.name} website.`;

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/disclaimer" });

export default function DisclaimerPage() {
  return (
    <LegalPage slug="disclaimer" title={TITLE} description={DESCRIPTION}>
      <h2>For laboratory and industrial use only</h2>
      <p>
        All products sold by {siteConfig.name} are intended for laboratory, research, educational and
        industrial use only. They are not intended for use as food, drugs, cosmetics, household
        products or for any personal use.
      </p>

      <h2>Safety</h2>
      <p>
        Many chemicals are hazardous. Always read the safety data sheet (SDS) before handling a
        product, use suitable protective equipment and follow applicable safety regulations. Hazard
        information on this website is a summary and does not replace the SDS.
      </p>

      <h2>Accuracy of information</h2>
      <p>
        Product specifications, CAS numbers, formulas, images and articles are provided for general
        information and are based on manufacturer data. While we try to keep them accurate, we do not
        guarantee that all information is complete or current. Please confirm critical specifications
        with the certificate of analysis or with our team before use.
      </p>

      <h2>Trademarks</h2>
      <p>
        Brand names and logos shown on this website belong to their respective owners and are used
        only to identify the products we supply.
      </p>

      <h2>External links</h2>
      <p>
        Links to other websites are provided for convenience. We are not responsible for their
        content.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions about a product, please <Link href="/contact">contact us</Link>.
      </p>
    </LegalPage>
  );
}