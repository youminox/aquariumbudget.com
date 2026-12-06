import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");
const IMAGES_DIR = path.join(process.cwd(), "public", "images", "articles");
const MAX_BYTES = 100 * 1024;

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
let completed = 0;
let pending = 0;
let missingImages = 0;

for (const item of plan) {
  const artFile = path.join(ARTICLES_DIR, `${item.slug}.json`);
  const imgFile = path.join(IMAGES_DIR, `${item.slug}.webp`);
  const hasArticle = fs.existsSync(artFile);
  const hasValidImg = fs.existsSync(imgFile) && fs.statSync(imgFile).size < MAX_BYTES;

  if (hasArticle && hasValidImg) {
    item.status = "completed";
    completed++;
  } else {
    item.status = "pending";
    pending++;
    if (hasArticle && !hasValidImg) missingImages++;
  }
}

const lines = plan.map((obj) => JSON.stringify(obj));
fs.writeFileSync(PLAN_PATH, "[\n" + lines.join(",\n") + "\n]\n", "utf8");
console.log(
  `Plan status synced: ${completed} completed, ${pending} pending (articles missing valid <100KB image: ${missingImages}).`
);
