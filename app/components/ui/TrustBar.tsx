import { Gift, PenLine, Sparkles, Truck } from "lucide-react";

const promises = [
    {
        icon: Sparkles,
        title: "Curated with care",
        copy: "Small-batch picks for every kind of person."
    },
    {
        icon: Gift,
        title: "Signature wrapping",
        copy: "From simple kraft to a statement ribbon."
    },
    {
        icon: PenLine,
        title: "Notes that feel personal",
        copy: "Add a handwritten message to any wrapped gift."
    },
    {
        icon: Truck,
        title: "Delivery, sorted",
        copy: "Free shipping over ₹500. Express when you need it."
    }
];

export default function TrustBar() {
    return (
        <div className="border-y border-ink/10 bg-cream-50">
            <ul className="shell grid grid-cols-2 gap-x-5 gap-y-6 py-7 sm:gap-x-8 lg:grid-cols-4 lg:py-8">
                {promises.map((promise) => {
                    const Icon = promise.icon;

                    return (
                        <li
                            key={promise.title}
                            className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:gap-3.5"
                        >
                            <span
                                aria-hidden="true"
                                className="grid size-9 shrink-0 place-items-center rounded-xl bg-cream-100 text-brand"
                            >
                                <Icon className="size-[1.1rem]" />
                            </span>
                            <div>
                                <p className="text-sm font-semibold text-ink">
                                    {promise.title}
                                </p>
                                <p className="mt-1 text-pretty text-xs leading-relaxed text-ink-soft sm:text-[0.82rem]">
                                    {promise.copy}
                                </p>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
