"use client";

import { Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { AdminLoginModal } from "@/components/admin-login-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRecipeForm, RecipeFormValues } from "@/hooks/use-recipe-form";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { Recipe } from "@/models/recipe";

interface RecipeFormProps {
  recipe?: Recipe | null;
}

export function RecipeForm({ recipe }: RecipeFormProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [pendingValues, setPendingValues] = useState<RecipeFormValues | null>(null);
  const { form, createRecipe, updateRecipe } = useRecipeForm(recipe);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const isEdit = Boolean(recipe);

  useEffect(() => {
    let timeoutId: number | undefined;

    void (async () => {
      if (!(await isAdminAuthenticated())) {
        timeoutId = window.setTimeout(() => {
          setIsLoginOpen(true);
        }, 0);
      }
    })();

    return () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  async function saveRecipe(values: RecipeFormValues): Promise<void> {
    setIsSaving(true);

    if (isEdit && recipe) {
      await updateRecipe(recipe.id, values);
      router.push(`/recipes/${recipe.id}`);
      router.refresh();
      return;
    }

    const created = await createRecipe(values);
    router.push(`/recipes/${created.id}`);
    router.refresh();
  }

  const onSubmit = handleSubmit(async (values) => {
    if (!(await isAdminAuthenticated())) {
      setPendingValues(values);
      setIsLoginOpen(true);
      return;
    }

    await saveRecipe(values);
  });

  async function handleLoginSuccess(): Promise<void> {
    setIsLoginOpen(false);

    if (!pendingValues) {
      return;
    }

    const values = pendingValues;
    setPendingValues(null);
    await saveRecipe(values);
  }

  return (
    <form className="space-y-8" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" placeholder="Título" {...register("title")} />
        {errors.title && <p className="text-sm text-(--error)">{errors.title.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" rows={3} placeholder="Descrição" {...register("description")} />
        {errors.description && (
          <p className="text-sm text-(--error)">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="ingredientsRaw">Ingredients</Label>
        <Textarea
          id="ingredientsRaw"
          rows={8}
          placeholder="Ingredientes, um por linha"
          {...register("ingredientsRaw")}
        />
        {errors.ingredientsRaw && (
          <p className="text-sm text-(--error)">{errors.ingredientsRaw.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="stepsRaw">Steps</Label>
        <Textarea
          id="stepsRaw"
          rows={10}
          placeholder="Passos, um por linha"
          {...register("stepsRaw")}
        />
        {errors.stepsRaw && (
          <p className="text-sm text-(--error)">{errors.stepsRaw.message}</p>
        )}
      </div>

      <div className="sticky bottom-0 left-0 flex gap-3 border-t border-(--outline-variant) bg-(--surface) py-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isSaving}>
          <Save className="h-4 w-4" />
          {isSaving ? "Salvando..." : "Salvar"}
        </Button>
      </div>

      <AdminLoginModal
        isOpen={isLoginOpen}
        onClose={() => {
          setIsLoginOpen(false);
          setPendingValues(null);
        }}
        onSuccess={() => void handleLoginSuccess()}
      />
    </form>
  );
}
