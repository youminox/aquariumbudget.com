"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, OPEN_CHAT_EVENT } from "@/lib/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0093dd] to-[#0b2538] text-lg text-white shadow-xs">
            🐠
          </span>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-slate-900">
              Aquarium<span className="text-[#0093dd]">Budget</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              US Freshwater Cost Guide
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
          <Link href="/calculator" className="hover:text-[#0093dd] transition">
            Cost Calculator
          </Link>
          <Link href={`/${CLUSTERS[0].slug}`} className="hover:text-[#0093dd] transition">
            Tank Budgets
          </Link>
          <Link href={`/${CLUSTERS[1].slug}`} className="hover:text-[#0093dd] transition">
            Filters
          </Link>
          <Link href={`/${CLUSTERS[2].slug}`} className="hover:text-[#0093dd] transition">
            Heaters &amp; Power
          </Link>
          <Link href={`/${CLUSTERS[3].slug}`} className="hover:text-[#0093dd] transition">
            LED Lights
          </Link>
          <Link href={`/${CLUSTERS[4].slug}`} className="hover:text-[#0093dd] transition">
            Test Kits
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT))}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-extrabold text-white hover:bg-[#0077b6] transition cursor-pointer"
          >
            <span>💬</span>
            <span>Ask AI Advisor</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="lg:hidden rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-2.5">
          <Link
            href="/calculator"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-sm font-bold text-sky-700"
          >
            Freshwater Cost Calculator
          </Link>
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}`}
              onClick={() => setMenuOpen(false)}
              className="block py-1 text-sm font-medium text-slate-700"
            >
              {c.icon} {c.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
