import Image from "next/image";
import Link from "next/link";
import {
    ArrowDown,
    ArrowUpRight,
    Gift,
    Heart,
    Sparkles,
    Star
} from "lucide-react";

const gifterAvatars = [
    { initials: "AS", tone: "bg-brand-bright text-ink" },
    { initials: "RM", tone: "bg-butter text-ink" },
    { initials: "IR", tone: "bg-ink text-cream" },
    { initials: "NK", tone: "bg-blush text-ink" }
];

export default function Hero() {
    return (
        <section className="grain relative overflow-hidden bg-cream-100">
            {/* Soft, warm atmosphere */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
            >
                <div className="absolute -left-48 top-0 size-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,107,29,0.16),transparent_66%)] blur-2xl" />
                <div className="absolute -right-28 top-10 size-[40rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,197,179,0.72),transparent_68%)]" />
                <div className="absolute -bottom-24 left-1/3 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-butter/25 blur-3xl" />
            </div>

            <div className="shell relative z-10 grid items-center gap-12 pb-20 pt-10 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:pb-28 lg:pt-20 xl:gap-14">
                {/* Copy */}
                <div className="relative max-w-[41rem]">
                    <p className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-ink/10 bg-cream-50/80 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur">
                        <Sparkles
                            aria-hidden="true"
                            className="size-3.5 text-brand-bright"
                        />
                        The gifting edit
                        <span
                            aria-hidden="true"
                            className="hidden size-1 rounded-full bg-ink/25 min-[360px]:block"
                        />
                        <span className="hidden text-ink-soft min-[360px]:inline">
                            New season
                        </span>
                    </p>

                    <h1 className="mt-7 font-display text-[clamp(3.05rem,1.6rem+5.6vw,5.5rem)] font-semibold leading-[0.88] tracking-[-0.04em] text-ink">
                        Gift well.
                        <span className="mt-2 block">Wrap</span>
                        <span className="relative mt-1 inline-block whitespace-nowrap pb-3 pr-2 font-medium italic text-brand">
                            beautifully.
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 320 20"
                                preserveAspectRatio="none"
                                className="absolute -bottom-1 left-0 h-4 w-full text-brand-bright"
                            >
                                <path
                                    d="M5 12C72 3 152 3 220 9c34 3 64 5 95 2"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M28 17c55-4 120-4 186 0"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    opacity="0.5"
                                />
                            </svg>
                        </span>
                    </h1>

                    <p className="mt-7 max-w-[48ch] text-pretty text-[1.02rem] leading-[1.75] text-ink-soft sm:text-[1.08rem]">
                        Curated gifts, signature wrapping and a handwritten
                        note — put together with care so every unboxing feels
                        like a hug.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Link
                            href="/shop"
                            className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-cream shadow-[0_18px_35px_-20px_rgba(184,67,14,0.9)] transition-colors duration-200 hover:bg-brand-hover"
                        >
                            Shop the collection
                            <ArrowUpRight
                                aria-hidden="true"
                                className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </Link>
                        <Link
                            href="/#occasions"
                            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/15 bg-cream-50/60 px-6 py-3.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink/30 hover:bg-cream-50"
                        >
                            Find a gift by occasion
                            <ArrowDown
                                aria-hidden="true"
                                className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                            />
                        </Link>
                    </div>

                    <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
                        <div className="flex items-center gap-3">
                            <ul
                                aria-hidden="true"
                                className="flex -space-x-2.5"
                            >
                                {gifterAvatars.map((avatar) => (
                                    <li
                                        key={avatar.initials}
                                        className={`grid size-8 place-items-center rounded-full text-[0.62rem] font-semibold ring-2 ring-cream-100 ${avatar.tone}`}
                                    >
                                        {avatar.initials}
                                    </li>
                                ))}
                            </ul>
                            <div>
                                <div className="flex items-center gap-1.5">
                                    <span
                                        aria-hidden="true"
                                        className="flex gap-0.5 text-brand-bright"
                                    >
                                        {Array.from({ length: 5 }).map(
                                            (_, index) => (
                                                <Star
                                                    key={index}
                                                    className="size-3.5 fill-current"
                                                />
                                            )
                                        )}
                                    </span>
                                    <span className="text-xs font-semibold text-ink">
                                        4.9 / 5
                                    </span>
                                </div>
                                <p className="mt-0.5 text-xs text-ink-soft">
                                    Loved by 2,000+ thoughtful gifters
                                </p>
                            </div>
                        </div>
                        <span
                            aria-hidden="true"
                            className="hidden h-9 w-px bg-ink/10 sm:block"
                        />
                        <p className="flex items-center gap-2 text-xs font-medium text-ink-soft">
                            <Gift
                                aria-hidden="true"
                                className="size-4 text-brand"
                            />
                            Add a note to any wrapped gift
                        </p>
                    </div>
                </div>

                {/* Editorial gift collage */}
                <div className="relative mx-auto w-full max-w-[34rem] pb-14 pt-5 sm:pb-16 lg:max-w-none lg:pb-12">
                    <div
                        aria-hidden="true"
                        className="absolute right-0 top-0 hidden h-[84%] w-[78%] rounded-b-[2.75rem] rounded-t-full bg-brand-bright/12 sm:block"
                    />

                    <div className="relative ml-auto w-[86%] sm:w-[82%]">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-tr-[4.5rem] bg-blush shadow-[0_36px_80px_-40px_rgba(30,25,21,0.55)]">
                            <Image
                                src="/images/wrap-premium.jpg"
                                alt="A gift wrapped in magenta paper, finished with a hand-tied gold satin bow"
                                fill
                                priority
                                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 86vw"
                                className="object-cover object-center"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent"
                            />
                        </div>
                    </div>

                    {/* Keepsake stamp */}
                    <div className="absolute right-0 top-6 z-20 hidden size-24 rotate-6 flex-col items-center justify-center rounded-full bg-ink text-center text-cream shadow-[0_18px_36px_-18px_rgba(30,25,21,0.7)] sm:flex xl:right-2 xl:size-28">
                        <Sparkles
                            aria-hidden="true"
                            className="size-4 text-brand-bright"
                        />
                        <span className="mt-1 font-display text-[1.35rem] font-medium italic leading-none xl:text-[1.55rem]">
                            wrapped
                        </span>
                        <span className="mt-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-cream/65">
                            with love
                        </span>
                    </div>

                    {/* Floating wrap detail */}
                    <div className="absolute left-0 top-10 z-20 flex items-center gap-2.5 rounded-2xl border border-white/70 bg-cream-50/95 p-2 pr-4 shadow-[0_20px_40px_-24px_rgba(30,25,21,0.45)] backdrop-blur sm:left-2 lg:-left-2">
                        <span
                            aria-hidden="true"
                            className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand"
                        >
                            <Gift className="size-[1.1rem]" />
                        </span>
                        <span>
                            <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                                Premium wrap
                            </span>
                            <span className="block font-display text-lg font-semibold leading-tight text-ink">
                                + ₹50
                            </span>
                        </span>
                    </div>

                    {/* Secondary, human moment */}
                    <div className="absolute -bottom-2 left-0 z-20 w-[40%] max-w-[12rem] -rotate-[4deg] overflow-hidden rounded-[1.6rem] border-[5px] border-cream-50 bg-cream-50 shadow-[0_24px_45px_-24px_rgba(30,25,21,0.5)] sm:left-2 lg:-left-4">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem]">
                            <Image
                                src="/images/hero-held.jpg"
                                alt="Someone holding a brown paper-wrapped gift tied with twine"
                                fill
                                sizes="(min-width: 1024px) 15vw, 35vw"
                                className="object-cover object-center"
                            />
                        </div>
                    </div>

                    {/* Handwritten note */}
                    <div className="absolute -bottom-3 right-0 z-20 w-[55%] max-w-[15.5rem] rotate-[2.5deg] rounded-2xl border border-ink/5 bg-[#fffaf0] p-4 shadow-[0_22px_45px_-22px_rgba(30,25,21,0.5)] sm:right-2 lg:right-0">
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                                A little note
                            </span>
                            <Heart
                                aria-hidden="true"
                                className="size-3.5 fill-brand-bright text-brand-bright"
                            />
                        </div>
                        <p className="mt-2 font-playwrite text-[0.74rem] leading-[1.7] text-ink sm:text-[0.8rem]">
                            Happy birthday, Ria! Make a wish — this one’s from
                            all of us.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
