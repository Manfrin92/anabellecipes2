import { Recipe, RecipeInput } from "@/models/recipe";
import { recipeRepository } from "@/repositories/in-memory-recipe-repository";

function normalizeText(value: string): string {
  return value.trim().toLowerCase();
}

export const recipeService = {
  async list(search?: string): Promise<Recipe[]> {
    const recipes = await recipeRepository.list();
    if (!search?.trim()) {
      return recipes;
    }

    const query = normalizeText(search);
    return recipes.filter((recipe) =>
      normalizeText(recipe.title).includes(query),
    );
  },

  async getById(id: string): Promise<Recipe | null> {
    return recipeRepository.getById(id);
  },

  async create(data: RecipeInput): Promise<Recipe> {
    return recipeRepository.create(data);
  },

  async update(id: string, data: RecipeInput): Promise<Recipe | null> {
    return recipeRepository.update(id, data);
  },

  async delete(id: string): Promise<boolean> {
    return recipeRepository.delete(id);
  },
};
