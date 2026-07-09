export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  steps: string[];
}

export interface RecipeInput {
  title: string;
  description: string;
  ingredients: string[];
  steps: string[];
}
