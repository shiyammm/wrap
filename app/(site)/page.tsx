import HomePage from "@/app/components/ui/Home";
import React from "react";

// Product picks are fetched per request so the storefront stays in sync with
// the database (and previews cleanly when no database is attached).
export const dynamic = "force-dynamic";

const Page = () => {
    return <HomePage />;
};

export default Page;
