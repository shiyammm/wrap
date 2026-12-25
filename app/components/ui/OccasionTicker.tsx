"use client";

import { Pause, Play, Sparkles } from "lucide-react";
import { useState } from "react";

const phrases = [
    "Birthdays",
    "Anniversaries",
    "Just because",
    "New beginnings",
    "Thank-yous",
    "Festive cheer",
    "Little surprises"
];

function TickerGroup({ duplicate = false }: { duplicate?: boolean }) {
    return (
        <div
            className="flex shrink-0 items-center"
            aria-hidden={duplicate ? "true" : undefined}
        >
            {phrases.map((phrase) => (
                <span
                    key={phrase}
                    className="flex shrink-0 items-center gap-6 pr-6 font-display text-2xl font-medium italic leading-none text-cream sm:gap-8 sm:pr-8 sm:text-[1.75rem]"
                >
                    {phrase}
                    <Sparkles
                        aria-hidden="true"
                        className="size-4 shrink-0 text-brand-bright sm:size-5"
                    />
                </span>
            ))}
        </div>
    );
}

export default function OccasionTicker() {
    const [paused, setPaused] = useState(false);

    return (
        <div className="flex items-center overflow-hidden border-y border-cream/10 bg-ink py-4 text-cream sm:py-5">
            <div
                className="ticker ticker-mask min-w-0 flex-1 overflow-hidden"
                data-paused={paused ? "true" : "false"}
            >
                <div className="ticker__inner">
                    <TickerGroup />
                    <TickerGroup duplicate />
                </div>
            </div>
            <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-label={
                    paused
                        ? "Play scrolling occasion ticker"
                        : "Pause scrolling occasion ticker"
                }
                className="ticker-control mr-3 ml-1 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-cream/40 hover:bg-cream/10 hover:text-cream sm:mr-6"
            >
                {paused ? (
                    <Play
                        aria-hidden="true"
                        className="size-4 fill-current"
                    />
                ) : (
                    <Pause
                        aria-hidden="true"
                        className="size-4 fill-current"
                    />
                )}
            </button>
        </div>
    );
}
