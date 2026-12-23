import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for AquariumBudget.com, owned by CARLOS EDEN LINGAN BORJA.",
  alternates: { canonical: `${SITE_URL}/terms-of-service` },
};

export default function TermsOfServicePage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 max-w-3xl prose prose-slate">
        <h1>Terms of Service</h1>
        <p>
          By accessing <strong>aquariumbudget.com</strong>, owned by <strong>{OWNER_NAME}</strong> ({OWNER_LOCATION}, email:{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>), you agree to these Terms of Service.
        </p>
        <h2>1. Informational &amp; Budgeting Purpose</h2>
        <p>
          All cost calculators, US electricity rate estimates, equipment comparisons, and freshwater aquarium care guides on aquariumbudget.com are provided for general educational and budgeting purposes. Retail prices, shipping fees, and utility rates vary by state and retailer.
        </p>
        <h2>2. Intellectual Property</h2>
        <p>
          All original articles, calculator tools, graphics, and site code on aquariumbudget.com belong to {OWNER_NAME} and may not be republished without prior written permission.
        </p>
        <h2>3. Limitation of Liability</h2>
        <p>
          We strive for accurate wattage, gallon, and water-chemistry guidance, but aquariumbudget.com and {OWNER_NAME} are not liable for livestock loss, equipment failure, or third-party product changes. Always verify manufacturer instructions before installing aquarium electrical hardware.
        </p>
      </main>
      <Footer />
    </>
  );
}
