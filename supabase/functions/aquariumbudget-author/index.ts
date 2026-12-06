import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-ab-token",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const token = req.headers.get("x-ab-token") || "";
    if (token !== "ab-img-2026") {
      return new Response(JSON.stringify({ ok: false, error: "unauthorized" }), {
        status: 401,
        headers: { ...cors, "Content-Type": "application/json" },
      });
    }

    const openaiKey = Deno.env.get("OPENAI_API_KEY");
    if (!openaiKey) throw new Error("OPENAI_API_KEY missing");

    const { item, siblingSlugs } = await req.json();
    const isTrans = item.type === "transactional";

    const systemPrompt = `You are a senior US freshwater aquarium budget analyst and equipment editor writing for AquariumBudget.com.
Write 100% original, deeply helpful, accurate English content for US freshwater hobbyists (USD pricing, gallons, °F, US electricity rate ~$0.16/kWh).
Strictly target ONLY this item's primaryKeyword ("${item.primaryKeyword}") and searchIntentSummary ("${item.searchIntentSummary}") so it never cannibalizes other URLs.
${isTrans ? "This is a TRANSACTIONAL commercial buyer's guide: focus on comparing real models available on Amazon, wattage/specs, pros/cons, and buyer's checklist." : "This is an INFORMATIONAL educational/cost guide: focus on real math, step-by-step advice, and cost breakdowns. Do NOT write a 'best X to buy' listicle."}
Vary section headings naturally. Output ONLY valid JSON matching this exact schema:
{
  "metaTitle": string (<= 62 chars),
  "metaDescription": string (135-158 chars),
  "excerpt": string (1-2 engaging sentences),
  "readTime": string (e.g. "6 min read"),
  "imageAlt": string (concise descriptive alt text, no keyword stuffing),
  "keyTakeaways": string[] (3 concise bullet points with real numbers),
  "sections": [
    {
      "heading": string,
      "paragraphs": string[] (2-3 rich, specific paragraphs),
      "bullets": string[] (optional, 3-4 items),
      "table": { "headers": string[], "rows": string[][] } (optional, include in at least 1 section with real USD/wattage/gallon numbers)
    }
  ] (3 to 4 sections total),
  ${isTrans ? `"commercialPicks": [
    {
      "rank": 1,
      "badge": string,
      "name": string,
      "bestFor": string,
      "priceRange": string,
      "wattageOrSpec": string,
      "pros": string[] (2-3),
      "cons": string[] (1-2),
      "amazonQuery": string
    }
  ] (3 distinct real products),
  "buyersGuideChecklist": string[] (3-4 practical checks),` : ""}
  "faqs": [ { "q": string, "a": string } ] (2-3 realistic FAQs)
}`;

    const userPrompt = `Write the complete JSON article for:
- Title: ${item.title}
- Type: ${item.type}
- Cluster: ${item.cluster}
- Primary Keyword: ${item.primaryKeyword}
- Search Intent: ${item.searchIntentSummary}
- Amazon Product Focus: ${item.amazonProductFocus}
- Target Transactional Slug: ${item.targetTransactionalSlug}
- Related Cluster Slugs: ${(siblingSlugs || []).join(", ")}`;

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${openaiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.4,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    const j = await r.json();
    const raw = j?.choices?.[0]?.message?.content;
    if (!raw) throw new Error(j?.error?.message || `OpenAI HTTP ${r.status}`);
    const parsed = JSON.parse(raw);

    return new Response(JSON.stringify({ ok: true, article: parsed }), {
      headers: { ...cors, "Content-Type": "application/json" },
    });
  } catch (e) {
    return new Response(
      JSON.stringify({ ok: false, error: String((e as Error).message || e) }),
      { status: 500, headers: { ...cors, "Content-Type": "application/json" } }
    );
  }
});
