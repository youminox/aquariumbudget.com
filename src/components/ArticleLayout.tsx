import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdSlot from "@/components/AdSlot";
import { getProductsForCluster, buildAmazonSearchUrl } from "@/lib/amazon";
import { ArticleData } from "@/lib/articles";
import { getClusterBySlug, organizationLd, SITE_NAME, SITE_URL } from "@/lib/site";

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleData[];
}) {
  const clusterMeta = getClusterBySlug(article.cluster);
  const products = getProductsForCluster(article.cluster, article.amazonProductFocus);
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}`;
  const isTransactional = article.type === "transactional";

  const breadcrumbLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterMeta.name,
        item: `${SITE_URL}/${article.cluster}`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleLd = {
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: `${SITE_URL}${article.featuredImage}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: organizationLd(),
  };

  const faqLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  const itemListLd =
    isTransactional && article.commercialPicks && article.commercialPicks.length > 0
      ? {
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.commercialPicks.map((pick) => ({
            "@type": "ListItem",
            position: pick.rank,
            item: {
              "@type": "Product",
              name: pick.name,
              description: `${pick.bestFor} (${pick.priceRange})`,
            },
          })),
        }
      : null;

  const graph = [breadcrumbLd, articleLd, ...(faqLd ? [faqLd] : []), ...(itemListLd ? [itemListLd] : [])];

  return (
    <>
      <ReadingProgress />
      <Header />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />

      <main className="wrap py-8 sm:py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: clusterMeta.name, href: `/${article.cluster}` },
            { label: article.title },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <article className="min-w-0">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Link
                  href={`/${article.cluster}`}
                  className="rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-900 hover:bg-sky-200 transition"
                >
                  {clusterMeta.icon} {clusterMeta.shortName}
                </Link>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                  {isTransactional ? "Buyer's Guide & Comparison" : "Budget & Care Guide"}
                </span>
                <span className="text-xs text-slate-500">
                  {article.readTime} · Updated {article.updatedAt}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                {article.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                {article.excerpt}
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                <img
                  src={article.featuredImage}
                  alt={article.imageAlt}
                  width={1200}
                  height={800}
                  className="w-full h-auto object-cover"
                />
              </div>
            </header>

            {/* Key Takeaways */}
            {article.keyTakeaways && article.keyTakeaways.length > 0 && (
              <section className="mb-8 rounded-2xl border border-sky-200 bg-sky-50/70 p-5 sm:p-6">
                <h2 className="text-base font-extrabold text-slate-900 mb-3">
                  Key Cost &amp; Setup Takeaways
                </h2>
                <ul className="space-y-2 text-sm text-slate-700">
                  {article.keyTakeaways.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-sky-600 font-extrabold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Transactional Comparison Table */}
            {isTransactional && article.commercialPicks && article.commercialPicks.length > 0 && (
              <section className="mb-10">
                <h2 className="text-2xl font-extrabold text-slate-900 mb-4">
                  Quick Comparison: Top Recommended Models
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-900 text-white">
                      <tr>
                        <th className="px-4 py-3 font-bold">Pick</th>
                        <th className="px-4 py-3 font-bold">Model</th>
                        <th className="px-4 py-3 font-bold">Best For</th>
                        <th className="px-4 py-3 font-bold">Specs / Wattage</th>
                        <th className="px-4 py-3 font-bold">US Price</th>
                        <th className="px-4 py-3 font-bold">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {article.commercialPicks.map((pick) => (
                        <tr key={pick.rank} className="hover:bg-sky-50/40">
                          <td className="px-4 py-3 font-extrabold text-sky-800 whitespace-nowrap">
                            {pick.badge}
                          </td>
                          <td className="px-4 py-3 font-bold text-slate-900">{pick.name}</td>
                          <td className="px-4 py-3 text-slate-600">{pick.bestFor}</td>
                          <td className="px-4 py-3 text-slate-600">{pick.wattageOrSpec}</td>
                          <td className="px-4 py-3 font-bold text-slate-900 whitespace-nowrap">
                            {pick.priceRange}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <a
                              href={buildAmazonSearchUrl(pick.amazonQuery, "US")}
                              target="_blank"
                              rel="nofollow sponsored noopener noreferrer"
                              className="inline-block rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
                            >
                              Amazon →
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Detailed Commercial Pick Cards */}
                <div className="mt-8 space-y-5">
                  {article.commercialPicks.map((pick) => (
                    <div
                      key={pick.rank}
                      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-900">
                          #{pick.rank} · {pick.badge}
                        </span>
                        <span className="text-sm font-extrabold text-slate-900">
                          {pick.priceRange}
                        </span>
                      </div>
                      <h3 className="text-xl font-extrabold text-slate-900">{pick.name}</h3>
                      <p className="text-sm text-slate-600 mt-1">
                        <strong>Best for:</strong> {pick.bestFor} · <strong>Specs:</strong>{" "}
                        {pick.wattageOrSpec}
                      </p>

                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl bg-emerald-50/70 p-3.5 border border-emerald-200/70">
                          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 mb-2">
                            Pros
                          </p>
                          <ul className="space-y-1 text-xs text-slate-700">
                            {pick.pros.map((pro, idx) => (
                              <li key={idx}>✓ {pro}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-xl bg-rose-50/60 p-3.5 border border-rose-200/70">
                          <p className="text-xs font-extrabold uppercase tracking-wider text-rose-900 mb-2">
                            Cons
                          </p>
                          <ul className="space-y-1 text-xs text-slate-700">
                            {pick.cons.map((con, idx) => (
                              <li key={idx}>• {con}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-4">
                        <a
                          href={buildAmazonSearchUrl(pick.amazonQuery, "US")}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-amber-300 transition"
                        >
                          Check Current Price on Amazon →
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <AmazonAffiliateBox
              variant="inline"
              sectionTitle="Recommended Aquarium Equipment"
              sectionSubtitle="Top-rated gear matched to this guide"
              products={products}
            />

            <AdSlot slot="article-top" />

            {/* Article Body Sections */}
            <div className="space-y-8 text-slate-700 leading-relaxed">
              {article.sections.map((sec, idx) => (
                <section key={idx}>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                    {sec.heading}
                  </h2>
                  <div className="space-y-3 text-base">
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-3 space-y-2 rounded-xl bg-slate-50 p-4 border border-slate-200/80 text-sm">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <span className="text-sky-600 font-bold">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.table && (
                    <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-slate-100 text-slate-900">
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h} className="px-4 py-2.5 font-extrabold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-2.5 text-slate-700">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {isTransactional && article.buyersGuideChecklist && article.buyersGuideChecklist.length > 0 && (
              <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-xl font-extrabold text-slate-900 mb-3">
                  Buyer&apos;s Guide Checklist Before Ordering
                </h2>
                <ul className="space-y-2 text-sm text-slate-700">
                  {article.buyersGuideChecklist.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <AmazonAffiliateBox
              variant="showcase"
              sectionTitle="Compare Top Amazon Gear for This Setup"
              sectionSubtitle="Automatically routes to Amazon.com (US) or Amazon.es (Spain)"
              products={products}
            />

            <AdSlot slot="article-bottom" />

            {/* FAQ Section */}
            {article.faqs && article.faqs.length > 0 && (
              <section className="mt-10">
                <h2 className="text-2xl font-extrabold text-slate-900 mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq, idx) => (
                    <details
                      key={idx}
                      className="group rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                    >
                      <summary className="cursor-pointer list-none font-bold text-slate-900 flex items-center justify-between gap-2">
                        <span>{faq.q}</span>
                        <span className="text-sky-600 text-lg">+</span>
                      </summary>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Internal Linking Cluster Block */}
            {related.length > 0 && (
              <section className="mt-12 border-t border-slate-200 pt-8">
                <h2 className="text-xl font-extrabold text-slate-900 mb-4">
                  Related Guides in {clusterMeta.name}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {related.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/${rel.cluster}/${rel.slug}`}
                      className="rounded-2xl border border-slate-200 bg-white p-4 hover:border-sky-300 hover:shadow-sm transition"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                        {rel.type === "transactional" ? "Buying Guide" : "Cost & Care Guide"}
                      </span>
                      <h3 className="mt-1 text-sm font-extrabold text-slate-900 leading-snug">
                        {rel.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="sticky top-22 space-y-6">
              <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-[#0b2538] to-[#0077b6] p-5 text-white shadow-md">
                <h3 className="text-base font-extrabold">Calculate Your Tank Budget</h3>
                <p className="mt-1.5 text-xs text-sky-100 leading-relaxed">
                  Compare 5 to 125-gallon freshwater aquarium setup, electricity, and first-year costs.
                </p>
                <Link
                  href="/calculator"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300 transition"
                >
                  Open Cost Calculator →
                </Link>
              </div>

              <AmazonAffiliateBox
                variant="sidebar"
                sectionTitle="Top Amazon Picks"
                sectionSubtitle="Curated for freshwater US tanks"
                products={products}
              />

              <AdSlot slot="sidebar" minHeightClass="min-h-[250px]" />
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
