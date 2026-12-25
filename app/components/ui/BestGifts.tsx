import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import { CuratedProductCard, curatedProducts } from "./CuratedProductCard";
import { getProducts } from "@/lib/actions/products.action";
import { isDatabaseConfigured } from "@/lib/database";

export default async function BestGifts() {
    let products: Awaited<ReturnType<typeof getProducts>> = [];

    if (isDatabaseConfigured()) {
        try {
            products = await getProducts();
        } catch (error) {
            // Keep the storefront browsable when the database is unreachable.
            console.warn(
                "Storefront: showing the curated gift edit because products could not be loaded.",
                error instanceof Error ? error.message : error
            );
        }
    }

    const hasProducts = products.length > 0;

    return (
        <section
            id="best-sellers"
            className="scroll-mt-28 bg-cream-100 py-20 sm:py-24 lg:py-28"
        >
            <div className="shell">
                <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                        <p className="eyebrow">The gift edit</p>
                        <h2 className="mt-4 text-balance font-display text-[clamp(2.4rem,1.5rem+3vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
                            This week’s{" "}
                            <em className="font-medium italic text-brand">
                                best-loved
                            </em>{" "}
                            gifts.
                        </h2>
                    </div>
                    <div className="max-w-sm md:pb-1 md:text-right">
                        <p className="text-pretty text-[0.95rem] leading-relaxed text-ink-soft">
                            Tried, gifted and adored — the picks our community
                            keeps coming back to, wrapped and ready to go.
                        </p>
                        <Link
                            href="/shop"
                            className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-brand-bright decoration-2 underline-offset-[6px] transition-colors hover:text-brand"
                        >
                            Shop all gifts
                            <ArrowRight
                                aria-hidden="true"
                                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            />
                        </Link>
                    </div>
                </div>

                <div
                    className={`reveal mt-8 grid gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4 lg:gap-6 ${
                        hasProducts
                            ? "grid-cols-1 sm:grid-cols-2"
                            : "grid-cols-1 min-[350px]:grid-cols-2"
                    }`}
                >
                    {hasProducts
                        ? products.slice(0, 4).map((product) => (
                              <ProductCard
                                  key={product.id}
                                  {...product}
                                  reviews={product.reviews[0]}
                              />
                          ))
                        : curatedProducts.map((product) => (
                              <CuratedProductCard
                                  key={product.id}
                                  product={product}
                              />
                          ))}
                </div>
            </div>
        </section>
    );
}
