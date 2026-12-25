import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const occasions = [
    {
        title: "Birthdays",
        copy: "Big-day energy, boxed up.",
        image: "/images/occasion-birthday.jpg",
        layout: "lg:col-span-5 lg:row-span-2",
        sizes: "(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw"
    },
    {
        title: "Anniversaries",
        copy: "For your favourite person.",
        image: "/images/occasion-anniversary.jpg",
        layout: "lg:col-span-4 lg:row-span-1",
        sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
    },
    {
        title: "Just because",
        copy: "No reason needed.",
        image: "/images/occasion-just-because.jpg",
        layout: "lg:col-span-3 lg:row-span-2",
        sizes: "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
    },
    {
        title: "Festive & new beginnings",
        copy: "A little sparkle for the season.",
        image: "/images/occasion-festive.jpg",
        layout: "lg:col-span-4 lg:row-span-1",
        sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
    }
];

export default function Occasions() {
    return (
        <section
            id="occasions"
            className="scroll-mt-28 bg-cream-50 py-20 sm:py-24 lg:py-28"
        >
            <div className="shell">
                <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                        <p className="eyebrow">Shop by occasion</p>
                        <h2 className="mt-4 text-balance font-display text-[clamp(2.4rem,1.5rem+3vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
                            For every kind of{" "}
                            <em className="font-medium italic text-brand">
                                moment.
                            </em>
                        </h2>
                    </div>
                    <div className="max-w-sm md:pb-1 md:text-right">
                        <p className="text-pretty text-[0.95rem] leading-relaxed text-ink-soft">
                            From the big milestones to the quiet “thinking of
                            you” days, find a gift that fits the moment.
                        </p>
                        <Link
                            href="/categories"
                            className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-brand-bright decoration-2 underline-offset-[6px] transition-colors hover:text-brand"
                        >
                            Browse all categories
                            <ArrowRight
                                aria-hidden="true"
                                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            />
                        </Link>
                    </div>
                </div>

                <div className="reveal mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[15.5rem] lg:grid-cols-12 xl:auto-rows-[17rem]">
                    {occasions.map((occasion) => (
                        <Link
                            key={occasion.title}
                            href="/shop"
                            className={cn(
                                "group relative flex min-h-[16rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink p-6 text-cream shadow-[0_24px_50px_-36px_rgba(30,25,21,0.6)] sm:min-h-[18rem] lg:h-full lg:min-h-0 lg:p-7",
                                occasion.layout
                            )}
                        >
                            <Image
                                src={occasion.image}
                                alt=""
                                fill
                                sizes={occasion.sizes}
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transform-none motion-reduce:transition-none"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/5"
                            />

                            <div className="relative z-10 flex items-end justify-between gap-4">
                                <div>
                                    <h3 className="text-balance font-display text-[1.85rem] font-semibold leading-[1.02] tracking-[-0.02em] text-cream sm:text-[2.15rem]">
                                        {occasion.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-cream/80">
                                        {occasion.copy}
                                    </p>
                                </div>
                                <span
                                    aria-hidden="true"
                                    className="grid size-11 shrink-0 place-items-center rounded-full bg-cream-50 text-ink transition-colors duration-300 group-hover:bg-brand-bright"
                                >
                                    <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
