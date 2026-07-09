"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useParams } from "next/navigation";

import { RecipeForm } from "@/components/recipe-form";
import { buttonVariants } from "@/components/ui/button";
import { useRecipe } from "@/hooks/use-recipe";
import { t } from "@/lib/i18n";

export default function EditRecipePage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const { recipe, isLoading, error } = useRecipe(id);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-20 pt-8 sm:px-6">
      <div className="mb-8 flex items-center gap-3">
        <Link
          href={`/recipes/${id}`}
          aria-label={t("back")}
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="font-headline text-3xl font-bold text-(--primary)">
          {t("formEditTitle")}
        </h1>
      </div>

      {isLoading && <p>{t("detailsLoading")}</p>}
      {error && <p className="text-(--error)">{t("detailsError")}</p>}
      {!isLoading && !recipe && <p>{t("detailsNotFound")}</p>}
      {recipe && <RecipeForm recipe={recipe} />}
    </main>
  );
}
