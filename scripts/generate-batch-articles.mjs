import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/aquariumbudget-author";
const TOKEN = "ab-img-2026";

fs.mkdirSync(ARTICLES_DIR, { recursive: true });

async function authorOne(item, siblings) {
  const outPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (fs.existsSync(outPath)) {
    return { slug: item.slug, skipped: true };
  }

  let data = null;
  let lastErr = "";
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-ab-token": TOKEN,
        },
        body: JSON.stringify({ item, siblingSlugs: siblings }),
      });
      const j = await res.json();
      if (j.ok && j.article) {
        data = j.article;
        break;
      }
      lastErr = j.error || `HTTP ${res.status}`;
    } catch (err) {
      lastErr = String(err.message || err);
    }
    await new Promise((r) => setTimeout(r, 1200 * (attempt + 1)));
  }

  if (!data) {
    throw new Error(`Failed authoring ${item.slug}: ${lastErr}`);
  }

  const today = new Date().toISOString().slice(0, 10);
  const fullArticle = {
    id: item.id,
    type: item.type,
    cluster: item.cluster,
    slug: item.slug,
    title: item.title,
    metaTitle: data.metaTitle || item.title,
    metaDescription: data.metaDescription || item.searchIntentSummary,
    primaryKeyword: item.primaryKeyword,
    searchIntentSummary: item.searchIntentSummary,
    excerpt: data.excerpt || item.searchIntentSummary,
    readTime: data.readTime || "6 min read",
    publishedAt: today,
    updatedAt: today,
    featuredImage: `/images/articles/${item.slug}.webp`,
    imageAlt: data.imageAlt || `${item.title} freshwater aquarium setup`,
    amazonProductFocus: item.amazonProductFocus,
    targetTransactionalSlug: item.targetTransactionalSlug,
    relatedSlugs: siblings,
    keyTakeaways: Array.isArray(data.keyTakeaways) ? data.keyTakeaways : [],
    sections: Array.isArray(data.sections) ? data.sections : [],
    ...(item.type === "transactional"
      ? {
          commercialPicks: Array.isArray(data.commercialPicks)
            ? data.commercialPicks
            : [],
          buyersGuideChecklist: Array.isArray(data.buyersGuideChecklist)
            ? data.buyersGuideChecklist
            : [],
        }
      : {}),
    faqs: Array.isArray(data.faqs) ? data.faqs : [],
  };

  fs.writeFileSync(outPath, JSON.stringify(fullArticle, null, 2), "utf8");
  return { slug: item.slug, skipped: false };
}

async function main() {
  const args = process.argv.slice(2);
  const limitArg = args.find((a) => a.startsWith("--limit="));
  const concArg = args.find((a) => a.startsWith("--concurrency="));
  const limit = limitArg ? Number(limitArg.replace("--limit=", "")) : 25;
  const concurrency = concArg ? Number(concArg.replace("--concurrency=", "")) : 6;

  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const byCluster = new Map();
  for (const p of plan) {
    if (!byCluster.has(p.cluster)) byCluster.set(p.cluster, []);
    byCluster.get(p.cluster).push(p.slug);
  }

  const queue = plan
    .filter((item) => !fs.existsSync(path.join(ARTICLES_DIR, `${item.slug}.json`)))
    .slice(0, limit);

  console.log(`Authoring ${queue.length} article(s) with concurrency=${concurrency}...`);

  let cursor = 0;
  let done = 0;
  async function worker() {
    while (cursor < queue.length) {
      const item = queue[cursor++];
      const clusterSlugs = (byCluster.get(item.cluster) || []).filter(
        (s) => s !== item.slug
      );
      const siblings = [
        item.targetTransactionalSlug,
        ...clusterSlugs.filter((s) => s !== item.targetTransactionalSlug).slice(0, 3),
      ].filter((v, i, a) => v && v !== item.slug && a.indexOf(v) === i);

      const res = await authorOne(item, siblings);
      done++;
      console.log(`[${done}/${queue.length}] ${res.slug}.json ${res.skipped ? "(cached)" : "(new)"}`);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, Math.max(1, queue.length)) }, () =>
      worker()
    )
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
