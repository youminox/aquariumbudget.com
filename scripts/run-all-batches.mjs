import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");

function countPending() {
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  return plan.filter((p) => p.status !== "completed").length;
}

let batch = 1;
while (true) {
  const pending = countPending();
  if (pending === 0) {
    console.log("All 400 articles are completed!");
    break;
  }
  console.log(`\n=== Batch ${batch}: ${pending} pending ===`);
  execSync("node scripts/generate-batch-articles.mjs --limit=25 --concurrency=6", {
    stdio: "inherit",
  });
  execSync("node scripts/generate-image.mjs --limit=25 --concurrency=5", {
    stdio: "inherit",
  });
  execSync("node scripts/mark-completed.mjs", { stdio: "inherit" });
  execSync("node scripts/generate-sitemap.mjs", { stdio: "inherit" });
  batch++;
}
