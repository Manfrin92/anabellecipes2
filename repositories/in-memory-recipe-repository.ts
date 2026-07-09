import { initialRecipes } from "@/mocks/recipes";
import { Recipe, RecipeInput } from "@/models/recipe";
import { RecipeRepository } from "@/repositories/recipe-repository";

let recipes: Recipe[] = [...initialRecipes];

export class InMemoryRecipeRepository implements RecipeRepository {
  async list(): Promise<Recipe[]> {
    return [...recipes];
  }

  async getById(id: string): Promise<Recipe | null> {
    return recipes.find((recipe) => recipe.id === id) ?? null;
  }

  async create(data: RecipeInput): Promise<Recipe> {
    const recipe: Recipe = { id: crypto.randomUUID(), ...data };
    recipes = [recipe, ...recipes];
    return recipe;
  }

  async update(id: string, data: RecipeInput): Promise<Recipe | null> {
    const index = recipes.findIndex((recipe) => recipe.id === id);
    if (index < 0) {
      return null;
    }

    const updatedRecipe: Recipe = { id, ...data };
    recipes[index] = updatedRecipe;
    return updatedRecipe;
  }

  async delete(id: string): Promise<boolean> {
    const initialLength = recipes.length;
    recipes = recipes.filter((recipe) => recipe.id !== id);
    return recipes.length < initialLength;
  }
}

export const recipeRepository = new InMemoryRecipeRepository();
