import { Recipe, RecipeInput } from "@/models/recipe";
import { getSupabaseClient } from "@/lib/supabase";
import { RecipeRepository } from "@/repositories/recipe-repository";

interface RecipeRow {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  steps: string[];
}

function toModel(row: RecipeRow): Recipe {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    ingredients: row.ingredients,
    steps: row.steps,
  };
}

export class SupabaseRecipeRepository implements RecipeRepository {
  async list(): Promise<Recipe[]> {
    const { data, error } = await getSupabaseClient()
      .from("recipes")
      .select("id,title,description,ingredients,steps");

    if (error) {
      throw error;
    }

    return (data as RecipeRow[]).map(toModel);
  }

  async getById(id: string): Promise<Recipe | null> {
    const { data, error } = await getSupabaseClient()
      .from("recipes")
      .select("id,title,description,ingredients,steps")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      throw error;
    }

    if (!data) {
      return null;
    }

    return toModel(data as RecipeRow);
  }

  async create(input: RecipeInput): Promise<Recipe> {
    const { data, error } = await getSupabaseClient()
      .from("recipes")
      .insert({
        title: input.title,
        description: input.description,
        ingredients: input.ingredients,
        steps: input.steps,
      })
      .select("id,title,description,ingredients,steps")
      .single();

    if (error) {
      throw error;
    }

    return toModel(data as RecipeRow);
  }

  async update(id: string, input: RecipeInput): Promise<Recipe | null> {
    const { data, error } = await getSupabaseClient()
      .from("recipes")
      .update({
        title: input.title,
        description: input.description,
        ingredients: input.ingredients,
        steps: input.steps,
      })
      .eq("id", id)
      .select("id,title,description,ingredients,steps")
      .maybeSingle();

    if (error) {
      throw error;
    }

    if (!data) {
      return null;
    }

    return toModel(data as RecipeRow);
  }

  async delete(id: string): Promise<boolean> {
    const { error } = await getSupabaseClient().from("recipes").delete().eq("id", id);

    if (error) {
      throw error;
    }

    return true;
  }
}

export const supabaseRecipeRepository = new SupabaseRecipeRepository();
