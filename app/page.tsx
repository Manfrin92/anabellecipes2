"use client";

import Link from "next/link";
import { Plus, Search } from "lucide-react";

import { RecipeCard } from "@/components/recipe-card";
import { Input } from "@/components/ui/input";
import { useRecipes } from "@/hooks/use-recipes";
import { t } from "@/lib/i18n";

export default function Home() {
  const { recipes, isLoading, error, search, setSearch } = useRecipes();

  return (
    <>
      <header className="sticky top-0 z-30 h-16 border-b border-(--outline-variant) bg-(--surface) shadow-[0_4px_12px_rgba(245,124,0,0.08)]">
        <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="font-headline text-2xl font-bold text-(--primary)">
            {t("appTitle")}
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-6">
        <section className="mb-10 space-y-6">
          <h1 className="font-headline text-3xl font-bold text-(--on-surface) sm:text-4xl">
            {t("listTitle")}
          </h1>

          <div className="relative max-w-2xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-(--outline)" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="pl-12"
              placeholder={t("listSearchPlaceholder")}
            />
          </div>
        </section>

        {isLoading && <p>{t("listLoading")}</p>}
        {error && <p className="text-(--error)">{t("listError")}</p>}

        {!isLoading && !error && recipes.length === 0 && (
          <p className="text-(--on-surface-variant)">{t("listEmpty")}</p>
        )}

        {!isLoading && !error && recipes.length > 0 && (
          <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </section>
        )}
      </main>

      <Link
        href="/recipes/new"
        className="fixed bottom-6 right-6 z-40 flex h-14 items-center gap-2 rounded-full bg-(--primary-container) px-5 text-sm font-semibold text-white shadow-lg transition hover:brightness-105"
      >
        <Plus className="h-5 w-5" />
        {t("newRecipe")}
      </Link>
    </>
  );
}
