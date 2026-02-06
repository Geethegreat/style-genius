import { Shirt, Palette, Watch, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OutfitImageCard } from "./OutfitImageCard";

export interface StyleRecommendation {
  outfit: {
    top: string;
    bottom: string;
    footwear: string;
  };
  colorPalette: string[];
  accessories: string[];
  explanation: string;
}

interface StyleResultsProps {
  data: StyleRecommendation;
  outfitImageUrl: string | null;
  isImageLoading: boolean;
}

export function StyleResults({ data, outfitImageUrl, isImageLoading }: StyleResultsProps) {
  return (
    <div className="space-y-6">
      {/* Outfit Image Card */}
      <OutfitImageCard imageUrl={outfitImageUrl} isLoading={isImageLoading} />

      {/* Outfit Breakdown Card */}
      <Card className="animate-fade-in-up gradient-card border-border/30 shadow-card overflow-hidden" style={{ animationDelay: "0.1s" }}>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 font-serif text-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Shirt className="h-5 w-5 text-primary" />
            </div>
            Outfit Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            <div className="flex items-center justify-between rounded-xl bg-secondary/50 p-4">
              <span className="text-sm font-medium text-muted-foreground">Top</span>
              <span className="font-medium">{data.outfit.top}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-secondary/50 p-4">
              <span className="text-sm font-medium text-muted-foreground">Bottom</span>
              <span className="font-medium">{data.outfit.bottom}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-secondary/50 p-4">
              <span className="text-sm font-medium text-muted-foreground">Footwear</span>
              <span className="font-medium">{data.outfit.footwear}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Color Palette Card */}
      <Card
        className="animate-fade-in-up gradient-card border-border/30 shadow-card overflow-hidden"
        style={{ animationDelay: "0.2s" }}
      >
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 font-serif text-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Palette className="h-5 w-5 text-primary" />
            </div>
            Color Palette
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {data.colorPalette.slice(0, 4).map((color, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div
                  className="h-12 w-12 rounded-xl border border-border/50 shadow-sm"
                  style={{ backgroundColor: color }}
                />
                <span className="text-xs font-medium text-muted-foreground">{color}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Accessories Card */}
      <Card
        className="animate-fade-in-up gradient-card border-border/30 shadow-card overflow-hidden"
        style={{ animationDelay: "0.3s" }}
      >
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 font-serif text-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Watch className="h-5 w-5 text-primary" />
            </div>
            Accessories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {data.accessories.map((accessory, index) => (
              <span
                key={index}
                className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground"
              >
                {accessory}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Explanation Card */}
      <Card
        className="animate-fade-in-up gradient-card border-border/30 shadow-card overflow-hidden"
        style={{ animationDelay: "0.4s" }}
      >
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 font-serif text-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            Why This Works For You
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="leading-relaxed text-muted-foreground">{data.explanation}</p>
        </CardContent>
      </Card>
    </div>
  );
}
