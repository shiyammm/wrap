"use client";

import { Button } from "@/components/ui/button";
import { currency } from "@/constants";
import { formatMoney } from "@/lib/format";
import {
    addToCart,
    getProductFromCart,
    updateCartFromCard
} from "@/lib/actions/cart.action";
import { useSession } from "@/lib/auth-client";
import { Category, Product, Review } from "@/prisma/generated";
import { ArrowUpRight, Minus, Plus, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import BuySheet from "../buy/BuySheet";

function ProductCard({
    name,
    category,
    images,
    basePrice,
    discountedPrice,
    description,
    inStock,
    id,
    seller,
    reviews
}: Product & {
    category: Category | null;
    seller: { name: string };
    reviews?: Partial<Review> | null;
}) {
    const router = useRouter();
    const { data } = useSession();
    const [isPending, startTransition] = useTransition();
    const [quantity, setQuantity] = useState(0);
    const [openBuyNow, setOpenBuyNow] = useState(false);

    const userId = data?.user?.id || "";
    const ratingValue =
        reviews?.rating && reviews.rating > 0 ? reviews.rating : null;

    const hasDiscount =
        typeof discountedPrice === "number" &&
        discountedPrice > 0 &&
        discountedPrice < basePrice;
    const effectivePrice = hasDiscount ? discountedPrice! : basePrice;
    const compareAt = hasDiscount ? basePrice : null;
    const discountPercent = hasDiscount
        ? Math.round((1 - effectivePrice / basePrice) * 100)
        : 0;
    const canBuy = inStock > 0;
    const visibleQuantity = userId ? quantity : 0;

    const fetchProductFromCart = async () => {
        if (!userId) return;

        try {
            const res = await getProductFromCart(id, userId);
            const firstProduct = res?.product?.[0];

            if (firstProduct?.productId === id) {
                setQuantity(firstProduct.quantity);
            } else {
                setQuantity(0);
            }
        } catch (err) {
            console.error("Failed to fetch cart product", err);
            setQuantity(0);
        }
    };

    useEffect(() => {
        if (!userId) return;

        let active = true;

        getProductFromCart(id, userId)
            .then((res) => {
                if (!active) return;
                const firstProduct = res?.product?.[0];
                setQuantity(
                    firstProduct?.productId === id
                        ? firstProduct.quantity
                        : 0
                );
            })
            .catch((err) => {
                console.error("Failed to fetch cart product", err);
                if (active) setQuantity(0);
            });

        return () => {
            active = false;
        };
    }, [id, userId]);

    const onAddToCart = async (
        productId: string,
        quantityToAdd: number,
        currentUserId: string
    ) => {
        if (!currentUserId) {
            toast.error("You must be logged in to add items to the cart.");
            setTimeout(() => {
                router.push("/login");
            }, 2000);
            return;
        }

        startTransition(async () => {
            try {
                const res = await addToCart(
                    productId,
                    quantityToAdd,
                    currentUserId
                );

                if (!res) {
                    throw new Error("Failed to add item to cart");
                }
                await fetchProductFromCart();

                toast.success("Item added to cart", {
                    description: "Check your cart to proceed with checkout."
                });
            } catch (error) {
                console.error("Add to cart error:", error);
                toast.error(
                    "Something went wrong while adding item to cart."
                );
            }
        });
    };

    const onBuyNow = () => {
        if (!userId) {
            toast.error("Please log in to buy this gift.");
            setTimeout(() => {
                router.push("/login");
            }, 1500);
            return;
        }
        setOpenBuyNow(true);
    };

    const updateQuantity = async (
        productId: string,
        change: number
    ) => {
        if (!userId) return;

        const newQuantity = quantity + change;

        if (newQuantity > inStock) return;

        const previousQuantity = quantity;
        setQuantity(newQuantity);

        try {
            const result = await updateCartFromCard(
                userId,
                newQuantity,
                productId
            );

            if (!result) {
                throw new Error("Failed to update cart");
            }

            if (newQuantity <= 0) {
                toast.success("Item removed from cart");
            }
        } catch (err) {
            setQuantity(previousQuantity);
            toast.error("Something went wrong. Try again.");
            console.error(err);
        }
    };

    return (
        <>
            <article className="group relative flex h-full flex-col rounded-[1.75rem] border border-ink/10 bg-cream-50 p-3 shadow-[0_18px_40px_-34px_rgba(30,25,21,0.45)] transition-[border-color,box-shadow] duration-300 hover:border-ink/20 hover:shadow-[0_28px_55px_-36px_rgba(30,25,21,0.5)]">
                <div className="relative overflow-hidden rounded-[1.3rem] bg-gradient-to-br from-[#fbe9dd] via-[#f7e1d2] to-[#efd0bd]">
                    <div className="relative aspect-[4/5] overflow-hidden">
                        <Image
                            src={images?.[0] || "/images/wrap-premium.jpg"}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                            className="object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
                        />
                    </div>
                    {discountPercent > 0 && (
                        <span className="absolute left-3.5 top-3.5 rounded-full bg-cream-50/95 px-3 py-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-brand shadow-sm backdrop-blur">
                            Save {discountPercent}%
                        </span>
                    )}
                </div>

                <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                    <div className="flex items-center justify-between gap-3 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                        <span className="capitalize">
                            {category?.name || "Gift"}
                        </span>
                        <span className="truncate font-medium normal-case tracking-normal text-ink-soft/85">
                            By {seller?.name || "Wrap It"}
                        </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-[1.35rem] font-semibold leading-[1.14] tracking-[-0.018em] text-ink">
                        <Link
                            href={`/shop/${id}`}
                            className="transition-colors after:absolute after:inset-0 after:z-0 hover:text-brand"
                        >
                            {name}
                        </Link>
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        {ratingValue ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-ink">
                                <Star
                                    aria-hidden="true"
                                    className="size-3.5 fill-brand-bright text-brand-bright"
                                />
                                {ratingValue.toFixed(1)}
                                <span className="font-normal text-ink-soft">
                                    rating
                                </span>
                            </span>
                        ) : (
                            <span className="text-ink-soft">New arrival</span>
                        )}
                        {canBuy ? (
                            <span className="ml-auto inline-flex items-center gap-1.5 text-ink-soft">
                                <span
                                    aria-hidden="true"
                                    className="size-1.5 rounded-full bg-emerald-600"
                                />
                                In stock
                            </span>
                        ) : (
                            <span className="ml-auto text-ink-soft">
                                Sold out
                            </span>
                        )}
                    </div>

                    {description && (
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">
                            {description}
                        </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <span className="text-[1.05rem] font-semibold text-ink">
                            {formatMoney(effectivePrice, currency)}
                        </span>
                        {compareAt && (
                            <span className="text-sm text-ink-soft line-through decoration-ink-soft/50">
                                {formatMoney(compareAt, currency)}
                            </span>
                        )}
                    </div>

                    <div className="relative z-10 mt-4 grid gap-2">
                        {visibleQuantity > 0 ? (
                            <div className="flex h-11 items-center justify-between rounded-full border border-ink/15 bg-white/50 px-1.5">
                                <button
                                    type="button"
                                    onClick={() =>
                                        updateQuantity(id, -1)
                                    }
                                    aria-label={`Decrease quantity of ${name}`}
                                    className="grid size-8 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5"
                                >
                                    <Minus
                                        aria-hidden="true"
                                        className="size-4"
                                    />
                                </button>
                                <span
                                    className="text-sm font-semibold tabular-nums text-ink"
                                    aria-live="polite"
                                >
                                    {visibleQuantity}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => updateQuantity(id, 1)}
                                    disabled={visibleQuantity >= inStock}
                                    aria-label={`Increase quantity of ${name}`}
                                    className="grid size-8 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 disabled:cursor-not-allowed disabled:opacity-35"
                                >
                                    <Plus
                                        aria-hidden="true"
                                        className="size-4"
                                    />
                                </button>
                            </div>
                        ) : (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() =>
                                    onAddToCart(id, 1, userId)
                                }
                                disabled={isPending || !canBuy}
                                aria-busy={isPending}
                                className="h-11 w-full rounded-full border-ink/15 bg-white/50 px-5 text-sm font-semibold text-ink shadow-none hover:border-ink/25 hover:bg-white hover:text-ink disabled:opacity-60"
                            >
                                {isPending
                                    ? "Adding…"
                                    : canBuy
                                      ? "Add to cart"
                                      : "Sold out"}
                            </Button>
                        )}
                        <Button
                            type="button"
                            onClick={onBuyNow}
                            disabled={!canBuy}
                            className="h-11 w-full rounded-full bg-ink px-5 text-sm font-semibold text-cream shadow-none transition-colors hover:bg-brand focus-visible:ring-brand/35 disabled:opacity-50"
                        >
                            Buy now
                            <ArrowUpRight
                                aria-hidden="true"
                                className="size-4"
                            />
                        </Button>
                    </div>
                </div>
            </article>

            {openBuyNow && data?.user && (
                <BuySheet
                    setOpenBuyNow={setOpenBuyNow}
                    productId={id}
                    basePrice={basePrice}
                    categoryName={category?.name ?? ""}
                    discountedPrice={effectivePrice}
                    image={images?.[0] || "/images/wrap-premium.jpg"}
                    inStock={inStock}
                    name={name}
                />
            )}
        </>
    );
}

export default ProductCard;
