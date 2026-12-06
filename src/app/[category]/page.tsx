import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdSlot from "@/components/AdSlot";
import { getProductsForCluster } from "@/lib/amazon";
import { getArticlesInCluster } from "@/lib/articles";
import { CLUSTERS, getClusterBySlug, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const exists = CLUSTERS.some((c) => c.slug === category);
  if (!exists) return {};
  const meta = getClusterBySlug(category);
  const url = `${SITE_URL}/${meta.slug}`;

  return {
    title: `${meta.name} — Freshwater Aquarium Cost & Gear Guides`,
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${meta.name} | AquariumBudget`,
      description: meta.description,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!CLUSTERS.some((c) => c.slug === category)) {
    notFound();
  }

  const meta = getClusterBySlug(category);
  const articles = getArticlesInCluster(category);
  const transactional = articles.filter((a) => a.type === "transactional");
  const informational = articles.filter((a) => a.type === "informational");
  const products = getProductsForCluster(category);

  return (
    <>
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: meta.name,
              item: `${SITE_URL}/${meta.slug}`,
            },
          ],
        }}
      />

      <main className="wrap py-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: meta.name }]} />

        <header className="rounded-3xl bg-gradient-to-br from-[#0b2538] to-[#0077b6] p-7 sm:p-10 text-white mb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
            {meta.icon} Freshwater Silo
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold">{meta.name}</h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-sky-100">
            {meta.description}
          </p>
        </header>

        <AmazonAffiliateBox
          variant="showcase"
          sectionTitle={`Top Amazon Gear for ${meta.shortName}`}
          sectionSubtitle="Compare US & Spain pricing with automatic affiliate routing"
          products={products}
        />

        <AdSlot slot="category-mid" />

        {transactional.length > 0 && (
          <section className="my-10">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-5">
              Equipment Reviews &amp; Buyer&apos;s Guides ({transactional.length})
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {transactional.map((art) => (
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
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition"
                    />
                  </div>
                  <div className="p-4">
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-900 uppercase">
                      Buyer&apos;s Guide
                    </span>
                    <h3 className="mt-2 text-base font-extrabold text-slate-900 leading-snug">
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

        {informational.length > 0 && (
          <section className="my-10">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-5">
              Cost Breakdowns &amp; How-To Guides ({informational.length})
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {informational.map((art) => (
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
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition"
                    />
                  </div>
                  <div className="p-4">
                    <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-extrabold text-sky-900 uppercase">
                      Budget Guide
                    </span>
                    <h3 className="mt-2 text-base font-extrabold text-slate-900 leading-snug">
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
      </main>

      <Footer />
    </>
  );
}
