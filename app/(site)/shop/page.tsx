import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import {
    getAllCategoriesNames,
    getProductByParams
} from "@/lib/actions/products.action";
import ProductCard from "@/app/components/ui/ProductCard";
import { PaginationDemo } from "../../components/Pagination";
import CategoryList from "@/app/components/CategoryList";
import {
    CuratedProductCard,
    curatedProducts
} from "@/app/components/ui/CuratedProductCard";
import { isDatabaseConfigured } from "@/lib/database";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Shop all gifts",
    description:
        "Explore curated gifts for every occasion — wrapped, noted and ready to send."
};

interface ShopPageProps {
    search?: string;
    page?: string;
    category?: string;
}

const ShopPage = async ({
    searchParams
}: {
    searchParams: Promise<ShopPageProps>;
}) => {
    const resolvedParams = await searchParams;
    const search = resolvedParams.search || "";
    const categoryParam = resolvedParams.category || "";
    const category = categoryParam === "" ? [] : categoryParam.split(",");
    const currentPage = Number(resolvedParams.page) || 1;
    const limit = 8;

    let products: Awaited<
        ReturnType<typeof getProductByParams>
    >["products"] = [];
    let totalCount = 0;
    let categories: Awaited<ReturnType<typeof getAllCategoriesNames>> = [];
    let previewMode = !isDatabaseConfigured();

    if (!previewMode) {
        try {
            const [productResult, categoryResult] = await Promise.all([
                getProductByParams(search, currentPage, limit, category),
                getAllCategoriesNames()
            ]);

            products = productResult.products;
            totalCount = productResult.totalCount;
            categories = categoryResult;
        } catch (error) {
            console.warn(
                "Shop: showing the curated preview edit because the catalogue could not be loaded.",
                error instanceof Error ? error.message : error
            );
            previewMode = true;
        }
    }

    const totalPages = Math.ceil(totalCount / limit);
    const query = search.trim().toLowerCase();
    const previewProducts = previewMode
        ? curatedProducts.filter(
              (product) =>
                  !query ||
                  product.name.toLowerCase().includes(query) ||
                  product.category.toLowerCase().includes(query) ||
                  product.badge?.toLowerCase().includes(query)
          )
        : [];

    return (
        <section className="min-h-screen w-full bg-cream-50 py-10 sm:py-14">
            <div className="shell">
                <div className="mb-8 max-w-2xl">
                    <p className="eyebrow">The gift edit</p>
                    <h1 className="mt-4 text-balance font-display text-[clamp(2.4rem,1.6rem+3vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
                        {search ? (
                            <>
                                Gifts for{" "}
                                <em className="font-medium italic text-brand">
                                    “{search}”
                                </em>
                            </>
                        ) : (
                            <>
                                Shop all{" "}
                                <em className="font-medium italic text-brand">
                                    gifts.
                                </em>
                            </>
                        )}
                    </h1>
                    <p className="mt-3 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-ink-soft">
                        Explore our curated collection of gifts for every
                        occasion — wrapped, noted and ready to send.
                    </p>
                </div>

                {!previewMode && (
                    <CategoryList categories={categories} category={category} />
                )}

                {previewMode ? (
                    <>
                        <p className="mb-7 flex max-w-2xl items-start gap-2.5 rounded-2xl border border-ink/10 bg-cream-100 px-4 py-3 text-sm leading-relaxed text-ink-soft">
                            <Sparkles
                                aria-hidden="true"
                                className="mt-0.5 size-4 shrink-0 text-brand"
                            />
                            <span>
                                <span className="font-semibold text-ink">
                                    Preview mode.
                                </span>{" "}
                                You’re seeing the curated gift edit. Connect
                                the catalogue database to load live products.
                            </span>
                        </p>

                        {previewProducts.length > 0 ? (
                            <div className="grid grid-cols-1 gap-4 min-[350px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                                {previewProducts.map((product) => (
                                    <CuratedProductCard
                                        key={product.id}
                                        product={product}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="rounded-2xl border border-ink/10 bg-cream-100 px-5 py-8 text-center text-sm text-ink-soft">
                                No gifts match “{search}”. Try another search or{" "}
                                <Link
                                    href="/shop"
                                    className="font-semibold text-brand underline decoration-brand-bright/60 decoration-2 underline-offset-4"
                                >
                                    browse the full edit
                                </Link>
                                .
                            </p>
                        )}
                    </>
                ) : (
                    <div className="w-full rounded-[1.75rem] border border-ink/10 bg-cream-100 p-4 sm:p-6">
                        {products.length > 0 ? (
                            <>
                                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                    {products.map((product) => (
                                        <ProductCard
                                            key={product.id}
                                            {...product}
                                            reviews={product.reviews[0]}
                                        />
                                    ))}
                                </div>
                                <PaginationDemo totalPages={totalPages} />
                            </>
                        ) : (
                            <p className="py-8 text-center text-sm text-ink-soft">
                                No products available.
                            </p>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ShopPage;
