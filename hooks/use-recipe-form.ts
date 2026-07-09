"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { t } from "@/lib/i18n";
import { Recipe } from "@/models/recipe";
import { RecipeInput } from "@/models/recipe";
import { recipeService } from "@/services/recipe-service";

const recipeFormSchema = z.object({
  title: z.string().trim().min(1, t("validationTitle")),
  description: z.string().trim().min(1, t("validationDescription")),
  ingredientsRaw: z.string().trim().min(1, t("validationIngredients")),
  stepsRaw: z.string().trim().min(1, t("validationSteps")),
});

export type RecipeFormValues = z.infer<typeof recipeFormSchema>;

function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function toInput(values: RecipeFormValues): RecipeInput {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    ingredients: splitLines(values.ingredientsRaw),
    steps: splitLines(values.stepsRaw),
  };
}

export function useRecipeForm(defaultRecipe?: Recipe | null) {
  const defaultValues = useMemo<RecipeFormValues>(
    () => ({
      title: defaultRecipe?.title ?? "",
      description: defaultRecipe?.description ?? "",
      ingredientsRaw: defaultRecipe?.ingredients.join("\n") ?? "",
      stepsRaw: defaultRecipe?.steps.join("\n") ?? "",
    }),
    [defaultRecipe],
  );

  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeFormSchema),
    defaultValues,
  });

  async function createRecipe(values: RecipeFormValues): Promise<Recipe> {
    return recipeService.create(toInput(values));
  }

  async function updateRecipe(id: string, values: RecipeFormValues): Promise<Recipe | null> {
    return recipeService.update(id, toInput(values));
  }

  return { form, createRecipe, updateRecipe };
}
