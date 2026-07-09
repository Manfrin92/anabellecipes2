import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Recipe } from "@/models/recipe";
import { Card } from "@/components/ui/card";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link href={`/recipes/${recipe.id}`}>
      <Card className="group h-full p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(245,124,0,0.12)]">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <h3 className="font-headline text-2xl font-semibold text-(--on-surface)">
              {recipe.title}
            </h3>
            <p className="line-clamp-2 text-(--on-surface-variant)">
              {recipe.description}
            </p>
          </div>
          <ChevronRight className="mt-1 h-5 w-5 text-(--primary)" />
        </div>
      </Card>
    </Link>
  );
}
