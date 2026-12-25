import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface CategoryCardProps {
    categoryId: string;
    name: string;
    imageUrl: string;
    href?: string;
}

const CategoryCard = ({
    categoryId,
    name,
    imageUrl,
    href
}: CategoryCardProps) => {
    return (
        <Link
            href={href ?? `/categories/${categoryId}`}
            className="group relative flex min-h-[17rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink p-6 text-cream shadow-[0_24px_50px_-36px_rgba(30,25,21,0.6)] sm:min-h-[19rem]"
        >
            <Image
                src={imageUrl}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transform-none motion-reduce:transition-none"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/5"
            />

            <div className="relative z-10 flex items-end justify-between gap-4">
                <h2 className="text-balance font-display text-[1.7rem] font-semibold capitalize leading-[1.02] tracking-[-0.02em] text-cream sm:text-[1.9rem]">
                    {name}
                </h2>
                <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-cream-50 text-ink transition-colors duration-300 group-hover:bg-brand-bright"
                >
                    <ArrowUpRight className="size-[1.1rem] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
            </div>
        </Link>
    );
};

export default CategoryCard;
