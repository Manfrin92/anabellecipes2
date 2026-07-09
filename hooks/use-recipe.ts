"use client";

import { useEffect, useState } from "react";

import { Recipe } from "@/models/recipe";
import { recipeService } from "@/services/recipe-service";

interface UseRecipeResult {
  recipe: Recipe | null;
  isLoading: boolean;
  error: string;
  removeRecipe: () => Promise<boolean>;
}

export function useRecipe(id: string): UseRecipeResult {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadRecipe(): Promise<void> {
      setIsLoading(true);
      setError("");

      try {
        const data = await recipeService.getById(id);
        if (isMounted) {
          setRecipe(data);
        }
      } catch {
        if (isMounted) {
          setError("detailsError");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadRecipe();

    return () => {
      isMounted = false;
    };
  }, [id]);

  async function removeRecipe(): Promise<boolean> {
    return recipeService.delete(id);
  }

  return { recipe, isLoading, error, removeRecipe };
}
