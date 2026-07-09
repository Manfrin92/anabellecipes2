"use client";

import { Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { t } from "@/lib/i18n";
import { Recipe } from "@/models/recipe";
import { useRecipeForm } from "@/hooks/use-recipe-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface RecipeFormProps {
  recipe?: Recipe | null;
}

export function RecipeForm({ recipe }: RecipeFormProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const { form, createRecipe, updateRecipe } = useRecipeForm(recipe);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const isEdit = Boolean(recipe);

  const onSubmit = handleSubmit(async (values) => {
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
  });

  return (
    <form className="space-y-8" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="title">{t("formTitleLabel")}</Label>
        <Input
          id="title"
          placeholder={t("formTitlePlaceholder")}
          {...register("title")}
        />
        {errors.title && <p className="text-sm text-(--error)">{errors.title.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">{t("formDescriptionLabel")}</Label>
        <Textarea
          id="description"
          rows={3}
          placeholder={t("formDescriptionPlaceholder")}
          {...register("description")}
        />
        {errors.description && (
          <p className="text-sm text-(--error)">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="ingredientsRaw">{t("formIngredientsLabel")}</Label>
        <Textarea
          id="ingredientsRaw"
          rows={8}
          placeholder={t("formIngredientsPlaceholder")}
          {...register("ingredientsRaw")}
        />
        {errors.ingredientsRaw && (
          <p className="text-sm text-(--error)">{errors.ingredientsRaw.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="stepsRaw">{t("formStepsLabel")}</Label>
        <Textarea
          id="stepsRaw"
          rows={10}
          placeholder={t("formStepsPlaceholder")}
          {...register("stepsRaw")}
        />
        {errors.stepsRaw && (
          <p className="text-sm text-(--error)">{errors.stepsRaw.message}</p>
        )}
      </div>

      <div className="sticky bottom-0 left-0 flex gap-3 border-t border-(--outline-variant) bg-(--surface) py-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          {t("formCancel")}
        </Button>
        <Button type="submit" disabled={isSaving}>
          <Save className="h-4 w-4" />
          {isSaving ? t("formLoading") : t("formSave")}
        </Button>
      </div>
    </form>
  );
}
