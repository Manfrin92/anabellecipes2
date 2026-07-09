"use client";

import Link from "next/link";
import { ArrowLeft, Edit3, ShoppingBasket, Trash2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import { Button, buttonVariants } from "@/components/ui/button";
import { useRecipe } from "@/hooks/use-recipe";
import { t } from "@/lib/i18n";
import { recipeService } from "@/services/recipe-service";

export default function RecipeDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const router = useRouter();
  const { recipe, isLoading, error } = useRecipe(id);

  async function handleDelete(): Promise<void> {
    await recipeService.delete(id);
    router.push("/");
    router.refresh();
  }

  if (isLoading) {
    return <main className="mx-auto max-w-5xl px-4 py-10">{t("detailsLoading")}</main>;
  }

  if (error) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 text-(--error)">
        {t("detailsError")}
      </main>
    );
  }

  if (!recipe) {
    return <main className="mx-auto max-w-5xl px-4 py-10">{t("detailsNotFound")}</main>;
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-8 sm:px-6">
      <header className="mb-8 flex items-start justify-between gap-3">
        <div className="space-y-3">
          <Link
            href="/"
            aria-label={t("back")}
            className={buttonVariants({ variant: "ghost", size: "icon" })}
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="font-headline text-3xl font-bold text-(--primary) sm:text-4xl">
            {recipe.title}
          </h1>
          <p className="max-w-3xl text-(--on-surface-variant)">{recipe.description}</p>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/recipes/${recipe.id}/edit`}
            aria-label={t("detailsEdit")}
            className={buttonVariants({ variant: "outline", size: "icon" })}
          >
            <Edit3 className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <section className="rounded-xl border border-[rgba(139,114,99,0.35)] bg-white p-6 shadow-[0_4px_12px_rgba(245,124,0,0.08)]">
          <h2 className="mb-5 flex items-center gap-2 font-headline text-2xl font-semibold">
            <ShoppingBasket className="h-5 w-5 text-(--primary)" />
            {t("detailsIngredients")}
          </h2>
          <ul className="space-y-3">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient} className="text-(--on-surface-variant)">
                {ingredient}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-5 font-headline text-2xl font-semibold text-(--on-surface)">
            {t("detailsPreparation")}
          </h2>
          <ol className="space-y-5">
            {recipe.steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-(--primary-container) text-sm font-bold text-white">
                  {index + 1}
                </span>
                <p className="text-(--on-surface-variant)">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="mt-10 border-t border-(--outline-variant) pt-6">
        <Button variant="outline" onClick={() => void handleDelete()}>
          <Trash2 className="h-4 w-4" />
          {t("detailsDelete")}
        </Button>
      </div>
    </main>
  );
}
