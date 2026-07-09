import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { RecipeForm } from "@/components/recipe-form";
import { buttonVariants } from "@/components/ui/button";

export default function NewRecipePage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-20 pt-8 sm:px-6">
      <div className="mb-8 flex items-center gap-3">
        <Link
          href="/"
          aria-label="back"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="font-headline text-3xl font-bold text-(--primary)">
          Criar Nova Receita
        </h1>
      </div>

      <RecipeForm />
    </main>
  );
}
