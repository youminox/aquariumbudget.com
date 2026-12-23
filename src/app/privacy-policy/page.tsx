import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for AquariumBudget.com, owned by CARLOS EDEN LINGAN BORJA.",
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="wrap py-12 max-w-3xl prose prose-slate">
        <h1>Privacy Policy</h1>
        <p>
          <strong>Effective Date:</strong> December 2026
        </p>
        <p>
          This Privacy Policy explains how <strong>aquariumbudget.com</strong>, owned and operated by{" "}
          <strong>{OWNER_NAME}</strong>, domiciled in <strong>{OWNER_LOCATION}</strong> (contact email:{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>), collects, uses, and protects information when you visit our website.
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          We do not require user registration to use our Freshwater Aquarium Cost Calculator or read our guides. When you use our AI Chat Advisor, messages and an anonymous browser visitor identifier are stored in our database solely to provide aquarium budgeting answers and improve service quality.
        </p>
        <h2>2. Cookies, Google AdSense &amp; Analytics</h2>
        <p>
          Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visit to aquariumbudget.com and/or other sites on the Internet. You may opt out of personalized advertising by visiting{" "}
          <a href="https://www.google.com/settings/ads" rel="noopener noreferrer" target="_blank">
            Google Ads Settings
          </a>.
        </p>
        <h2>3. Amazon Associates Links</h2>
        <p>
          Clicking an Amazon product link redirects you to Amazon.com or Amazon.es with our affiliate tracking tag. Amazon may set cookies to attribute qualifying purchases in accordance with Amazon&apos;s Privacy Notice.
        </p>
        <h2>4. Your Rights &amp; Contact</h2>
        <p>
          To request deletion of chat session data or ask privacy questions, contact{" "}
          <strong>{OWNER_NAME}</strong> at <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
