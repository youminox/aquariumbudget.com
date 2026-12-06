import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AquariumCostCalculator from "@/components/AquariumCostCalculator";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdSlot from "@/components/AdSlot";
import { JsonLd } from "@/components/Breadcrumbs";
import { AQUARIUM_CATALOG } from "@/lib/amazon";
import { getAllArticles } from "@/lib/articles";
import { CLUSTERS, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "AquariumBudget — US Freshwater Aquarium Cost Calculator & Gear Guide",
  description:
    "Plan your US freshwater aquarium budget before you buy. Compare 5 to 125-gallon setup costs, monthly electricity, food, water treatment, and top Amazon gear.",
  alternates: { canonical: `${SITE_URL}/` },
};

const HOME_FAQS = [
  {
    q: "How much does it cost to set up a freshwater aquarium in the US?",
    a: "A complete 10-gallon starter setup typically costs $190 to $250 including the tank, filter, heater, LED light, substrate, and water test kit. A 20-gallon long setup averages $320 to $380, while a 55-gallon community tank runs $680 to $850 with a sturdy stand.",
  },
  {
    q: "What is the monthly electricity and maintenance cost?",
    a: "At the US average of $0.16/kWh, a 20-gallon tank uses roughly $3.50 to $5.50 per month in electricity and $8 to $11 in food, dechlorinator, and filter media—totaling $12 to $17 per month.",
  },
  {
    q: "Which aquarium equipment saves the most money in Year 1?",
    a: "Choosing a media-basket HOB or canister filter (no disposable cartridges), concentrated dechlorinator like Seachem Prime, and a liquid reagent Master Test Kit instead of paper strips easily saves $120 to $200 in your first 12 months.",
  },
  {
    q: "How does AquariumBudget earn money?",
    a: "We participate in the Amazon Services LLC Associates Program (aquariumbudget-20 / aquariumbudget-21) and display Google AdSense ads so our cost calculators and freshwater guides remain 100% free.",
  },
];

export default function HomePage() {
  const allArticles = getAllArticles();
  const featured = allArticles.slice(0, 6);

  return (
    <>
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#071926] via-[#0b2b42] to-[#005f92] py-16 sm:py-24 text-white">
          <div className="wrap relative z-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-200">
                US Freshwater Aquarium Finance &amp; Gear
              </span>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] tracking-tight">
                Know the Real Cost of Your Freshwater Aquarium Before You Buy.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-sky-100/90 max-w-2xl leading-relaxed">
                Compare 5 to 125-gallon setups side-by-side. Estimate your initial tank &amp; equipment investment, monthly US electricity bill, food, water conditioner, and full Year 1 ownership cost.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="#calculator"
                  className="rounded-full bg-amber-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg hover:bg-amber-300 transition"
                >
                  Launch Cost Calculator ↓
                </a>
                <Link
                  href="/filters-filtration-media"
                  className="rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition"
                >
                  Compare Filters &amp; Gear
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
              <p className="text-xs font-extrabold uppercase tracking-wider text-sky-200 mb-4">
                Typical US Year-1 Ownership Benchmarks
              </p>
              <div className="space-y-3 text-sm">
                {[
                  { size: "10 Gallon Starter", setup: "$215", mo: "$11/mo", yr1: "$347" },
                  { size: "20 Gallon Long", setup: "$335", mo: "$15/mo", yr1: "$515" },
                  { size: "40 Gallon Breeder", setup: "$551", mo: "$24/mo", yr1: "$839" },
                  { size: "75 Gallon Showcase", setup: "$1,044", mo: "$41/mo", yr1: "$1,536" },
                ].map((row) => (
                  <div
                    key={row.size}
                    className="flex items-center justify-between rounded-2xl bg-slate-950/35 px-4 py-3 border border-white/10"
                  >
                    <div>
                      <p className="font-extrabold text-white">{row.size}</p>
                      <p className="text-xs text-sky-200">
                        Setup {row.setup} · {row.mo}
                      </p>
                    </div>
                    <span className="rounded-lg bg-emerald-400/20 px-2.5 py-1 text-xs font-extrabold text-emerald-200">
                      {row.yr1} Yr 1
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Calculator */}
        <section className="wrap -mt-8 relative z-20" data-reveal>
          <AquariumCostCalculator />
        </section>

        <div className="wrap">
          <AdSlot slot="home-top" />
        </div>

        {/* 10 Semantic Clusters */}
        <section className="wrap py-12" data-reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                Complete Knowledge Base
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-1">
                Explore All 10 Freshwater Aquarium Budget Silos
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Deep step-by-step cost guides paired with unbiased Amazon gear comparisons.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CLUSTERS.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                className="spot rounded-2xl border border-slate-200 bg-white p-5 hover:border-sky-300 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-xl border border-sky-100">
                    {c.icon}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900">{c.name}</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{c.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Amazon Equipment Showcase */}
        <section className="wrap" data-reveal>
          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle="Essential Low-Running-Cost Freshwater Gear"
            sectionSubtitle="Our highest-value picks on Amazon for reliable US aquarium setups"
            products={[
              AQUARIUM_CATALOG.AQUACLEAR_HOB,
              AQUARIUM_CATALOG.EHEIM_JAGER_HEATER,
              AQUARIUM_CATALOG.API_MASTER_TEST_KIT,
            ]}
          />
        </section>

        {/* Featured Guides */}
        {featured.length > 0 && (
          <section className="wrap py-10" data-reveal>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">
              Latest Cost Guides &amp; Equipment Reviews
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.cluster}/${art.slug}`}
                  className="spot group rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-sky-300 hover:shadow-md transition"
                >
                  <div className="aspect-[3/2] bg-slate-100 overflow-hidden">
                    <img
                      src={art.featuredImage}
                      alt={art.imageAlt}
                      width={600}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
                      {art.type === "transactional" ? "Buyer's Guide" : "Cost Guide"}
                    </span>
                    <h3 className="mt-1 text-base font-extrabold text-slate-900 leading-snug">
                      {art.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                      {art.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Home FAQ */}
        <section className="wrap py-10 max-w-4xl" data-reveal>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-5">
            {SITE_NAME} Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <summary className="cursor-pointer list-none font-bold text-slate-900 flex items-center justify-between gap-2">
                  <span>{f.q}</span>
                  <span className="text-sky-600 text-lg">+</span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
