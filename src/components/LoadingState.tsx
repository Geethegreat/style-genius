import { Sparkles } from "lucide-react";

export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="relative mb-6">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="h-6 w-6 animate-pulse-soft text-primary" />
        </div>
      </div>
      <h3 className="mb-2 font-serif text-xl font-medium text-foreground">
        Analyzing your style...
      </h3>
      <p className="text-sm text-muted-foreground">
        Our AI is crafting personalized recommendations just for you
      </p>
    </div>
  );
}
