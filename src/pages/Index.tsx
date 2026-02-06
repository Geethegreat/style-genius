import { useState } from "react";
import { Sparkles } from "lucide-react";
import { StyleForm, StyleFormData } from "@/components/StyleForm";
import { StyleResults, StyleRecommendation } from "@/components/StyleResults";
import { LoadingState } from "@/components/LoadingState";
import { ErrorMessage } from "@/components/ErrorMessage";
import { supabase } from "@/integrations/supabase/client";

// Mock response for demo purposes (simulates API response)
const getMockRecommendation = (data: StyleFormData): StyleRecommendation => {
  const recommendations: Record<string, Partial<StyleRecommendation>> = {
    "casual-minimal": {
      outfit: {
        top: "Crisp white linen shirt",
        bottom: "Relaxed-fit beige chinos",
        footwear: "White leather sneakers",
      },
      colorPalette: ["#F5F5F0", "#D4C4B0", "#8B7355", "#2C2C2C"],
      accessories: ["Minimalist watch", "Leather belt", "Canvas tote"],
    },
    "formal-trendy": {
      outfit: {
        top: "Navy slim-fit blazer with matching vest",
        bottom: "Tailored charcoal trousers",
        footwear: "Polished oxford shoes",
      },
      colorPalette: ["#1E3A5F", "#4A4A4A", "#C9B037", "#FFFFFF"],
      accessories: ["Gold tie clip", "Pocket square", "Leather briefcase"],
    },
    "party-streetwear": {
      outfit: {
        top: "Oversized graphic bomber jacket",
        bottom: "Black cargo pants",
        footwear: "High-top sneakers",
      },
      colorPalette: ["#000000", "#FF4D4D", "#FFFFFF", "#808080"],
      accessories: ["Chain necklace", "Snapback cap", "Crossbody bag"],
    },
    default: {
      outfit: {
        top: "Tailored cotton blend blazer",
        bottom: "Well-fitted dark denim jeans",
        footwear: "Suede loafers",
      },
      colorPalette: ["#3D3D3D", "#8B4513", "#F5F5DC", "#2F4F4F"],
      accessories: ["Leather watch", "Woven belt", "Sunglasses"],
    },
  };

  const key = `${data.occasion}-${data.fashionPreference}`;
  const rec = recommendations[key] || recommendations.default;

  const skinToneAdvice: Record<string, string> = {
    fair: "lighter, softer tones that complement your complexion without washing you out",
    medium: "warm earth tones and rich colors that enhance your natural warmth",
    olive: "jewel tones and warm neutrals that bring out the golden undertones in your skin",
    deep: "bold, vibrant colors and rich neutrals that create stunning contrast",
  };

  return {
    outfit: rec.outfit!,
    colorPalette: rec.colorPalette!,
    accessories: rec.accessories!,
    explanation: `Hi ${data.name}! Based on your ${data.skinTone} skin tone, we've selected ${skinToneAdvice[data.skinTone]}. Your ${data.fashionPreference} style preference for ${data.occasion} occasions calls for this carefully curated ensemble. The color palette harmonizes beautifully with your natural features, while the silhouettes reflect current trends adapted to your personal aesthetic.`,
  };
};

async function generateStyleWithGroq(data: StyleFormData) {
  const prompt = `
You are a professional fashion stylist.

Create a UNIQUE outfit recommendation based on:
- Gender: ${data.gender}
- Skin tone: ${data.skinTone}
- Occasion: ${data.occasion}
- Fashion preference: ${data.fashionPreference}

Rules:
- Avoid generic outfits
- Use modern silhouettes
- Adapt colors to skin tone
- Be specific about fabrics and fit

Return STRICT JSON ONLY:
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

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      temperature: 0.9,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const json = await res.json();
  const raw = json.choices[0].message.content;

  // Safety: parse JSON only
  return JSON.parse(raw);
}


const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [results, setResults] = useState<StyleRecommendation | null>(null);
  const [outfitImageUrl, setOutfitImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastFormData, setLastFormData] = useState<StyleFormData | null>(null);
  const [styleSeed, setStyleSeed] = useState<string | null>(null);

  
const generateOutfitImage = async (
  outfit: StyleRecommendation["outfit"],
  gender: string,
  skinTone: string,
  styleSeed: string
) => {
    setIsImageLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-outfit-image', {
        body: {
        outfit,
        gender,
        skinTone,
        occasion: lastFormData?.occasion,
        fashionPreference: lastFormData?.fashionPreference,
        styleSeed
      },
      });

      if (error) {
        console.error('Error generating outfit image:', error);
        return;
      }

      if (data?.imageUrl) {
        setOutfitImageUrl(data.imageUrl);
      }
    } catch (err) {
      console.error('Failed to generate outfit image:', err);
    } finally {
      setIsImageLoading(false);
    }
  };

  const handleSubmit = async (data: StyleFormData) => {
  setIsLoading(true);
  setError(null);
  setResults(null);
  setOutfitImageUrl(null);
  setLastFormData(data);

  const seed = crypto.randomUUID().slice(0, 8);
  setStyleSeed(seed);

  try {
    const aiResult = await generateStyleWithGroq(data);


    if (error) throw error;

    if (!aiResult?.outfit?.top) {
      console.warn("AI failed, falling back to mock");
      const fallback = getMockRecommendation(data);
      setResults(fallback);
      generateOutfitImage(fallback.outfit, data.gender, data.skinTone, seed);
      return;
    }

    setResults(aiResult);
    generateOutfitImage(aiResult.outfit, data.gender, data.skinTone, seed);

  } catch (err) {
    console.error(err);
    setError("Something went wrong. Please try again.");
  } finally {
    setIsLoading(false);
  }
};


  const handleRetry = () => {
    if (lastFormData) {
      handleSubmit(lastFormData);
    }
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <header className="mb-10 text-center sm:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            AI-Powered Fashion
          </div>
          <h1 className="mb-3 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            StyleAI
          </h1>
          <p className="text-lg text-muted-foreground">
            Your personal fashion advisor, powered by AI
          </p>
        </header>

        {/* Main Content */}
        <main className="space-y-10">
          {/* Form Section */}
          <section className="rounded-3xl border border-border/30 bg-card/80 p-6 shadow-card backdrop-blur-sm sm:p-8">
            <h2 className="mb-6 font-serif text-xl font-medium text-foreground">
              Tell us about yourself
            </h2>
            <StyleForm onSubmit={handleSubmit} isLoading={isLoading} />
          </section>

          {/* Results Section */}
          {isLoading && (
            <section className="rounded-3xl border border-border/30 bg-card/80 p-6 shadow-card backdrop-blur-sm sm:p-8">
              <LoadingState />
            </section>
          )}

          {error && !isLoading && (
            <section>
              <ErrorMessage message={error} onRetry={handleRetry} />
            </section>
          )}

          {results && !isLoading && (
            <section className="space-y-6">
              <h2 className="font-serif text-2xl font-medium text-foreground">
                Your Personalized Style
              </h2>
              <StyleResults 
                data={results} 
                outfitImageUrl={outfitImageUrl} 
                isImageLoading={isImageLoading} 
              />
            </section>
          )}
        </main>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>Crafted with care • StyleAI © 2026</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
