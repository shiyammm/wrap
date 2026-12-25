"use server";

import { isDatabaseConfigured } from "../database";
import { getAllCategoriesNames } from "./products.action";

/**
 * Small, serialisable category list for navigation menus.
 * Skips the query entirely when DATABASE_URL isn't configured and returns an
 * empty list instead of throwing on database errors, so the header renders
 * cleanly in local previews.
 */
export async function getNavCategories() {
    if (!isDatabaseConfigured()) return [];

    try {
        const categories = await getAllCategoriesNames();

        return categories.slice(0, 6).map((category) => ({
            id: category.id,
            name: category.name
        }));
    } catch (error) {
        console.warn(
            "Navigation: categories could not be loaded.",
            error instanceof Error ? error.message : error
        );
        return [];
    }
}
