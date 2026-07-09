"use client";

import { useCallback, useEffect, useState } from "react";

import { Recipe } from "@/models/recipe";
import { recipeService } from "@/services/recipe-service";

interface UseRecipesResult {
  recipes: Recipe[];
  isLoading: boolean;
  error: string;
  search: string;
  setSearch: (value: string) => void;
  removeRecipe: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useRecipes(): UseRecipesResult {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const data = await recipeService.list(search);
      setRecipes(data);
    } catch {
      setError("listError");
    } finally {
      setIsLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void refresh();
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [refresh]);

  const removeRecipe = useCallback(async (id: string) => {
    const removed = await recipeService.delete(id);
    if (removed) {
      await refresh();
    }
  }, [refresh]);

  return { recipes, isLoading, error, search, setSearch, removeRecipe, refresh };
}
