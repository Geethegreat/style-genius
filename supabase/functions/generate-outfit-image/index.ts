import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};



serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const {
      outfit,
      gender,
      skinTone,
      occasion,
      fashionPreference,
      styleSeed
    } = await req.json();

    if (!outfit?.top || !outfit?.bottom || !outfit?.footwear) {
      throw new Error("Invalid outfit data");
    }
    
    console.log('Generating outfit image for:', { outfit, gender, skinTone });

    const lightingMap = {
  casual: "soft natural daylight, lifestyle studio",
  formal: "dramatic luxury studio lighting",
  party: "high-contrast editorial lighting",
  business: "clean corporate studio lighting"
};

const silhouetteMap = {
  minimal: "clean lines, tailored proportions",
  trendy: "modern silhouettes with layered textures",
  streetwear: "oversized proportions, urban styling",
  traditional: "structured tailoring with rich fabrics"
};


const lighting = lightingMap[occasion] ?? lightingMap.casual;
const silhouette = silhouetteMap[fashionPreference] ?? silhouetteMap.minimal;


    // Create a detailed prompt for the mannequin outfit image
    const prompt =  `
Generate a high-quality fashion editorial photograph of a full-body,
faceless mannequin in a studio.

Outfit:
- Top: ${outfit.top}
- Bottom: ${outfit.bottom}
- Footwear: ${outfit.footwear}

Style context:
- Gender presentation: ${gender}
- Skin tone: ${skinTone}
- Occasion: ${occasion}
- Fashion preference: ${fashionPreference}
- Style variation seed: ${styleSeed}

Visual direction:
- Lighting: ${lighting}
- Silhouette & texture: ${silhouette}
- Camera: full-body, eye-level, fashion editorial
- Background: neutral white or light gray
- Materials: realistic fabric textures
- No logos, no text, no face
`;


    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash-image',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        modalities: ['image', 'text'],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', errorText);
      throw new Error(`AI Gateway request failed: ${response.status}`);
    }

    const data = await response.json();
    console.log('AI Gateway response received');

    // Extract the image from the response
    const imageUrl = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;
    
    if (!imageUrl) {
      console.error('No image in response:', JSON.stringify(data));
      throw new Error('No image generated in response');
    }

    return new Response(
      JSON.stringify({ imageUrl }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error generating outfit image:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
