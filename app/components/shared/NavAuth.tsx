"use client";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "@/lib/auth-client";
import Link from "next/link";
import { ChevronDown, LogOut, UserRound } from "lucide-react";

const NavAuthActions = () => {
    const { data } = useSession();
    const user = data?.user;
    const router = useRouter();

    if (!user?.id) {
        return (
            <div className="flex items-center gap-1.5">
                <Link
                    href="/login"
                    className="inline-flex h-10 items-center rounded-full px-3 text-sm font-medium text-ink transition-colors hover:bg-ink/5"
                >
                    Log in
                </Link>
                <Link
                    href="/signup"
                    className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-sm font-semibold text-cream transition-colors hover:bg-brand"
                >
                    Sign up
                </Link>
            </div>
        );
    }

    const initial = user.name?.charAt(0).toUpperCase() || "U";

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    aria-label={`Account menu for ${user.name || "your account"}`}
                    className="group flex h-10 items-center gap-2 rounded-full border border-ink/10 bg-white/60 p-1 pr-2.5 text-left transition-colors hover:border-ink/20 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
                >
                    <Avatar className="size-8">
                        <AvatarImage src={user.image || ""} alt="" />
                        <AvatarFallback className="bg-brand-soft text-xs font-semibold text-brand">
                            {initial}
                        </AvatarFallback>
                    </Avatar>
                    <span className="hidden max-w-20 truncate text-sm font-medium text-ink xl:block">
                        {user.name?.split(" ")[0] || "Account"}
                    </span>
                    <ChevronDown
                        aria-hidden="true"
                        className="size-3.5 text-ink-soft transition-transform group-data-[state=open]:rotate-180"
                    />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                sideOffset={10}
                className="w-60 rounded-2xl border border-ink/10 bg-cream-50 p-2 text-ink shadow-[0_22px_48px_-24px_rgba(30,25,21,0.4)]"
            >
                <div className="px-2.5 py-2">
                    <p className="truncate text-sm font-semibold text-ink">
                        {user.name}
                    </p>
                    <p className="truncate text-xs text-ink-soft">
                        {user.email}
                    </p>
                </div>
                <DropdownMenuSeparator className="my-1 bg-ink/10" />
                <DropdownMenuItem
                    onClick={() => router.push("/profile")}
                    className="cursor-pointer rounded-xl px-2.5 py-2 text-sm font-medium text-ink focus:bg-brand-soft focus:text-ink"
                >
                    <UserRound aria-hidden="true" className="size-4" />
                    Profile
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={async () => {
                        await signOut();
                        router.push("/");
                    }}
                    className="cursor-pointer rounded-xl px-2.5 py-2 text-sm font-medium text-ink focus:bg-brand-soft focus:text-ink"
                >
                    <LogOut aria-hidden="true" className="size-4" />
                    Log out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default NavAuthActions;
