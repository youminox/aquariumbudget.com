import Link from "next/link";
import { CLUSTERS, OWNER_EMAIL, OWNER_LOCATION, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-[#0b1f2e] text-slate-300">
      <div className="wrap py-12 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🐠</span>
            <span className="text-lg font-extrabold text-white">{SITE_NAME}.com</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            Independent US freshwater aquarium cost calculator, electricity math, and equipment comparisons. Built for clear, realistic hobby budgeting.
          </p>
          <p className="mt-3 text-[11px] text-slate-400">
            {OWNER_LOCATION} ·{" "}
            <a href={`mailto:${OWNER_EMAIL}`} className="underline hover:text-white">
              {OWNER_EMAIL}
            </a>
          </p>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
            Budget Guides
          </h3>
          <ul className="space-y-1.5 text-xs">
            <li>
              <Link href="/calculator" className="hover:text-white transition">
                Aquarium Cost Calculator
              </Link>
            </li>
            {CLUSTERS.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className="hover:text-white transition">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
            Gear &amp; Care Silos
          </h3>
          <ul className="space-y-1.5 text-xs">
            {CLUSTERS.slice(5).map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className="hover:text-white transition">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
            Legal &amp; Disclosures
          </h3>
          <ul className="space-y-1.5 text-xs">
            <li>
              <Link href="/affiliate-disclosure" className="hover:text-white transition">
                Amazon Affiliate Disclosure
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-white transition">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/legal-notice" className="hover:text-white transition">
                Legal Notice &amp; Contact
              </Link>
            </li>
            <li>
              <Link href="/carlos-eden-lingan-borja" className="hover:text-white transition">
                About the Owner
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}.com · This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja"
              className="font-semibold text-white underline decoration-[#8cc63f]/70 underline-offset-2 hover:text-[#8cc63f]"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p>
            As an Amazon Associate, we earn from qualifying purchases (aquariumbudget-20 / aquariumbudget-21).
          </p>
        </div>
      </div>
    </footer>
  );
}
