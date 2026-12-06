import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AquariumCostCalculator from "@/components/AquariumCostCalculator";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdSlot from "@/components/AdSlot";
import { AQUARIUM_CATALOG } from "@/lib/amazon";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Freshwater Aquarium Cost Calculator (5 to 125 Gallons)",
  description:
    "Compare freshwater aquarium startup costs, monthly electricity & supply bills, and Year-1 budgets across 5 to 125-gallon tanks in the United States.",
  alternates: { canonical: `${SITE_URL}/calculator` },
};

export default function CalculatorPage() {
  return (
    <>
      <Header />
      <main className="wrap py-10">
        <AquariumCostCalculator />
        <AdSlot slot="calculator-mid" />
        <AmazonAffiliateBox
          variant="showcase"
          sectionTitle="Most Cost-Effective Equipment for Any Tank Size"
          sectionSubtitle="Verified Amazon gear that minimizes monthly media and electricity costs"
          products={[
            AQUARIUM_CATALOG.AQUACLEAR_HOB,
            AQUARIUM_CATALOG.SEACHEM_PRIME,
            AQUARIUM_CATALOG.API_MASTER_TEST_KIT,
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
