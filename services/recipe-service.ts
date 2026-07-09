import { Recipe, RecipeInput } from "@/models/recipe";
import { recipeRepository } from "@/repositories/in-memory-recipe-repository";
import { supabaseRecipeRepository } from "@/repositories/supabase-recipe-repository";

function normalizeText(value: string): string {
  return value.trim().toLowerCase();
}

const hasSupabaseConfig =
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

const activeRecipeRepository = hasSupabaseConfig
  ? supabaseRecipeRepository
  : recipeRepository;

export const recipeService = {
  async list(search?: string): Promise<Recipe[]> {
    const recipes = await activeRecipeRepository.list();
    if (!search?.trim()) {
      return recipes;
    }

    const query = normalizeText(search);
    return recipes.filter((recipe) =>
      normalizeText(recipe.title).includes(query),
    );
  },

  async getById(id: string): Promise<Recipe | null> {
    return activeRecipeRepository.getById(id);
  },

  async create(data: RecipeInput): Promise<Recipe> {
    return activeRecipeRepository.create(data);
  },

  async update(id: string, data: RecipeInput): Promise<Recipe | null> {
    return activeRecipeRepository.update(id, data);
  },

  async delete(id: string): Promise<boolean> {
    return activeRecipeRepository.delete(id);
  },
};
