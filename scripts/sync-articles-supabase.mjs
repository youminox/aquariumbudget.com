import fs from "node:fs";
import path from "node:path";

const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/aquariumbudget-chat";
const SYNC_KEY = "ab-sync-2026";
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

async function main() {
  if (!fs.existsSync(ARTICLES_DIR)) {
    console.log("No articles directory found.");
    return;
  }

  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort();
  const payload = [];

  for (const f of files) {
    try {
      const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
      payload.push({
        slug: art.slug,
        title: art.title,
        category: art.cluster,
        category_name: art.cluster.replace(/-/g, " "),
        excerpt: art.excerpt,
        featured_image: art.featuredImage,
        read_time: art.readTime,
        search_text: `${art.title} ${art.primaryKeyword} ${art.excerpt}`.toLowerCase(),
        active: true,
      });
    } catch {
      // skip
    }
  }

  for (let i = 0; i < payload.length; i += 50) {
    const chunk = payload.slice(i, i + 50);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-sync-key": SYNC_KEY,
      },
      body: JSON.stringify({ action: "sync_articles", articles: chunk }),
    });
    const json = await res.json();
    console.log(`Synced chunk ${i}-${i + chunk.length}:`, json);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
