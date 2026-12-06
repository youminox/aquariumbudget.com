import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/aquariumbudget-images";
const TOKEN = "ab-img-2026";
const MAX_BYTES = 100 * 1024; // Strictly < 100 KB

const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const OUT_DIR = path.join(ROOT, "public", "images", "articles");

fs.mkdirSync(OUT_DIR, { recursive: true });

const ANGLES = [
  "eye-level 35mm editorial shot across the front glass of a clean freshwater aquarium",
  "45-degree corner perspective showing tank rim, filter intake, and aquatic plants",
  "close-up 50mm macro focus on aquarium hardware beside a sunlit glass tank",
  "wide residential living-room framing showing the aquarium stand and glowing tank",
  "overhead 30-degree tabletop flat-lay of freshwater testing vials, conditioner, and tools",
  "low-angle upward perspective looking through lush green stem plants and clear water",
];

const LIGHTINGS = [
  "crisp morning window daylight with soft natural reflections",
  "warm late-afternoon US living room ambiance with glowing 6500K tank LED",
  "bright neutral studio-clean indoor lighting with clear water caustics",
  "soft evening room light highlighting the planted aquarium centerpiece",
  "overcast coastal daylight filtering gently onto glass and driftwood",
  "clean midday indoor light with sharp focus on equipment details",
];

const SETTINGS = [
  "in a modern American suburban living room with oak hardwood flooring",
  "on a sturdy matte-black aquarium stand beside a home office desk",
  "in a bright kitchen breakfast nook with neutral painted walls",
  "on a solid wood bookshelf cabinet in a tidy US apartment",
  "beside a utility sink counter during routine freshwater maintenance",
  "in a calm den with minimalist shelving and indoor houseplants",
];

const PALETTES = [
  "natural emerald greens, warm driftwood browns, and crystal-clear blue-white water",
  "clean slate grays, clear glass highlights, and vibrant amber-gold fish accents",
  "warm cedar wood tones, deep volcanic aquasoil black, and bright moss greens",
  "cool steel and glass tones paired with sunlit sand and river stones",
  "earthy terracotta river pebbles, rich green Java fern, and soft warm room light",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    return JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2), "utf8");
}

async function compressUnder100KB(inputBuffer) {
  const widths = [960, 840, 760, 680];
  const qualities = [76, 68, 60, 52, 44];

  for (const w of widths) {
    for (const q of qualities) {
      const out = await sharp(inputBuffer)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: q, effort: 5 })
        .toBuffer();
      if (out.byteLength < MAX_BYTES) {
        return out;
      }
    }
  }
  return sharp(inputBuffer)
    .resize({ width: 600, withoutEnlargement: true })
    .webp({ quality: 40, effort: 6 })
    .toBuffer();
}

async function generateOne(item, indexOffset, usedMap) {
  const outFile = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outFile) && fs.statSync(outFile).size < MAX_BYTES) {
    return { slug: item.slug, skipped: true, bytes: fs.statSync(outFile).size };
  }

  const idx = (item.id || 1) + indexOffset;
  const angle = ANGLES[idx % ANGLES.length];
  const lighting = LIGHTINGS[(idx * 3) % LIGHTINGS.length];
  const setting = SETTINGS[(idx * 5) % SETTINGS.length];
  const palette = PALETTES[(idx * 7) % PALETTES.length];

  const prompt = `${item.uniqueVisualBrief}. Camera angle: ${angle}. Setting: ${setting}. Lighting: ${lighting}. Color palette: ${palette}. Photorealistic, unedited real-world photograph, no text, no watermarks, no logos.`;

  let b64 = null;
  let lastErr = "";
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-ab-token": TOKEN,
        },
        body: JSON.stringify({ slug: item.slug, prompt, size: "landscape" }),
      });
      const json = await res.json();
      if (json.ok && json.b64) {
        b64 = json.b64;
        break;
      }
      lastErr = json.error || `HTTP ${res.status}`;
      if (/OPENAI_BILLING_BLOCK|insufficient_quota/i.test(lastErr)) {
        throw new Error(lastErr);
      }
    } catch (err) {
      lastErr = String(err.message || err);
      if (/OPENAI_BILLING_BLOCK|insufficient_quota/i.test(lastErr)) throw err;
    }
    await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
  }

  if (!b64) {
    throw new Error(`Failed image for ${item.slug}: ${lastErr}`);
  }

  const rawBuf = Buffer.from(b64, "base64");
  const webpBuf = await compressUnder100KB(rawBuf);
  if (webpBuf.byteLength >= MAX_BYTES) {
    throw new Error(`Image ${item.slug} exceeded 100KB (${webpBuf.byteLength} bytes)`);
  }

  fs.writeFileSync(outFile, webpBuf);

  usedMap.set(item.slug, {
    slug: item.slug,
    subject: item.uniqueVisualBrief,
    setting,
    lighting,
    palette,
    cameraAngle: angle,
    prompt,
    bytes: webpBuf.byteLength,
  });

  return { slug: item.slug, skipped: false, bytes: webpBuf.byteLength };
}

async function main() {
  const args = process.argv.slice(2);
  const slugsArg = args.find((a) => a.startsWith("--slugs="));
  const limitArg = args.find((a) => a.startsWith("--limit="));
  const concurrencyArg = args.find((a) => a.startsWith("--concurrency="));

  const targetSlugs = slugsArg
    ? new Set(slugsArg.replace("--slugs=", "").split(",").filter(Boolean))
    : null;
  const limit = limitArg ? Number(limitArg.replace("--limit=", "")) : 25;
  const concurrency = concurrencyArg
    ? Number(concurrencyArg.replace("--concurrency=", ""))
    : 4;

  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const usedList = loadUsedPrompts();
  const usedMap = new Map(usedList.map((u) => [u.slug, u]));

  let queue = plan.filter((item) => {
    if (targetSlugs) return targetSlugs.has(item.slug);
    const outFile = path.join(OUT_DIR, `${item.slug}.webp`);
    return !(fs.existsSync(outFile) && fs.statSync(outFile).size < MAX_BYTES);
  });

  if (!targetSlugs) {
    queue = queue.slice(0, limit);
  }

  console.log(`Generating ${queue.length} image(s) with concurrency=${concurrency}...`);

  let cursor = 0;
  let okCount = 0;
  async function worker() {
    while (cursor < queue.length) {
      const idx = cursor++;
      const item = queue[idx];
      const res = await generateOne(item, idx, usedMap);
      okCount++;
      console.log(
        `[${okCount}/${queue.length}] ${res.slug}.webp -> ${(res.bytes / 1024).toFixed(1)} KB ${res.skipped ? "(cached)" : "(new)"}`
      );
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, Math.max(1, queue.length)) }, () =>
      worker()
    )
  );

  saveUsedPrompts(Array.from(usedMap.values()));
  console.log("Updated data/used-image-prompts.json");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
