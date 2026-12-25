import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
    {
        quote: "I sent the Midnight Ribbon Hamper to my parents for their anniversary. Mum called before she’d even opened it — the wrapping alone made her day.",
        name: "Ananya Sharma",
        meta: "Bengaluru · Anniversary gift",
        initials: "AS",
        avatarTone: "bg-brand-bright text-ink",
        featured: true
    },
    {
        quote: "The handwritten note was the detail I didn’t know I needed. It arrived on time and looked exactly like the photos.",
        name: "Rohan Mehta",
        meta: "Mumbai · Birthday gift",
        initials: "RM",
        avatarTone: "bg-butter text-ink",
        featured: false
    },
    {
        quote: "I’m a last-minute gifter and Wrap It has saved me more than once. Lovely picks, zero panic.",
        name: "Ishita Rao",
        meta: "Hyderabad · Just because",
        initials: "IR",
        avatarTone: "bg-blush text-ink",
        featured: false
    }
];

export default function Testimonials() {
    return (
        <section
            id="reviews"
            className="scroll-mt-28 bg-cream-200 py-20 sm:py-24 lg:py-28"
        >
            <div className="shell">
                <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <p className="eyebrow">Kind words</p>
                        <h2 className="mt-4 text-balance font-display text-[clamp(2.4rem,1.5rem+3vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
                            Made someone’s{" "}
                            <em className="font-medium italic text-brand">
                                day.
                            </em>
                        </h2>
                        <p className="mt-4 max-w-xl text-pretty text-[0.98rem] leading-relaxed text-ink-soft">
                            The best part of gifting is hearing how it landed.
                            A few notes from people who sent a little joy our
                            way.
                        </p>
                    </div>

                    <div className="flex w-fit items-center gap-4 rounded-[1.5rem] border border-ink/10 bg-cream-50/75 px-5 py-4 backdrop-blur lg:mb-1">
                        <p className="font-display text-[2.75rem] font-semibold leading-none tracking-[-0.03em] text-ink">
                            4.9
                        </p>
                        <div>
                            <span
                                role="img"
                                aria-label="4.9 out of 5 stars"
                                className="flex gap-1 text-brand-bright"
                            >
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <Star
                                        key={index}
                                        aria-hidden="true"
                                        className="size-4 fill-current"
                                    />
                                ))}
                            </span>
                            <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                                Average gift rating
                                <br />
                                <span className="font-semibold text-ink">
                                    from 2,000+ happy gifters
                                </span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="reveal mt-10 grid gap-5 md:grid-cols-3 lg:gap-6">
                    {testimonials.map((testimonial) => (
                        <figure
                            key={testimonial.name}
                            className={cn(
                                "flex h-full flex-col justify-between rounded-[1.75rem] p-7 sm:p-8",
                                testimonial.featured
                                    ? "bg-ink text-cream shadow-[0_28px_55px_-35px_rgba(30,25,21,0.65)]"
                                    : "border border-ink/10 bg-cream-50 text-ink shadow-[0_18px_40px_-34px_rgba(30,25,21,0.4)]"
                            )}
                        >
                            <div>
                                <span
                                    role="img"
                                    aria-label="5 out of 5 stars"
                                    className="flex gap-1 text-brand-bright"
                                >
                                    {Array.from({ length: 5 }).map(
                                        (_, index) => (
                                            <Star
                                                key={index}
                                                aria-hidden="true"
                                                className="size-4 fill-current"
                                            />
                                        )
                                    )}
                                </span>
                                <blockquote className="mt-5">
                                    <p
                                        className={cn(
                                            "text-pretty font-display text-[1.3rem] leading-[1.38] tracking-[-0.012em] sm:text-[1.38rem]",
                                            testimonial.featured
                                                ? "text-cream"
                                                : "text-ink"
                                        )}
                                    >
                                        “{testimonial.quote}”
                                    </p>
                                </blockquote>
                            </div>

                            <figcaption
                                className={cn(
                                    "mt-8 flex items-center gap-3.5 border-t pt-5",
                                    testimonial.featured
                                        ? "border-cream/15"
                                        : "border-ink/10"
                                )}
                            >
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        "grid size-11 shrink-0 place-items-center rounded-full font-display text-sm font-semibold",
                                        testimonial.avatarTone
                                    )}
                                >
                                    {testimonial.initials}
                                </span>
                                <div>
                                    <p
                                        className={cn(
                                            "text-sm font-semibold",
                                            testimonial.featured
                                                ? "text-cream"
                                                : "text-ink"
                                        )}
                                    >
                                        {testimonial.name}
                                    </p>
                                    <p
                                        className={cn(
                                            "mt-0.5 text-xs",
                                            testimonial.featured
                                                ? "text-cream/60"
                                                : "text-ink-soft"
                                        )}
                                    >
                                        {testimonial.meta}
                                    </p>
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
