import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Logo from "@/constants";

export default function CtaBanner() {
    return (
        <section className="bg-cream-50 pb-20 pt-2 sm:pb-28">
            <div className="shell">
                <div className="reveal relative isolate overflow-hidden rounded-[2.25rem] bg-brand-bright px-6 pb-12 pt-12 text-ink sm:px-10 sm:pb-14 sm:pt-14 lg:px-16 lg:pb-20 lg:pt-20">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:radial-gradient(circle_at_1px_1px,#1e1915_1px,transparent_0)] [background-size:22px_22px]"
                    />
                    <Image
                        src={Logo}
                        alt=""
                        aria-hidden="true"
                        width={440}
                        height={440}
                        className="pointer-events-none absolute -right-10 top-1/2 hidden w-[24rem] -translate-y-1/2 rotate-[-8deg] opacity-[0.16] brightness-0 sm:block lg:right-10 lg:w-[25rem] xl:right-20"
                    />

                    <div className="relative z-10 max-w-[48rem]">
                        <p className="eyebrow text-ink">Ready when you are</p>
                        <h2 className="mt-4 text-balance font-display text-[clamp(2.65rem,1.7rem+4.1vw,5rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink">
                            Someone’s day is waiting to be{" "}
                            <em className="relative inline-block whitespace-nowrap px-2 font-medium italic text-ink">
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-x-0 bottom-[0.06em] z-0 h-[0.36em] -rotate-1 rounded-full bg-cream-50/85"
                                />
                                <span className="relative z-10">wrapped.</span>
                            </em>
                        </h2>
                        <p className="mt-5 max-w-[46ch] text-pretty text-base font-medium leading-relaxed text-ink sm:text-[1.08rem]">
                            Find the gift, pick the wrap, add a note. We’ll take
                            care of the rest.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                            <Link
                                href="/shop"
                                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-cream shadow-[0_20px_36px_-22px_rgba(30,25,21,0.9)] transition-colors hover:bg-brand-hover"
                            >
                                Start gifting
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                            </Link>
                            <Link
                                href="/categories"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/30 bg-cream-50/20 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/60 hover:bg-cream-50/45"
                            >
                                Explore categories
                            </Link>
                        </div>

                        <p className="mt-5 text-sm font-medium text-ink">
                            Free shipping over ₹500 · Add a note to any wrapped
                            gift
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
