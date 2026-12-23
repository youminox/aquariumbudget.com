import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OWNER_LOCATION, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Site Owner & Publisher",
  description:
    "Official ownership disclosure, editorial standards, business trajectory, and contact details for CARLOS EDEN LINGAN BORJA (Charlie Lingan), owner of AquariumBudget.com.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) | ${SITE_NAME}.com`,
    description:
      "Meet the founder, legal owner, and editorial director behind AquariumBudget.com's US freshwater aquarium cost calculators and gear guides.",
  },
};

const ownerProfileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${CANONICAL_URL}#profilepage`,
  url: CANONICAL_URL,
  name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_NAME}.com`,
  description:
    "Verified publisher identity, editorial accountability, and direct contact information for AquariumBudget.com.",
  inLanguage: "en-US",
  isPartOf: {
    "@type": "WebSite",
    name: `${SITE_NAME}.com`,
    url: `${SITE_URL}/`,
  },
  mainEntity: {
    "@type": "Person",
    "@id": `${CANONICAL_URL}#person`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    jobTitle: "Founder, Legal Owner & Editorial Director",
    description:
      "Digital entrepreneur, independent publisher, and creator of practical US freshwater aquarium cost calculators at AquariumBudget.com.",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
    knowsAbout: [
      "Freshwater aquarium setup and monthly running cost modeling",
      "Aquarium heater and filter kWh electricity budgeting",
      "Consumer gear comparisons and independent digital publishing",
    ],
  },
};

export default function OwnerProfilePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ownerProfileSchema) }}
      />
      <Header />

      <main className="wrap py-10 sm:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 text-xs font-medium text-slate-500">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#0077b6] hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-[#0b1f2e]">Site Owner &amp; Publisher</li>
          </ol>
        </nav>

        {/* Variant 1: Aquatic Navy Hero Banner */}
        <section className="overflow-hidden rounded-3xl border border-[#0093dd]/25 bg-gradient-to-br from-[#0b1f2e] via-[#0d334d] to-[#0077b6] p-7 text-white shadow-lg sm:p-11">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8cc63f]/40 bg-[#8cc63f]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#d9f99d]">
                Official Publisher &amp; E-E-A-T Profile
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                CARLOS EDEN LINGAN BORJA
              </h1>
              <p className="mt-2 text-base font-semibold text-[#bae6fd] sm:text-lg">
                Better known as Charlie Lingan · Founder, Legal Owner &amp; Editorial Director of{" "}
                {SITE_NAME}.com
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                This official disclosure identifies the legal owner, editorial leadership, and
                monetization governance of <strong>aquariumbudget.com</strong> in full alignment
                with Google E-E-A-T standards, Google AdSense publisher requirements, and the Amazon
                Associates Operating Agreement.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3 lg:flex-col lg:items-end">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-xs backdrop-blur-xs">
                <p className="uppercase tracking-wider text-sky-200/80">Domicile</p>
                <p className="mt-0.5 text-sm font-bold text-white">{OWNER_LOCATION}</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-xs backdrop-blur-xs">
                <p className="uppercase tracking-wider text-sky-200/80">Official Contact</p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-0.5 block text-sm font-bold text-[#d9f99d] underline decoration-[#8cc63f]/70 underline-offset-2 hover:text-white"
                >
                  info@charlielingan.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Main 2-Column Editorial Layout */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Primary Content Column (8 cols) */}
          <div className="space-y-8 lg:col-span-8">
            {/* (a) Clear Owner Identity & Governance */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-2xl font-extrabold text-[#0b1f2e]">
                Ownership Transparency &amp; Editorial Independence
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                <p>
                  <strong>aquariumbudget.com</strong> is wholly owned, published, and directed by{" "}
                  <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>. He
                  serves as the legal owner, founder, and editorial director responsible for the
                  site&apos;s budgeting formulas, electricity-rate models, and freshwater aquarium
                  gear guides.
                </p>
                <p>
                  To keep our interactive calculators and equipment comparisons free for hobbyists,
                  {SITE_NAME}.com participates in <strong>Google AdSense</strong> and the{" "}
                  <strong>Amazon Associates Program</strong> under the{" "}
                  <strong>Amazon Associates Operating Agreement</strong>. Commercial monetization
                  never determines our gear rankings, filter cost math, or wattage recommendations:
                  every guide is structured around verifiable product specs and real long-term value
                  for aquarium keepers.
                </p>
              </div>
            </section>

            {/* (b) Real Purpose Adapted to AquariumBudget.com */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-2xl font-extrabold text-[#0b1f2e]">
                Why AquariumBudget.com Was Built
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                <p>
                  New and returning US freshwater aquarists often price out a glass tank and stand,
                  only to be blindsided by everything required to keep fish and live plants
                  thriving: reliable heaters sized to room temperature drops, biological filter
                  media, full-spectrum LED lighting, liquid ammonia/nitrite/nitrate test kits,
                  water conditioners, and 24/7 monthly kilowatt-hour charges.
                </p>
                <p>
                  {SITE_NAME}.com was designed to eliminate that guesswork. Whether you are
                  budgeting a 5-gallon desktop betta setup, a 29-gallon planted community tank, or a
                  75-gallon cichlid aquarium, our gallon-by-gallon calculators and equipment guides
                  break down realistic upfront startup expenses, monthly utility and supply bills,
                  and full first-year ownership costs—helping hobbyists avoid low-quality starter
                  gear that ends up replaced twice.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#0093dd]/20 bg-[#edf7fd] p-4">
                  <p className="text-sm font-extrabold text-[#0077b6]">Startup &amp; Year-1 Math</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Itemized tank, filtration, heater, substrate, lighting, and water-testing totals.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#0093dd]/20 bg-[#edf7fd] p-4">
                  <p className="text-sm font-extrabold text-[#0077b6]">US Electricity Modeling</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Realistic heater duty-cycle, pump wattage, and LED photoperiod kWh estimates.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#0093dd]/20 bg-[#edf7fd] p-4">
                  <p className="text-sm font-extrabold text-[#0077b6]">Buy-Once Gear Guides</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Practical comparisons focused on durability, low media cost, and fish safety.
                  </p>
                </div>
              </div>
            </section>

            {/* (e) Contextual Official Personal Website Block (EXACTLY ONE external dofollow link) */}
            <section className="rounded-3xl border border-[#0093dd]/25 bg-[#edf7fd] p-6 shadow-xs sm:p-8">
              <h2 className="text-xl font-extrabold text-[#0b1f2e]">
                Publisher Background &amp; Official Personal Website
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-800 sm:text-base">
                AquariumBudget.com is part of an independent portfolio of practical consumer tools
                and specialized digital publications created for everyday decision-making. Readers,
                collaborators, or media contacts who wish to{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-[#0077b6] underline decoration-[#0093dd] decoration-2 underline-offset-2 hover:text-[#0b1f2e]"
                >
                  learn more about Charlie Lingan
                </a>{" "}
                can visit his official personal website to explore his broader entrepreneurial work
                and digital projects.
              </p>
            </section>
          </div>

          {/* Sidebar Column (4 cols) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* (c) Business Trajectory Card (ZERO external links to brands) */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <span className="inline-block rounded-full bg-[#edf7fd] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0077b6]">
                Business Trajectory
              </span>
              <h2 className="mt-3 text-xl font-extrabold text-[#0b1f2e]">
                Entrepreneurial Credentials
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Charlie Lingan is a digital entrepreneur with hands-on experience founding and
                scaling structured brands and specialized web ventures. Key business references in
                his professional trajectory include:
              </p>

              <ul className="mt-4 space-y-3">
                <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <p className="text-sm font-extrabold text-[#0b1f2e]">You Minox</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Digital brand creation and structured e-commerce operations
                  </p>
                </li>
                <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <p className="text-sm font-extrabold text-[#0b1f2e]">Venzzio</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Commercial venture leadership and consumer brand positioning
                  </p>
                </li>
                <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <p className="text-sm font-extrabold text-[#0b1f2e]">Proflimsa</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Operational business governance and real-world service management
                  </p>
                </li>
              </ul>
            </section>

            {/* (d) Direct Official Contact Card */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <span className="inline-block rounded-full bg-[#ecfccb] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#3f6212]">
                Direct Contact
              </span>
              <h2 className="mt-3 text-xl font-extrabold text-[#0b1f2e]">
                Editorial &amp; Business Inquiries
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Have a question about our aquarium electricity math, a product specification update,
                an editorial correction, or a partnership inquiry? Write directly to the owner:
              </p>

              <div className="mt-4 rounded-2xl border border-[#0093dd]/25 bg-[#edf7fd] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Official Email
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-1 block break-all text-base font-extrabold text-[#0077b6] underline decoration-[#0093dd] underline-offset-2 hover:text-[#0b1f2e]"
                >
                  info@charlielingan.com
                </a>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Helpful Site Links
                </p>
                <ul className="mt-2.5 space-y-2 text-sm font-medium text-[#0077b6]">
                  <li>
                    <Link href="/calculator" className="hover:underline">
                      Aquarium Cost Calculator →
                    </Link>
                  </li>
                  <li>
                    <Link href="/affiliate-disclosure" className="hover:underline">
                      Amazon Affiliate Disclosure →
                    </Link>
                  </li>
                  <li>
                    <Link href="/legal-notice" className="hover:underline">
                      Legal Notice &amp; Contact →
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy-policy" className="hover:underline">
                      Privacy Policy →
                    </Link>
                  </li>
                </ul>
              </div>
            </section>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
