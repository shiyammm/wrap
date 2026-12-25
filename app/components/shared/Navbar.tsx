"use client";

import Link from "next/link";
import Image from "next/image";
import { Suspense, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
    ArrowRight,
    ArrowUpRight,
    ChevronDown,
    LogOut,
    Menu,
    ShoppingBag,
    Sparkles,
    UserRound
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetTitle,
    SheetTrigger
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Logo from "@/constants";
import { getNavCategories } from "@/lib/actions/navigation.action";
import { getCartItems } from "@/lib/actions/cart.action";
import { signOut, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import NavAuthActions from "./NavAuth";
import SearchProduct from "./SearchProduct";

const mobileNavLinks = [
    { label: "Shop all gifts", href: "/shop" },
    { label: "Occasions", href: "/#occasions" },
    { label: "Wrap studio", href: "/#wrap-studio" },
    { label: "Categories", href: "/categories" },
    { label: "Customer love", href: "/#reviews" }
];

const navLinkClass = (active: boolean) =>
    cn(
        "inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[0.85rem] font-medium transition-colors duration-200",
        active
            ? "bg-ink text-cream hover:bg-ink"
            : "text-ink-soft hover:bg-ink/5 hover:text-ink"
    );

export function Navbar() {
    const [categories, setCategories] = useState<
        { id: string; name: string }[]
    >([]);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const headerRef = useRef<HTMLElement>(null);
    const { data } = useSession();
    const router = useRouter();
    const pathname = usePathname();

    const user = data?.user;
    const userId = user?.id;
    const visibleCartCount = userId ? cartCount : 0;

    // Toggle the stuck state without attaching a scroll listener.
    useEffect(() => {
        const header = headerRef.current;
        if (!header) return;

        const topOffset = parseFloat(getComputedStyle(header).top) || 0;
        const observer = new IntersectionObserver(
            ([entry]) => {
                header.classList.toggle(
                    "is-stuck",
                    entry.intersectionRatio < 1
                );
            },
            {
                threshold: [1],
                rootMargin: `-${topOffset + 1}px 0px 0px 0px`
            }
        );

        observer.observe(header);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        let active = true;

        getNavCategories()
            .then((response) => {
                if (active) setCategories(response ?? []);
            })
            .catch((error) => {
                console.error("Error fetching navigation categories:", error);
            });

        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        let active = true;

        if (!userId) return;

        getCartItems(userId)
            .then((items) => {
                if (active) setCartCount(items?.length ?? 0);
            })
            .catch((error) => {
                console.error("Error fetching cart count:", error);
            });

        return () => {
            active = false;
        };
    }, [userId]);

    const closeMobileMenu = () => setMobileOpen(false);

    const handleSignOut = async () => {
        try {
            await signOut();
            closeMobileMenu();
            router.push("/");
        } catch (error) {
            console.error("Sign out failed:", error);
        }
    };

    const shopActive =
        pathname === "/shop" || pathname.startsWith("/shop/");
    const categoriesActive = pathname.startsWith("/categories");

    const cartLabel =
        visibleCartCount > 0
            ? `Cart, ${visibleCartCount} ${
                  visibleCartCount === 1 ? "item" : "items"
              }`
            : "Cart";

    const cartLink = (
        <Link
            href="/cart"
            aria-label={cartLabel}
            className="relative inline-flex size-11 items-center justify-center rounded-full border border-ink/10 bg-white/60 text-ink transition-colors hover:border-ink/20 hover:bg-white lg:size-10"
        >
            <ShoppingBag
                aria-hidden="true"
                className="size-[1.15rem]"
                strokeWidth={1.8}
            />
            {visibleCartCount > 0 && (
                <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-brand px-1 text-[0.65rem] font-semibold leading-5 text-cream ring-2 ring-cream-50"
                >
                    {visibleCartCount > 9 ? "9+" : visibleCartCount}
                </span>
            )}
        </Link>
    );

    const initial = user?.name?.charAt(0).toUpperCase() || "U";

    return (
        <header ref={headerRef} className="site-header">
            {/* Promo bar */}
            <div className="hidden bg-ink text-cream sm:block">
                <div className="shell flex h-9 items-center justify-between gap-4 text-[0.7rem] font-medium tracking-[0.04em]">
                    <p className="flex items-center gap-2">
                        <Sparkles
                            aria-hidden="true"
                            className="size-3.5 text-brand-bright"
                        />
                        Free shipping on orders over ₹500
                    </p>
                    <p className="hidden text-cream/65 md:block">
                        Thoughtfully curated. Beautifully wrapped.
                    </p>
                    <Link
                        href="/seller-auth/signup"
                        className="inline-flex items-center gap-1 text-cream/85 transition-colors hover:text-white"
                    >
                        Sell on Wrap It
                        <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5"
                        />
                    </Link>
                </div>
            </div>

            {/* Main navigation */}
            <div className="site-header__bar border-b border-ink/10">
                <nav
                    aria-label="Primary"
                    className="shell flex h-16 items-center gap-4 lg:h-[4.5rem]"
                >
                    <Link
                        href="/"
                        className="inline-flex shrink-0 items-center gap-2.5"
                    >
                        <Image
                            src={Logo}
                            alt=""
                            width={38}
                            height={38}
                            className="size-9"
                        />
                        <span className="font-display text-[1.5rem] font-semibold leading-none tracking-[-0.03em] text-ink">
                            Wrap It
                        </span>
                    </Link>

                    <div className="hidden min-w-0 flex-1 items-center justify-between gap-3 lg:flex">
                        <ul className="flex items-center gap-0.5">
                            <li>
                                <Link
                                    href="/shop"
                                    aria-current={shopActive ? "page" : undefined}
                                    className={navLinkClass(shopActive)}
                                >
                                    Shop all
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/#occasions"
                                    className={navLinkClass(false)}
                                >
                                    Occasions
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/#wrap-studio"
                                    className={navLinkClass(false)}
                                >
                                    Wrap studio
                                </Link>
                            </li>
                            <li>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <button
                                            type="button"
                                            className={cn(
                                                navLinkClass(categoriesActive),
                                                "data-[state=open]:bg-ink/5"
                                            )}
                                        >
                                            Categories
                                            <ChevronDown
                                                aria-hidden="true"
                                                className="size-3.5"
                                            />
                                        </button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="start"
                                        sideOffset={10}
                                        className="w-64 rounded-2xl border border-ink/10 bg-cream-50 p-2 text-ink shadow-[0_22px_48px_-24px_rgba(30,25,21,0.4)]"
                                    >
                                        <DropdownMenuLabel className="px-2.5 pb-1.5 pt-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                                            Browse categories
                                        </DropdownMenuLabel>
                                        {categories.length > 0 ? (
                                            <>
                                                {categories
                                                    .slice(0, 6)
                                                    .map((category) => (
                                                        <DropdownMenuItem
                                                            key={category.id}
                                                            asChild
                                                            className="cursor-pointer rounded-xl px-2.5 py-2 text-sm font-medium capitalize text-ink focus:bg-brand-soft focus:text-ink"
                                                        >
                                                            <Link
                                                                href={`/categories/${category.id}`}
                                                            >
                                                                {category.name}
                                                            </Link>
                                                        </DropdownMenuItem>
                                                    ))}
                                                <DropdownMenuSeparator className="my-1 bg-ink/10" />
                                                <DropdownMenuItem
                                                    asChild
                                                    className="cursor-pointer rounded-xl px-2.5 py-2 text-sm font-semibold text-brand focus:bg-brand-soft focus:text-brand"
                                                >
                                                    <Link href="/categories">
                                                        View all categories
                                                        <ArrowRight
                                                            aria-hidden="true"
                                                            className="ml-auto size-3.5"
                                                        />
                                                    </Link>
                                                </DropdownMenuItem>
                                            </>
                                        ) : (
                                            <DropdownMenuItem
                                                asChild
                                                className="cursor-pointer rounded-xl px-2.5 py-2 text-sm font-medium text-ink focus:bg-brand-soft focus:text-ink"
                                            >
                                                <Link href="/categories">
                                                    Explore all categories
                                                    <ArrowRight
                                                        aria-hidden="true"
                                                        className="ml-auto size-3.5"
                                                    />
                                                </Link>
                                            </DropdownMenuItem>
                                        )}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </li>
                        </ul>

                        <div className="flex items-center gap-1.5 xl:gap-2">
                            <Suspense
                                fallback={
                                    <div className="h-10 w-36 animate-pulse rounded-full bg-ink/5 xl:w-48" />
                                }
                            >
                                <SearchProduct className="w-36 xl:w-48" />
                            </Suspense>
                            {cartLink}
                            <NavAuthActions />
                        </div>
                    </div>

                    {/* Mobile controls */}
                    <div className="ml-auto flex items-center gap-1.5 lg:hidden">
                        {cartLink}
                        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                            <SheetTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    aria-label="Open navigation menu"
                                    className="size-11 rounded-full border border-ink/10 bg-white/60 text-ink hover:bg-white hover:text-ink"
                                >
                                    <Menu
                                        aria-hidden="true"
                                        className="size-5"
                                    />
                                </Button>
                            </SheetTrigger>
                            <SheetContent
                                side="right"
                                onOpenAutoFocus={(event) => {
                                    // Focus the dialog itself so mobile keyboards
                                    // don't pop up over the menu on open.
                                    event.preventDefault();
                                    (
                                        event.currentTarget as HTMLElement
                                    ).focus();
                                }}
                                className="w-[90vw] max-w-sm border-l-0 bg-cream-50 p-0 text-ink shadow-2xl"
                            >
                                <SheetTitle className="sr-only">
                                    Site navigation
                                </SheetTitle>
                                <SheetDescription className="sr-only">
                                    Browse gifts, categories, search and
                                    account options.
                                </SheetDescription>

                                <div className="flex min-h-full flex-col px-5 pb-6 pt-5">
                                    <Link
                                        href="/"
                                        onClick={closeMobileMenu}
                                        className="inline-flex w-fit items-center gap-2.5 pr-10"
                                    >
                                        <Image
                                            src={Logo}
                                            alt=""
                                            width={34}
                                            height={34}
                                            className="size-[2.1rem]"
                                        />
                                        <span className="font-display text-[1.45rem] font-semibold leading-none tracking-[-0.03em] text-ink">
                                            Wrap It
                                        </span>
                                    </Link>

                                    <Suspense
                                        fallback={
                                            <div className="mt-5 h-10 w-full animate-pulse rounded-full bg-ink/5" />
                                        }
                                    >
                                        <SearchProduct
                                            className="mt-5"
                                            onSubmitted={closeMobileMenu}
                                        />
                                    </Suspense>

                                    <nav
                                        aria-label="Mobile"
                                        className="mt-5 flex-1"
                                    >
                                        <ul>
                                            {mobileNavLinks.map((link) => (
                                                <li key={link.href}>
                                                    <Link
                                                        href={link.href}
                                                        onClick={
                                                            closeMobileMenu
                                                        }
                                                        className="group flex items-center justify-between border-b border-ink/10 py-3 font-display text-[1.5rem] font-semibold leading-none tracking-[-0.02em] text-ink transition-colors hover:text-brand"
                                                    >
                                                        {link.label}
                                                        <ArrowUpRight
                                                            aria-hidden="true"
                                                            className="size-4 text-ink-soft transition-colors group-hover:text-brand"
                                                        />
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>

                                        {categories.length > 0 && (
                                            <div className="mt-5">
                                                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                                                    Popular categories
                                                </p>
                                                <ul className="mt-3 flex flex-wrap gap-2">
                                                    {categories
                                                        .slice(0, 6)
                                                        .map((category) => (
                                                            <li
                                                                key={
                                                                    category.id
                                                                }
                                                            >
                                                                <Link
                                                                    href={`/categories/${category.id}`}
                                                                    onClick={
                                                                        closeMobileMenu
                                                                    }
                                                                    className="inline-flex items-center rounded-full border border-ink/10 bg-white/50 px-3 py-1.5 text-xs font-medium capitalize text-ink transition-colors hover:border-brand/30 hover:bg-brand-soft"
                                                                >
                                                                    {
                                                                        category.name
                                                                    }
                                                                </Link>
                                                            </li>
                                                        ))}
                                                </ul>
                                            </div>
                                        )}
                                    </nav>

                                    {user ? (
                                        <div className="mt-6 border-t border-ink/10 pt-5">
                                            <div className="flex items-center gap-3">
                                                <Avatar className="size-10">
                                                    <AvatarImage
                                                        src={
                                                            user.image || ""
                                                        }
                                                        alt=""
                                                    />
                                                    <AvatarFallback className="bg-brand-soft text-sm font-semibold text-brand">
                                                        {initial}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-semibold text-ink">
                                                        {user.name}
                                                    </p>
                                                    <p className="truncate text-xs text-ink-soft">
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="mt-4 grid grid-cols-2 gap-2.5">
                                                <Link
                                                    href="/profile"
                                                    onClick={closeMobileMenu}
                                                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink/15 text-sm font-semibold text-ink transition-colors hover:bg-ink/5"
                                                >
                                                    <UserRound
                                                        aria-hidden="true"
                                                        className="size-4"
                                                    />
                                                    Profile
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={handleSignOut}
                                                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-cream transition-colors hover:bg-brand"
                                                >
                                                    <LogOut
                                                        aria-hidden="true"
                                                        className="size-4"
                                                    />
                                                    Log out
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-ink/10 pt-5">
                                            <Link
                                                href="/login"
                                                onClick={closeMobileMenu}
                                                className="inline-flex h-11 items-center justify-center rounded-full border border-ink/15 text-sm font-semibold text-ink transition-colors hover:bg-ink/5"
                                            >
                                                Log in
                                            </Link>
                                            <Link
                                                href="/signup"
                                                onClick={closeMobileMenu}
                                                className="inline-flex h-11 items-center justify-center rounded-full bg-ink text-sm font-semibold text-cream transition-colors hover:bg-brand"
                                            >
                                                Sign up
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </nav>
            </div>
        </header>
    );
}
