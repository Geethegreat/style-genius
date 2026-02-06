import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

serve(async (req) => {
  // ✅ ALWAYS handle preflight first
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) {
      throw new Error("LOVABLE_API_KEY not configured");
    }

    const {
      name,
      gender,
      skinTone,
      occasion,
      fashionPreference,
    } = await req.json();

    const prompt = `
You are a professional fashion stylist.

Create a UNIQUE outfit recommendation based on:
- Gender: ${gender}
- Skin tone: ${skinTone}
- Occasion: ${occasion}
- Fashion preference: ${fashionPreference}

Rules:
- Avoid generic outfits
- Be modern and realistic
- Adapt colors to skin tone
- Vary silhouettes and materials

Return STRICT JSON ONLY in this format:
{
  "outfit": {
    "top": "",
    "bottom": "",
    "footwear": ""
  },
  "colorPalette": ["#hex", "#hex", "#hex", "#hex"],
  "accessories": ["", "", ""],
  "explanation": ""
}
`;

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-pro",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.9,
        }),
      }
    );

    if (!response.ok) {
      const txt = await response.text();
      throw new Error(`AI gateway error: ${txt}`);
    }

    const data = await response.json();
    let raw = data.choices?.[0]?.message?.content;

    if (!raw) {
      throw new Error("Empty AI response");
    }

    // 🛡️ strip markdown if present
    raw = raw.replace(/```json|```/g, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new Error("Invalid JSON returned by AI");
    }

    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
