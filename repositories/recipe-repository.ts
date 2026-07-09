import { Recipe, RecipeInput } from "@/models/recipe";

export interface RecipeRepository {
  list(): Promise<Recipe[]>;
  getById(id: string): Promise<Recipe | null>;
  create(data: RecipeInput): Promise<Recipe>;
  update(id: string, data: RecipeInput): Promise<Recipe | null>;
  delete(id: string): Promise<boolean>;
}
