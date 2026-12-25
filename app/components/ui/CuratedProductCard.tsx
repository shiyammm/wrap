import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { currency } from "@/constants";
import { formatMoney } from "@/lib/format";

export type CuratedProduct = {
    id: string;
    name: string;
    category: string;
    price: number;
    compareAt?: number;
    rating: number;
    reviewCount: number;
    badge?: string;
    image: string;
    imageAlt: string;
    imageFit?: "cover" | "contain";
};

export const curatedProducts: CuratedProduct[] = [
    {
        id: "slow-evening-candle",
        name: "Slow Evening Candle Ritual",
        category: "Home & calm",
        price: 129900,
        compareAt: 159900,
        rating: 4.9,
        reviewCount: 128,
        badge: "Bestseller",
        image: "/images/product-candle.jpg",
        imageAlt:
            "A lit candle in an amber glass jar beside warm fairy lights"
    },
    {
        id: "pearl-keepsake-necklace",
        name: "Pearl Keepsake Necklace",
        category: "For them",
        price: 249900,
        rating: 4.9,
        reviewCount: 86,
        badge: "Limited edit",
        image: "/images/product-pearls.jpg",
        imageAlt: "A pearl necklace presented in a keepsake gift box",
        imageFit: "contain"
    },
    {
        id: "chai-and-cookies",
        name: "Chai & Cookies Care Package",
        category: "Just because",
        price: 89900,
        compareAt: 109900,
        rating: 4.8,
        reviewCount: 94,
        badge: "Under ₹1,000",
        image: "/images/product-chai.jpg",
        imageAlt: "A cup of masala chai with two chocolate chip cookies"
    },
    {
        id: "luna-pendant",
        name: "Luna Pendant Necklace",
        category: "Style edit",
        price: 179900,
        compareAt: 219900,
        rating: 4.8,
        reviewCount: 72,
        badge: "New arrival",
        image: "/images/product-pendant.jpg",
        imageAlt:
            "A gold crescent pendant necklace layered with a blue gemstone pendant"
    }
];

export function CuratedProductCard({
    product
}: {
    product: CuratedProduct;
}) {
    const savings =
        product.compareAt && product.compareAt > product.price
            ? Math.round((1 - product.price / product.compareAt) * 100)
            : 0;

    return (
        <Link
            href="/shop"
            className="group flex h-full flex-col rounded-[1.35rem] border border-ink/10 bg-cream-50 p-2 shadow-[0_18px_40px_-34px_rgba(30,25,21,0.45)] transition-[border-color,box-shadow] duration-300 hover:border-ink/20 hover:shadow-[0_28px_55px_-36px_rgba(30,25,21,0.5)] sm:rounded-[1.75rem] sm:p-3"
        >
            <div className="relative overflow-hidden rounded-[1rem] bg-cream-200 sm:rounded-[1.3rem]">
                <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        loading="eager"
                        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 46vw"
                        className={`object-center transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transform-none motion-reduce:transition-none ${
                            product.imageFit === "contain"
                                ? "object-contain p-2 sm:p-3"
                                : "object-cover"
                        }`}
                    />
                </div>
                {product.badge && (
                    <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-cream-50/95 px-2 py-1 text-[0.54rem] font-semibold uppercase tracking-[0.1em] text-ink shadow-sm backdrop-blur sm:left-3.5 sm:top-3.5 sm:px-3 sm:py-1.5 sm:text-[0.64rem] sm:tracking-[0.14em]">
                        {product.badge}
                    </span>
                )}
                <span
                    aria-hidden="true"
                    className="absolute bottom-3.5 right-3.5 hidden size-10 translate-y-2 place-items-center rounded-full bg-cream-50 text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none sm:grid"
                >
                    <ArrowUpRight className="size-[1.1rem]" />
                </span>
            </div>

            <div className="flex flex-1 flex-col px-1 pb-1.5 pt-3 sm:px-2 sm:pb-2 sm:pt-4">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                    <p className="text-[0.55rem] font-semibold uppercase leading-relaxed tracking-[0.12em] text-ink-soft sm:text-[0.64rem] sm:tracking-[0.16em]">
                        {product.category}
                    </p>
                    <p className="flex shrink-0 items-center gap-0.5 text-[0.66rem] font-semibold text-ink sm:gap-1 sm:text-xs">
                        <Star
                            aria-hidden="true"
                            className="size-3 fill-brand-bright text-brand-bright sm:size-3.5"
                        />
                        {product.rating.toFixed(1)}
                        <span className="font-normal text-ink-soft">
                            ({product.reviewCount})
                        </span>
                    </p>
                </div>

                <h3 className="mt-2 min-h-[2.3em] font-display text-[1.06rem] font-semibold leading-[1.15] tracking-[-0.015em] text-ink transition-colors duration-200 group-hover:text-brand sm:mt-2.5 sm:text-[1.35rem] sm:leading-[1.14] sm:tracking-[-0.018em]">
                    {product.name}
                </h3>

                <div className="mt-auto flex flex-wrap items-baseline gap-x-1.5 gap-y-1 pt-3 sm:gap-x-2 sm:pt-4">
                    <span className="text-[0.92rem] font-semibold text-ink sm:text-[1.05rem]">
                        {formatMoney(product.price, currency)}
                    </span>
                    {savings > 0 && product.compareAt && (
                        <>
                            <span className="text-[0.72rem] text-ink-soft line-through decoration-ink-soft/50 sm:text-sm">
                                {formatMoney(product.compareAt, currency)}
                            </span>
                            <span className="ml-auto hidden rounded-full bg-brand-soft px-2.5 py-1 text-[0.65rem] font-semibold text-brand sm:inline-flex">
                                Save {savings}%
                            </span>
                        </>
                    )}
                </div>
            </div>
        </Link>
    );
}
