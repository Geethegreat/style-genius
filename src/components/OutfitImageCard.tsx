import { Shirt } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Skeleton } from "@/components/ui/skeleton";

interface OutfitImageCardProps {
  imageUrl: string | null;
  isLoading: boolean;
}

export function OutfitImageCard({ imageUrl, isLoading }: OutfitImageCardProps) {
  return (
    <Card className="animate-fade-in-up gradient-card border-border/30 shadow-card overflow-hidden">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 font-serif text-xl">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Shirt className="h-5 w-5 text-primary" />
          </div>
          Your Look
        </CardTitle>
      </CardHeader>
      <CardContent>
        <AspectRatio ratio={3 / 4} className="overflow-hidden rounded-2xl bg-secondary/30">
          {isLoading ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8">
              <Skeleton className="h-full w-full" />
              <p className="absolute text-sm text-muted-foreground animate-pulse-soft">
                Generating your outfit...
              </p>
            </div>
          ) : imageUrl ? (
            <img
              src={imageUrl}
              alt="AI-generated outfit on mannequin"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <p className="text-sm text-muted-foreground">
                Image unavailable
              </p>
            </div>
          )}
        </AspectRatio>
      </CardContent>
    </Card>
  );
}
