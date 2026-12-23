import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://aquariumbudget.com";
const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const OUT_PATH = path.join(ROOT, "public", "sitemap.xml");

const STATIC_ROUTES = [
  { loc: "/", priority: "1.0", changefreq: "daily" },
  { loc: "/calculator", priority: "0.9", changefreq: "weekly" },
  { loc: "/tank-sizes-setup-budgets", priority: "0.85", changefreq: "weekly" },
  { loc: "/filters-filtration-media", priority: "0.85", changefreq: "weekly" },
  { loc: "/heaters-electricity-costs", priority: "0.85", changefreq: "weekly" },
  { loc: "/led-lighting-planted-tanks", priority: "0.85", changefreq: "weekly" },
  { loc: "/water-test-kits-chemistry", priority: "0.85", changefreq: "weekly" },
  { loc: "/substrates-aquascaping-hardscape", priority: "0.85", changefreq: "weekly" },
  { loc: "/fish-invertebrate-stocking", priority: "0.85", changefreq: "weekly" },
  { loc: "/fish-food-medications-care", priority: "0.85", changefreq: "weekly" },
  { loc: "/stands-siphons-maintenance-gear", priority: "0.85", changefreq: "weekly" },
  { loc: "/cost-saving-troubleshooting", priority: "0.85", changefreq: "weekly" },
  { loc: "/affiliate-disclosure", priority: "0.3", changefreq: "yearly" },
  { loc: "/privacy-policy", priority: "0.3", changefreq: "yearly" },
  { loc: "/terms-of-service", priority: "0.3", changefreq: "yearly" },
  { loc: "/legal-notice", priority: "0.3", changefreq: "yearly" },
  { loc: "/carlos-eden-lingan-borja", priority: "0.5", changefreq: "yearly" },
];

const today = new Date().toISOString().slice(0, 10);
const urls = STATIC_ROUTES.map((r) => ({
  loc: `${SITE_URL}${r.loc}`,
  lastmod: today,
  changefreq: r.changefreq,
  priority: r.priority,
}));

if (fs.existsSync(ARTICLES_DIR)) {
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();
  for (const f of files) {
    try {
      const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
      if (art.slug && art.cluster) {
        urls.push({
          loc: `${SITE_URL}/${art.cluster}/${art.slug}`,
          lastmod: art.updatedAt || today,
          changefreq: "monthly",
          priority: art.type === "transactional" ? "0.8" : "0.7",
        });
      }
    } catch {
      // skip invalid file
    }
  }
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(
    (u) =>
      `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
  ),
  "</urlset>",
  "",
].join("\n");

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, xml, "utf8");
console.log(`Generated public/sitemap.xml with ${urls.length} URLs.`);
