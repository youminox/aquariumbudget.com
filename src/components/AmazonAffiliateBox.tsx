"use client";

import { useEffect, useState } from "react";
import {
  AmazonProductRecommendation,
  AmazonStoreRegion,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

interface AmazonAffiliateBoxProps {
  variant: "inline" | "showcase" | "sidebar";
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
}

function GearIcon({ type }: { type: AmazonProductRecommendation["categoryType"] }) {
  const icons: Record<AmazonProductRecommendation["categoryType"], string> = {
    filter: "💧",
    heater: "🌡️",
    light: "💡",
    testkit: "🧪",
    conditioner: "🫧",
    substrate: "🪨",
    food: "🥣",
    maintenance: "🧰",
    tank: "🐠",
  };
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-xl border border-sky-300/60">
      <span aria-hidden="true">{icons[type] ?? "🐠"}</span>
    </div>
  );
}

export default function AmazonAffiliateBox({
  variant,
  sectionTitle,
  sectionSubtitle,
  products,
}: AmazonAffiliateBoxProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const primaryProduct = products[0];
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  if (variant === "inline") {
    const url = buildAmazonUrl(primaryProduct, region);
    return (
      <aside
        aria-label="Recommended aquarium equipment on Amazon"
        className="my-8 rounded-2xl border-2 border-sky-400/70 bg-gradient-to-br from-[#f9fdff] via-[#f0f9ff] to-[#e6f5fe] p-5 sm:p-6 shadow-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-extrabold text-sky-950 border border-sky-400/40">
            {primaryProduct.badge}
          </span>
          <div className="inline-flex items-center gap-1 rounded-full bg-white/95 border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
            <span>Store:</span>
            <button
              type="button"
              onClick={() => setRegion("US")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "US"
                  ? "bg-sky-600 text-white font-extrabold"
                  : "hover:text-slate-900"
              }`}
              title="Amazon USA (aquariumbudget-20)"
            >
              🇺🇸 US
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => setRegion("ES")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "ES"
                  ? "bg-sky-600 text-white font-extrabold"
                  : "hover:text-slate-900"
              }`}
              title="Amazon Spain (aquariumbudget-21)"
            >
              🇪🇸 ES
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <GearIcon type={primaryProduct.categoryType} />
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                {primaryProduct.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1">{primaryProduct.subtitle}</p>
              <p className="text-xs font-bold text-sky-800 mt-1.5">
                Typical US Price: {primaryProduct.priceRangeUS}
              </p>
            </div>
          </div>

          <div className="sm:shrink-0">
            <a
              href={url}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-sm transition hover:from-amber-300 hover:to-amber-400"
            >
              <span>{primaryProduct.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </a>
            <p className="text-[11px] text-slate-500 text-center mt-1.5">
              Affiliate link · {storeName}
            </p>
          </div>
        </div>
      </aside>
    );
  }

  if (variant === "sidebar") {
    return (
      <aside
        aria-label={sectionTitle}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
            Gear Picks
          </span>
          <div className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
            <button
              type="button"
              onClick={() => setRegion("US")}
              className={`px-1.5 py-0.5 rounded cursor-pointer ${region === "US" ? "bg-sky-600 text-white" : ""}`}
            >
              US
            </button>
            <button
              type="button"
              onClick={() => setRegion("ES")}
              className={`px-1.5 py-0.5 rounded cursor-pointer ${region === "ES" ? "bg-sky-600 text-white" : ""}`}
            >
              ES
            </button>
          </div>
        </div>
        <h3 className="text-base font-extrabold text-slate-900">{sectionTitle}</h3>
        <p className="text-xs text-slate-600 mt-1 mb-4">{sectionSubtitle}</p>
        <div className="space-y-3">
          {products.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
            >
              <span className="inline-block rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-900 mb-1.5">
                {p.badge}
              </span>
              <h4 className="text-sm font-bold text-slate-900 leading-snug">{p.title}</h4>
              <p className="text-xs text-slate-600 mt-1">{p.priceRangeUS}</p>
              <a
                href={buildAmazonUrl(p, region)}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300 transition"
              >
                {p.ctaLabel} on {storeName}
              </a>
            </div>
          ))}
        </div>
      </aside>
    );
  }

  return (
    <section
      aria-label={sectionTitle}
      className="my-10 rounded-3xl border border-sky-200 bg-gradient-to-b from-sky-50/80 to-white p-6 sm:p-8 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <span className="inline-block rounded-full bg-sky-600/10 px-3 py-1 text-xs font-extrabold text-sky-900 uppercase tracking-wider">
            Amazon Equipment Comparison
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2">{sectionTitle}</h2>
          <p className="text-sm text-slate-600 mt-1">{sectionSubtitle}</p>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-xs">
          <span>Amazon Store:</span>
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`px-2 py-0.5 rounded-full cursor-pointer transition ${
              region === "US" ? "bg-sky-600 text-white" : "hover:bg-slate-100"
            }`}
          >
            🇺🇸 USA
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`px-2 py-0.5 rounded-full cursor-pointer transition ${
              region === "ES" ? "bg-sky-600 text-white" : "hover:bg-slate-100"
            }`}
          >
            🇪🇸 Spain
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-sky-300 transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="rounded-full bg-sky-100 px-2.5 py-1 text-[11px] font-extrabold text-sky-900">
                  {p.badge}
                </span>
                <span className="text-xs font-bold text-slate-600">{p.priceRangeUS}</span>
              </div>
              <div className="flex items-start gap-3 mb-3">
                <GearIcon type={p.categoryType} />
                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                  {p.title}
                </h3>
              </div>
              <p className="text-xs text-slate-600 mb-3">{p.subtitle}</p>
              <ul className="space-y-1.5 mb-5">
                {p.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-700">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={buildAmazonUrl(p, region)}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-xs hover:from-amber-300 hover:to-amber-400 transition"
            >
              <span>{p.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[11px] text-slate-500">
        As an Amazon Associate, AquariumBudget.com earns from qualifying purchases via {storeName}.
      </p>
    </section>
  );
}
