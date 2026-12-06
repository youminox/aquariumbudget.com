import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-sync-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const SITE = "https://aquariumbudget.com";
const CONFIG_ID = "aquariumbudget.com";
const ALLOWED_MODELS = ["gpt-4o-mini", "gpt-4o"];
const AMAZON_TAG_US = "aquariumbudget-20";
const AMAZON_TAG_ES = "aquariumbudget-21";
const SYNC_KEY = "ab-sync-2026";

interface AmazonCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  urlUS: string;
  urlES: string;
}

const AMAZON_PICKS: Record<string, AmazonCard> = {
  "aquaclear-hob-filter": {
    id: "aquaclear-hob-filter",
    badge: "Best Overall HOB Filter",
    title: "AquaClear Power Filter (20 to 110 Gallon Models)",
    subtitle: "Multi-stage mechanical, chemical & biological filtration with adjustable flow and low wattage.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("AquaClear Power Filter aquarium")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("AquaClear filtro cascada acuario")}&tag=${AMAZON_TAG_ES}`,
  },
  "fluval-canister-filter": {
    id: "fluval-canister-filter",
    badge: "Best Canister Filter",
    title: "Fluval 07 Series Performance Canister Filter",
    subtitle: "Quiet, energy-efficient canister filtration for 40 to 100+ gallon planted and community tanks.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Fluval 07 canister filter")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Fluval filtro exterior acuario")}&tag=${AMAZON_TAG_ES}`,
  },
  "eheim-jager-heater": {
    id: "eheim-jager-heater",
    badge: "Most Reliable Heater",
    title: "EHEIM Jager TruTemp Fully Submersible Heater",
    subtitle: "Precision German thermostatic control with shatterproof glass and auto-shutoff protection.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("EHEIM Jager aquarium heater")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("EHEIM Jager calentador acuario")}&tag=${AMAZON_TAG_ES}`,
  },
  "hygger-led-light": {
    id: "hygger-led-light",
    badge: "Best Value LED Light",
    title: "Hygger Full Spectrum 24/7 Aquarium LED Light",
    subtitle: "Programmable sunrise-to-moonlight cycle with low-wattage LEDs for healthy plants and low algae.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Hygger full spectrum aquarium LED light")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Hygger pantalla LED acuario")}&tag=${AMAZON_TAG_ES}`,
  },
  "api-freshwater-master-test-kit": {
    id: "api-freshwater-master-test-kit",
    badge: "Essential Water Test Kit",
    title: "API Freshwater Master Test Kit (800 Tests)",
    subtitle: "Liquid reagent accuracy for pH, High Range pH, Ammonia, Nitrite, and Nitrate at pennies per test.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("API Freshwater Master Test Kit")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("API test agua dulce acuario")}&tag=${AMAZON_TAG_ES}`,
  },
  "seachem-prime-conditioner": {
    id: "seachem-prime-conditioner",
    badge: "Best Value Dechlorinator",
    title: "Seachem Prime Concentrated Water Conditioner",
    subtitle: "500 mL treats 5,000 gallons—removes chlorine, chloramine, and detoxifies ammonia and nitrite.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Seachem Prime water conditioner")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Seachem Prime acondicionador acuario")}&tag=${AMAZON_TAG_ES}`,
  },
};

function jsonRes(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    if (req.method === "GET") {
      const { data: cfg } = await supabase
        .from("aquariumbudget_chat_config")
        .select("is_enabled, ai_model, welcome_message")
        .eq("id", CONFIG_ID)
        .maybeSingle();

      return jsonRes({
        is_enabled: cfg?.is_enabled ?? true,
        ai_model: cfg?.ai_model ?? "gpt-4o-mini",
        welcome_message:
          cfg?.welcome_message ??
          "Hi! I'm the AquariumBudget AI Advisor. Ask me about freshwater tank setup costs, monthly electricity & supply budgets, gallon-by-gallon gear comparisons, or the best filters, heaters, LED lights, and test kits.",
      });
    }

    const body = await req.json().catch(() => ({}));

    if (body.action === "sync_articles") {
      const key = req.headers.get("x-sync-key") || "";
      if (key !== SYNC_KEY) return jsonRes({ error: "unauthorized" }, 401);
      const articles = Array.isArray(body.articles) ? body.articles : [];
      if (articles.length > 0) {
        const { error } = await supabase
          .from("aquariumbudget_articles")
          .upsert(articles, { onConflict: "slug" });
        if (error) return jsonRes({ error: error.message }, 500);
      }
      return jsonRes({ ok: true, synced: articles.length });
    }

    if (body.action === "track_click") {
      await supabase.from("aquariumbudget_chat_clicks").insert({
        session_id: body.session_id || null,
        visitor_id: body.visitor_id || null,
        article_slug: body.article_slug || null,
        article_title: body.article_title || null,
        category: body.category || null,
        target_url: body.target_url || null,
        page_url: body.page_url || null,
      });
      return jsonRes({ ok: true });
    }

    const message = String(body.message || "").trim();
    if (!message) return jsonRes({ error: "message is required" }, 400);

    const visitorId = String(body.visitor_id || "web");
    let sessionId: string | null = body.session_id || null;
    const pageUrl = body.page_url ? String(body.page_url) : null;
    const userAgent = req.headers.get("user-agent") || null;

    const { data: cfg } = await supabase
      .from("aquariumbudget_chat_config")
      .select("*")
      .eq("id", CONFIG_ID)
      .maybeSingle();

    if (cfg && cfg.is_enabled === false) {
      return jsonRes({ error: "Chat is currently disabled." }, 403);
    }

    const model = ALLOWED_MODELS.includes(cfg?.ai_model)
      ? cfg.ai_model
      : "gpt-4o-mini";
    const temperature = Number(cfg?.temperature ?? 0.35);

    if (!sessionId) {
      const { data: newSess } = await supabase
        .from("aquariumbudget_chat_sessions")
        .insert({
          visitor_id: visitorId,
          page_url: pageUrl,
          user_agent: userAgent,
          first_user_message: message.slice(0, 500),
          last_user_message: message.slice(0, 500),
          messages_count: 1,
          model_used: model,
        })
        .select("id")
        .single();
      sessionId = newSess?.id || null;
    }

    if (sessionId) {
      await supabase.from("aquariumbudget_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: message,
      });
    }

    // Fetch up to 6 matching articles for internal link context
    const keywords = message
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 3)
      .slice(0, 4);

    let matchedArticles: Array<{
      slug: string;
      title: string;
      category: string;
      category_name?: string;
      url: string;
    }> = [];

    if (keywords.length > 0) {
      const orFilter = keywords.map((k) => `search_text.ilike.%${k}%`).join(",");
      const { data: arts } = await supabase
        .from("aquariumbudget_articles")
        .select("slug, title, category, category_name")
        .eq("active", true)
        .or(orFilter)
        .limit(4);

      if (arts && arts.length > 0) {
        matchedArticles = arts.map((a) => ({
          slug: a.slug,
          title: a.title,
          category: a.category,
          category_name: a.category_name || a.category,
          url: `${SITE}/${a.category}/${a.slug}`,
        }));
      }
    }

    const systemPrompt = `You are the AquariumBudget.com AI Advisor — an expert in US freshwater aquarium budgeting, tank sizing (5 to 125+ gallons), equipment costs, electricity math, water chemistry, and Amazon gear comparisons.
Rules:
1. Always respond in clear, helpful English tailored to US aquarium hobbyists (USD pricing, gallons, °F, US electricity rates ~$0.16/kWh).
2. Be concise, practical, and accurate with real-world cost ranges (setup cost, monthly running cost, first-year total).
3. Recommend up to 2 relevant gear categories from this list by returning their exact IDs in recommended_product_ids: ${Object.keys(AMAZON_PICKS).join(", ")}.
4. Also suggest 2-3 short follow-up questions in suggested_options.
5. Output valid JSON with shape: {"reply": string, "recommended_product_ids": string[], "suggested_options": string[]}.
${cfg?.custom_instructions ? `Extra instructions: ${cfg.custom_instructions}` : ""}`;

    const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          ...(Array.isArray(body.history)
            ? body.history.slice(-6).map((m: { role: string; content: string }) => ({
                role: m.role === "assistant" ? "assistant" : "user",
                content: String(m.content || "").slice(0, 1000),
              }))
            : []),
          { role: "user", content: message },
        ],
      }),
    });

    const aiJson = await aiRes.json();
    const rawContent = aiJson?.choices?.[0]?.message?.content || "{}";
    let parsed: {
      reply?: string;
      recommended_product_ids?: string[];
      suggested_options?: string[];
    } = {};
    try {
      parsed = JSON.parse(rawContent);
    } catch {
      parsed = { reply: rawContent };
    }

    const replyText =
      parsed.reply ||
      "I can help you estimate your freshwater aquarium setup, monthly electricity, and supply costs. Tell me what tank size in gallons you are planning!";
    const productIds = Array.isArray(parsed.recommended_product_ids)
      ? parsed.recommended_product_ids.filter((id) => AMAZON_PICKS[id]).slice(0, 2)
      : [];
    const products = productIds.map((id) => AMAZON_PICKS[id]);
    const options = Array.isArray(parsed.suggested_options)
      ? parsed.suggested_options.slice(0, 3)
      : [
          "20-gallon vs 40-gallon first-year cost?",
          "How much electricity does a 55-gal heater use?",
          "Best filter & test kit for beginners",
        ];

    const usage = aiJson?.usage || {};
    const promptTokens = Number(usage.prompt_tokens || 0);
    const completionTokens = Number(usage.completion_tokens || 0);
    const totalTokens = Number(usage.total_tokens || promptTokens + completionTokens);
    const costUsd =
      model === "gpt-4o"
        ? (promptTokens * 0.0025 + completionTokens * 0.01) / 1000
        : (promptTokens * 0.00015 + completionTokens * 0.0006) / 1000;

    if (sessionId) {
      await supabase.from("aquariumbudget_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: replyText,
        recommended_articles: matchedArticles,
        suggested_options: options,
        model,
        prompt_tokens: promptTokens,
        completion_tokens: completionTokens,
        total_tokens: totalTokens,
        cost_usd: costUsd,
      });

      await supabase
        .from("aquariumbudget_chat_sessions")
        .update({
          last_user_message: message.slice(0, 500),
          last_message_at: new Date().toISOString(),
          model_used: model,
        })
        .eq("id", sessionId);
    }

    return jsonRes({
      session_id: sessionId,
      reply: replyText,
      articles: matchedArticles,
      products,
      options,
      model,
    });
  } catch (e) {
    return jsonRes({ error: String((e as Error).message || e) }, 500);
  }
});
