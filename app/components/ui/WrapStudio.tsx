"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Heart, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const wrapOptions = [
    {
        id: "none",
        label: "No wrap",
        price: "Free",
        priceNote: "Just the gift, exactly as it comes.",
        image: "/images/wrap-none.jpg",
        imageAlt: "A plain kraft gift box without wrapping",
        tag: "Just the gift"
    },
    {
        id: "basic",
        label: "Basic wrap",
        price: "₹20",
        priceNote: "Playful paper, finished with a tag.",
        image: "/images/wrap-basic.jpg",
        imageAlt:
            "A gift wrapped in star-print kraft paper with a twine-tied tag",
        tag: "A little personality"
    },
    {
        id: "premium",
        label: "Premium wrap",
        price: "₹50",
        priceNote: "Statement wrap and a hand-tied satin bow.",
        image: "/images/wrap-premium.jpg",
        imageAlt:
            "A gift wrapped in magenta paper with a gold satin bow and confetti",
        tag: "The full moment"
    }
] as const;

type WrapId = (typeof wrapOptions)[number]["id"];

export default function WrapStudio() {
    const [selected, setSelected] = useState<WrapId>("premium");
    const active =
        wrapOptions.find((option) => option.id === selected) ??
        wrapOptions[wrapOptions.length - 1];

    return (
        <section
            id="wrap-studio"
            className="scroll-mt-28 bg-cream-50 py-16 sm:py-20 lg:py-24"
        >
            <div className="shell">
                <div className="reveal relative isolate overflow-hidden rounded-[1.9rem] bg-ink px-5 py-8 text-cream sm:rounded-[2.5rem] sm:px-8 sm:py-10 lg:px-14 lg:py-14 xl:px-16">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-24 -top-28 size-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,107,29,0.3),transparent_66%)]"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(244,216,152,0.12),transparent_66%)]"
                    />

                    <div className="relative z-10 grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-12 xl:gap-16">
                        {/* Copy + wrapping picker */}
                        <div>
                            <p className="eyebrow eyebrow--light">
                                The wrap studio
                            </p>
                            <h2 className="mt-4 text-balance font-display text-[clamp(2.35rem,1.55rem+2.8vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-cream">
                                It’s not just the gift. It’s the{" "}
                                <em className="font-medium italic text-brand-bright">
                                    unwrapping.
                                </em>
                            </h2>
                            <p className="mt-5 max-w-lg text-pretty text-[0.98rem] leading-relaxed text-cream/75">
                                Pick the finish that fits the moment. Every
                                wrap is done by hand, and you can add a
                                personal note when you choose Basic or Premium
                                at checkout.
                            </p>

                            <div
                                role="group"
                                aria-label="Choose a wrapping style"
                                className="mt-7 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-3"
                            >
                                {wrapOptions.map((option) => {
                                    const isActive = option.id === selected;

                                    return (
                                        <button
                                            key={option.id}
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() =>
                                                setSelected(option.id)
                                            }
                                            className={cn(
                                                "rounded-2xl border p-3 text-left transition-colors duration-200 sm:p-4",
                                                isActive
                                                    ? "border-brand-bright bg-cream-50 text-ink shadow-[0_18px_35px_-25px_rgba(0,0,0,0.7)]"
                                                    : "border-cream/15 bg-cream/[0.04] text-cream hover:border-cream/35 hover:bg-cream/[0.08]"
                                            )}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className={cn(
                                                    "grid size-5 place-items-center rounded-full border transition-colors",
                                                    isActive
                                                        ? "border-brand-bright bg-brand-bright text-ink"
                                                        : "border-cream/30 text-transparent"
                                                )}
                                            >
                                                <Check
                                                    className="size-3"
                                                    strokeWidth={3}
                                                />
                                            </span>
                                            <span className="mt-2.5 flex min-h-8 items-end text-xs font-semibold leading-tight sm:mt-3 sm:text-sm">
                                                {option.label}
                                            </span>
                                            <span
                                                className={cn(
                                                    "mt-1.5 block font-display text-[1.4rem] font-semibold leading-none sm:text-[1.75rem]",
                                                    isActive
                                                        ? "text-brand"
                                                        : "text-brand-bright"
                                                )}
                                            >
                                                {option.price}
                                            </span>
                                            <span
                                                className={cn(
                                                    "mt-2 block text-[0.68rem] leading-snug sm:mt-2.5 sm:text-xs",
                                                    isActive
                                                        ? "text-ink-soft"
                                                        : "text-cream/65"
                                                )}
                                            >
                                                {option.priceNote}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-cream/60">
                                <Info
                                    aria-hidden="true"
                                    className="mt-0.5 size-3.5 shrink-0"
                                />
                                Prices shown are for wrapping only. Choose your
                                favourite at checkout.
                            </p>
                        </div>

                        {/* Live wrap preview */}
                        <div className="relative mx-auto w-full max-w-[35rem]">
                            <div className="relative overflow-hidden rounded-[1.9rem] bg-cream-50 shadow-[0_34px_70px_-34px_rgba(0,0,0,0.65)]">
                                <div className="relative aspect-[4/3] overflow-hidden bg-[#f4e3d6]">
                                    {wrapOptions.map((option) => (
                                        <Image
                                            key={option.id}
                                            src={option.image}
                                            alt={
                                                option.id === selected
                                                    ? option.imageAlt
                                                    : ""
                                            }
                                            aria-hidden={
                                                option.id !== selected
                                            }
                                            fill
                                            loading="eager"
                                            sizes="(min-width: 1024px) 46vw, 90vw"
                                            className={cn(
                                                "object-cover object-center transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
                                                option.id === selected
                                                    ? "scale-100 opacity-100"
                                                    : "scale-[1.03] opacity-0"
                                            )}
                                        />
                                    ))}
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent" />
                                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-cream-50/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur">
                                        <Heart
                                            aria-hidden="true"
                                            className="size-3.5 fill-brand-bright text-brand-bright"
                                        />
                                        {active.tag}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
                                    <div>
                                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                                            Your wrap
                                        </p>
                                        <p className="mt-1 font-display text-xl font-semibold text-ink">
                                            {active.label}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                                            Add-on
                                        </p>
                                        <p className="mt-1 font-display text-xl font-semibold text-brand">
                                            {active.price}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* A peek at the personal note */}
                            <div className="relative z-10 mx-4 -mt-6 rotate-[-1.5deg] rounded-2xl border border-ink/10 bg-[#fffaf0] p-4 text-ink shadow-[0_18px_40px_-22px_rgba(0,0,0,0.4)] sm:absolute sm:bottom-[5.75rem] sm:left-auto sm:right-4 sm:mx-0 sm:mt-0 sm:w-[14rem] sm:rotate-[2deg] sm:p-4">
                                <div className="flex items-center justify-between text-ink-soft">
                                    <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em]">
                                        A note from you
                                    </span>
                                    <Heart
                                        aria-hidden="true"
                                        className="size-3.5 fill-brand-bright text-brand-bright"
                                    />
                                </div>
                                <p className="mt-2 font-playwrite text-[0.78rem] leading-[1.7] text-ink">
                                    “Happy birthday, Ria! Make a wish — this
                                    one’s from all of us.”
                                </p>
                                <p className="mt-3 text-right font-display text-sm italic text-brand">
                                    — always, the gang
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
