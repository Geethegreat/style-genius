import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sparkles } from "lucide-react";

export interface StyleFormData {
  name: string;
  gender: string;
  skinTone: string;
  occasion: string;
  fashionPreference: string;
}

interface StyleFormProps {
  onSubmit: (data: StyleFormData) => void;
  isLoading: boolean;
}

export function StyleForm({ onSubmit, isLoading }: StyleFormProps) {
  const [formData, setFormData] = useState<StyleFormData>({
    name: "",
    gender: "",
    skinTone: "",
    occasion: "",
    fashionPreference: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isFormValid =
    formData.name &&
    formData.gender &&
    formData.skinTone &&
    formData.occasion &&
    formData.fashionPreference;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-sm font-medium text-foreground/80">
          Your Name
        </Label>
        <Input
          id="name"
          type="text"
          placeholder="Enter your name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="h-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm transition-all focus:border-primary focus:ring-primary/20"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground/80">Gender</Label>
          <Select
            value={formData.gender}
            onValueChange={(value) => setFormData({ ...formData, gender: value })}
          >
            <SelectTrigger className="h-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground/80">Skin Tone</Label>
          <Select
            value={formData.skinTone}
            onValueChange={(value) => setFormData({ ...formData, skinTone: value })}
          >
            <SelectTrigger className="h-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm">
              <SelectValue placeholder="Select skin tone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fair">Fair</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="olive">Olive</SelectItem>
              <SelectItem value="deep">Deep</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground/80">Occasion</Label>
          <Select
            value={formData.occasion}
            onValueChange={(value) => setFormData({ ...formData, occasion: value })}
          >
            <SelectTrigger className="h-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm">
              <SelectValue placeholder="Select occasion" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="casual">Casual</SelectItem>
              <SelectItem value="formal">Formal</SelectItem>
              <SelectItem value="party">Party</SelectItem>
              <SelectItem value="business">Business</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground/80">
            Fashion Preference
          </Label>
          <Select
            value={formData.fashionPreference}
            onValueChange={(value) =>
              setFormData({ ...formData, fashionPreference: value })
            }
          >
            <SelectTrigger className="h-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm">
              <SelectValue placeholder="Select style" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="minimal">Minimal</SelectItem>
              <SelectItem value="trendy">Trendy</SelectItem>
              <SelectItem value="traditional">Traditional</SelectItem>
              <SelectItem value="streetwear">Streetwear</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button
        type="submit"
        variant="hero"
        size="xl"
        className="w-full"
        disabled={!isFormValid || isLoading}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
            Analyzing your style...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            Get My Style Advice
          </span>
        )}
      </Button>
    </form>
  );
}
