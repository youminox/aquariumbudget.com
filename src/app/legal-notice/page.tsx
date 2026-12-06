import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: "Legal Notice and owner contact details for AquariumBudget.com.",
  alternates: { canonical: `${SITE_URL}/legal-notice` },
};

export default function LegalNoticePage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 max-w-3xl prose prose-slate">
        <h1>Legal Notice &amp; Contact</h1>
        <p>
          In accordance with applicable digital publishing transparency standards, the ownership details of{" "}
          <strong>https://aquariumbudget.com</strong> are stated below:
        </p>
        <ul>
          <li>
            <strong>Website Domain:</strong> aquariumbudget.com
          </li>
          <li>
            <strong>Owner / Publisher:</strong> {OWNER_NAME}
          </li>
          <li>
            <strong>Domicile:</strong> {OWNER_LOCATION}
          </li>
          <li>
            <strong>Contact Email:</strong>{" "}
            <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>
          </li>
        </ul>
        <h2>Contact Us</h2>
        <p>
          For editorial corrections, partnership inquiries, advertising questions, or legal notices regarding aquariumbudget.com, please email{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
