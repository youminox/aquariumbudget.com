import fs from "node:fs";
import path from "node:path";

export type ArticleType = "informational" | "transactional";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ArticleFAQ {
  q: string;
  a: string;
}

export interface TransactionalPick {
  rank: number;
  badge: string;
  name: string;
  bestFor: string;
  priceRange: string;
  wattageOrSpec: string;
  pros: string[];
  cons: string[];
  amazonQuery: string;
}

export interface ArticleData {
  id: number;
  type: ArticleType;
  cluster: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  featuredImage: string;
  imageAlt: string;
  amazonProductFocus: string;
  targetTransactionalSlug: string;
  relatedSlugs: string[];
  keyTakeaways: string[];
  sections: ArticleSection[];
  commercialPicks?: TransactionalPick[];
  buyersGuideChecklist?: string[];
  faqs: ArticleFAQ[];
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

export function getAllArticles(): ArticleData[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();

  const items: ArticleData[] = [];
  for (const f of files) {
    try {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8");
      const parsed = JSON.parse(raw) as ArticleData;
      if (parsed && parsed.slug && parsed.cluster) {
        items.push(parsed);
      }
    } catch {
      // skip malformed files
    }
  }
  return items;
}

export function getArticleBySlug(
  cluster: string,
  slug: string
): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
    if (parsed.cluster !== cluster) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getArticlesInCluster(cluster: string): ArticleData[] {
  return getAllArticles().filter((a) => a.cluster === cluster);
}

export function getRelatedArticles(article: ArticleData): ArticleData[] {
  const all = getAllArticles();
  const bySlug = new Map(all.map((a) => [a.slug, a]));
  const result: ArticleData[] = [];

  if (article.targetTransactionalSlug && article.targetTransactionalSlug !== article.slug) {
    const target = bySlug.get(article.targetTransactionalSlug);
    if (target) result.push(target);
  }

  for (const s of article.relatedSlugs || []) {
    const found = bySlug.get(s);
    if (found && found.slug !== article.slug && !result.some((r) => r.slug === found.slug)) {
      result.push(found);
    }
  }

  if (result.length < 4) {
    for (const candidate of all) {
      if (
        candidate.cluster === article.cluster &&
        candidate.slug !== article.slug &&
        !result.some((r) => r.slug === candidate.slug)
      ) {
        result.push(candidate);
        if (result.length >= 4) break;
      }
    }
  }

  return result.slice(0, 4);
}
