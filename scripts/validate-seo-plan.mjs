import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");

if (!fs.existsSync(PLAN_PATH)) {
  console.error("Missing data/seo-plan.json");
  process.exit(1);
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

const transactional = plan.filter((x) => x.type === "transactional");
const informational = plan.filter((x) => x.type === "informational");

if (transactional.length !== 100) {
  errors.push(`Expected exactly 100 transactional items, found ${transactional.length}`);
}
if (informational.length !== 300) {
  errors.push(`Expected exactly 300 informational items, found ${informational.length}`);
}
if (plan.length !== 400) {
  errors.push(`Expected 400 total items, found ${plan.length}`);
}

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const transactionalSlugs = new Set(transactional.map((t) => t.slug));

for (const item of plan) {
  if (!item.slug || !/^[a-z0-9-]+$/.test(item.slug)) {
    errors.push(`Invalid slug: ${item.slug}`);
  }
  if (slugs.has(item.slug)) {
    errors.push(`Duplicate slug: ${item.slug}`);
  }
  slugs.add(item.slug);

  const kw = (item.primaryKeyword || "").toLowerCase().trim();
  if (!kw) {
    errors.push(`Missing primaryKeyword for ${item.slug}`);
  } else if (keywords.has(kw)) {
    errors.push(`Duplicate primaryKeyword: "${kw}" (${item.slug})`);
  }
  keywords.add(kw);

  const titleLower = (item.title || "").toLowerCase().trim();
  if (titles.has(titleLower)) {
    errors.push(`Duplicate title: "${item.title}"`);
  }
  titles.add(titleLower);

  if (item.type === "informational") {
    if (/^(best|top \d+)\b/i.test(item.title) || /\bbuyer'?s guide\b/i.test(item.title)) {
      errors.push(`Commercial intent leaked into informational title: "${item.title}"`);
    }
    if (!item.targetTransactionalSlug || !transactionalSlugs.has(item.targetTransactionalSlug)) {
      errors.push(
        `Informational "${item.slug}" has invalid targetTransactionalSlug: "${item.targetTransactionalSlug}"`
      );
    }
  }
}

if (errors.length > 0) {
  console.error(`SEO Plan Validation FAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 30)) console.error(" - " + e);
  process.exit(1);
}

console.log(
  `SEO Plan Validation PASSED: ${transactional.length} transactional + ${informational.length} informational = ${plan.length} total, 0 duplicates, 0 cannibalization.`
);
