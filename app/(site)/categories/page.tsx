import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import CategoryCard from "@/app/components/ui/CategoryCard";
import { getAllCategories } from "@/lib/actions/products.action";
import { isDatabaseConfigured } from "@/lib/database";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Explore categories",
    description:
        "Find the perfect gift for every occasion, from birthdays and anniversaries to just because."
};

const previewCategories = [
    {
        id: "preview-birthdays",
        name: "Birthdays",
        imageUrl: "/images/occasion-birthday.jpg"
    },
    {
        id: "preview-anniversaries",
        name: "Anniversaries",
        imageUrl: "/images/occasion-anniversary.jpg"
    },
    {
        id: "preview-just-because",
        name: "Just because",
        imageUrl: "/images/occasion-just-because.jpg"
    },
    {
        id: "preview-festive",
        name: "Festive & new beginnings",
        imageUrl: "/images/occasion-festive.jpg"
    }
];

const CategoryPage = async () => {
    let categories: Awaited<ReturnType<typeof getAllCategories>> = [];
    let previewMode = !isDatabaseConfigured();

    if (!previewMode) {
        try {
            categories = await getAllCategories();
        } catch (error) {
            console.warn(
                "Categories: showing the preview collection because the catalogue could not be loaded.",
                error instanceof Error ? error.message : error
            );
            previewMode = true;
        }
    }

    const items = previewMode
        ? previewCategories.map((category) => ({
              ...category,
              href: "/shop"
          }))
        : categories.map((category) => ({
              id: category.id,
              name: category.name,
              imageUrl:
                  category.products[0]?.images[0] ||
                  "/images/occasion-just-because.jpg",
              href: `/categories/${category.id}`
          }));

    return (
        <section className="min-h-screen bg-cream-50 py-14 sm:py-20">
            <div className="shell">
                <div className="max-w-2xl">
                    <p className="eyebrow">Browse the collection</p>
                    <h1 className="mt-4 text-balance font-display text-[clamp(2.4rem,1.6rem+3vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
                        Explore{" "}
                        <em className="font-medium italic text-brand">
                            categories.
                        </em>
                    </h1>
                    <p className="mt-4 max-w-xl text-pretty text-[0.98rem] leading-relaxed text-ink-soft">
                        Discover the perfect gift across our curated
                        collection — for every milestone and every just-because
                        moment in between.
                    </p>
                </div>

                {previewMode && (
                    <p className="mt-7 flex max-w-2xl items-start gap-2.5 rounded-2xl border border-ink/10 bg-cream-100 px-4 py-3 text-sm leading-relaxed text-ink-soft">
                        <Sparkles
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-brand"
                        />
                        <span>
                            <span className="font-semibold text-ink">
                                Preview mode.
                            </span>{" "}
                            You’re seeing the curated gift edits. Connect the
                            catalogue database to load live categories.
                        </span>
                    </p>
                )}

                {items.length > 0 ? (
                    <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {items.map((category) => (
                            <CategoryCard
                                key={category.id}
                                categoryId={category.id}
                                name={category.name}
                                imageUrl={category.imageUrl}
                                href={category.href}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="mt-10 rounded-2xl border border-ink/10 bg-cream-100 px-5 py-10 text-center">
                        <p className="text-sm text-ink-soft">
                            No categories are available yet.
                        </p>
                        <Link
                            href="/shop"
                            className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline decoration-brand-bright/60 decoration-2 underline-offset-4"
                        >
                            Browse all gifts
                            <ArrowRight
                                aria-hidden="true"
                                className="size-4 transition-transform group-hover:translate-x-0.5"
                            />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default CategoryPage;
