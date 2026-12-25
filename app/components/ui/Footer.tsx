import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Sparkles } from "lucide-react";
import Logo from "@/constants";

const footerColumns = [
    {
        title: "Shop",
        links: [
            { label: "All gifts", href: "/shop" },
            { label: "Categories", href: "/categories" },
            { label: "The wrap studio", href: "/#wrap-studio" },
            { label: "Your cart", href: "/cart" }
        ]
    },
    {
        title: "Discover",
        links: [
            { label: "Shop by occasion", href: "/#occasions" },
            { label: "Best sellers", href: "/#best-sellers" },
            { label: "Customer love", href: "/#reviews" },
            { label: "FAQs", href: "/#faq" }
        ]
    },
    {
        title: "Account",
        links: [
            { label: "Log in", href: "/login" },
            { label: "Create account", href: "/signup" },
            { label: "Your profile", href: "/profile" },
            { label: "Sell on Wrap It", href: "/seller-auth/signup" }
        ]
    }
];

const Footer = () => {
    return (
        <footer className="bg-ink text-cream">
            <div className="shell pb-8 pt-16 sm:pt-20">
                <div className="grid gap-12 border-b border-cream/10 pb-12 lg:grid-cols-[1.1fr_2fr] lg:gap-20">
                    <div className="max-w-sm">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-3"
                        >
                            <Image
                                src={Logo}
                                alt=""
                                width={44}
                                height={44}
                                className="size-11"
                            />
                            <span className="font-display text-[1.65rem] font-semibold leading-none tracking-[-0.03em] text-cream">
                                Wrap It
                            </span>
                        </Link>
                        <p className="mt-5 text-pretty text-[0.95rem] leading-relaxed text-cream/65">
                            Thoughtful gifts, signature wraps and handwritten
                            notes — for the people who make your days better.
                        </p>
                        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-cream/15 px-3.5 py-2 text-xs font-medium text-cream/75">
                            <Sparkles
                                aria-hidden="true"
                                className="size-3.5 text-brand-bright"
                            />
                            Free shipping on orders over ₹500
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
                        {footerColumns.map((column) => (
                            <div key={column.title}>
                                <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cream/45">
                                    {column.title}
                                </h3>
                                <ul className="mt-4 space-y-3">
                                    {column.links.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="text-sm text-cream/70 underline-offset-4 transition-colors hover:text-cream hover:underline hover:decoration-brand-bright hover:decoration-2"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-4 pt-7 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} Wrap It. Spread joy, one
                        gift at a time.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        <span className="inline-flex items-center gap-1.5 text-cream/70">
                            <Sparkles
                                aria-hidden="true"
                                className="size-3.5 text-brand-bright"
                            />
                            Wrapped with care
                        </span>
                        <Link
                            href="/#top"
                            className="group inline-flex items-center gap-1.5 font-medium text-cream/75 transition-colors hover:text-cream"
                        >
                            Back to top
                            <ArrowUp
                                aria-hidden="true"
                                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                            />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
