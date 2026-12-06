import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: "Official Amazon Associates Affiliate Disclosure for AquariumBudget.com.",
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure` },
};

export default function AffiliateDisclosurePage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 max-w-3xl prose prose-slate">
        <h1>Amazon Affiliate Disclosure</h1>
        <p>
          <strong>aquariumbudget.com</strong> is owned and operated by <strong>{OWNER_NAME}</strong>, domiciled in{" "}
          <strong>{OWNER_LOCATION}</strong> (<a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>).
        </p>
        <p>
          <strong>As an Amazon Associate, AquariumBudget.com earns from qualifying purchases.</strong>
        </p>
        <p>
          AquariumBudget.com participates in the Amazon Services LLC Associates Program (tracking ID{" "}
          <code>aquariumbudget-20</code> for Amazon.com USA and <code>aquariumbudget-21</code> for Amazon.es Spain), an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and affiliated sites.
        </p>
        <h2>Editorial Independence</h2>
        <p>
          Affiliate commissions never increase the price you pay on Amazon. Our product comparisons, wattage calculations, and maintenance cost tables are written independently to help US freshwater aquarium hobbyists minimize long-term running expenses.
        </p>
      </main>
      <Footer />
    </>
  );
}
