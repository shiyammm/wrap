import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

const faqs = [
    {
        question: "How does gift wrapping work?",
        answer: "Every order can arrive ready to give. Choose no wrapping (free), Basic wrap (₹20) or Premium wrap with a ribbon (₹50) when you check out."
    },
    {
        question: "When will my gift arrive?",
        answer: "Standard shipping takes 3–5 days and is free on orders over ₹500. In a hurry? Express shipping arrives in 1–2 days with tracking."
    },
    {
        question: "Can I add a personal message?",
        answer: "Yes. Choose Basic or Premium wrap at checkout and add your note — we’ll tuck it in with the gift, ready for the big reveal."
    },
    {
        question: "Which payment methods can I use?",
        answer: "Pay securely by card at checkout, or choose cash on delivery — whichever feels easier."
    },
    {
        question: "Can I sell my gifts on Wrap It?",
        answer: "We’d love that. Set up a seller account, list your products and start meeting gifters who care about the little details.",
        link: { label: "Become a seller", href: "/seller-auth/signup" }
    }
];

export default function Faq() {
    return (
        <section
            id="faq"
            className="scroll-mt-28 bg-cream-50 py-20 sm:py-24 lg:py-28"
        >
            <div className="shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
                <div className="reveal lg:sticky lg:top-28 lg:self-start">
                    <p className="eyebrow">Good to know</p>
                    <h2 className="mt-4 text-balance font-display text-[clamp(2.4rem,1.5rem+3vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
                        Little questions,{" "}
                        <em className="font-medium italic text-brand">
                            answered.
                        </em>
                    </h2>
                    <p className="mt-4 max-w-md text-pretty text-[0.98rem] leading-relaxed text-ink-soft">
                        Everything you need to know before you send a little
                        joy. Still curious? The whole collection is only a
                        click away.
                    </p>
                    <Link
                        href="/shop"
                        className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 bg-white/45 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-white"
                    >
                        Explore the collection
                        <ArrowRight
                            aria-hidden="true"
                            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                    </Link>
                </div>

                <div className="reveal border-y border-ink/10">
                    {faqs.map((faq, index) => (
                        <details
                            key={faq.question}
                            name="faq"
                            open={index === 0}
                            className="group border-b border-ink/10 last:border-b-0"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.015em] text-ink transition-colors hover:text-brand group-open:text-brand sm:py-6 sm:text-[1.5rem] [&::-webkit-details-marker]:hidden">
                                {faq.question}
                                <span
                                    aria-hidden="true"
                                    className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/15 bg-white/50 text-ink transition-[transform,background-color,border-color,color] duration-300 group-open:rotate-45 group-open:border-brand group-open:bg-brand group-open:text-cream"
                                >
                                    <Plus className="size-4" />
                                </span>
                            </summary>
                            <div className="max-w-[62ch] pb-6 pr-6 text-pretty text-sm leading-[1.75] text-ink-soft sm:text-[0.95rem]">
                                <p>{faq.answer}</p>
                                {faq.link && (
                                    <Link
                                        href={faq.link.href}
                                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline decoration-brand-bright/60 decoration-2 underline-offset-4 transition-colors hover:text-brand-hover"
                                    >
                                        {faq.link.label}
                                        <ArrowRight
                                            aria-hidden="true"
                                            className="size-4"
                                        />
                                    </Link>
                                )}
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
