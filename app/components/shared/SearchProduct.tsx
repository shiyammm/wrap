"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

type SearchFormProps = {
    initialQuery: string;
    paramsString: string;
    className?: string;
    onSubmitted?: () => void;
};

function SearchForm({
    initialQuery,
    paramsString,
    className,
    onSubmitted
}: SearchFormProps) {
    const router = useRouter();
    const inputId = useId();
    const [searchTerm, setSearchTerm] = useState(initialQuery);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const value = searchTerm.trim();
        const params = new URLSearchParams(paramsString);

        if (value) {
            params.set("search", value);
            params.set("page", "1");
        } else {
            params.delete("search");
            params.delete("page");
        }

        const query = params.toString();
        router.push(query ? `/shop?${query}` : "/shop");
        onSubmitted?.();
    };

    return (
        <form
            role="search"
            onSubmit={handleSubmit}
            className={cn("relative", className)}
        >
            <label htmlFor={inputId} className="sr-only">
                Search gifts
            </label>
            <input
                id={inputId}
                type="search"
                name="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search gifts…"
                autoComplete="off"
                enterKeyHint="search"
                className="h-10 w-full rounded-full border border-ink/10 bg-white/65 pl-9 pr-3 text-sm text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-colors placeholder:text-ink-soft/75 hover:border-ink/20 focus:border-brand/40 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/25 [&::-webkit-search-cancel-button]:hidden"
            />
            <button
                type="submit"
                aria-label="Search"
                className="absolute left-1 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
                <Search aria-hidden="true" className="size-4" />
            </button>
        </form>
    );
}

type SearchProductProps = {
    className?: string;
    onSubmitted?: () => void;
};

const SearchProduct = ({ className, onSubmitted }: SearchProductProps) => {
    const searchParams = useSearchParams();
    const query = searchParams.get("search") || "";

    // Remount the form with a fresh initial value whenever the URL query
    // changes, avoiding a synchronising effect.
    return (
        <SearchForm
            key={query}
            initialQuery={query}
            paramsString={searchParams.toString()}
            className={className}
            onSubmitted={onSubmitted}
        />
    );
};

export default SearchProduct;
