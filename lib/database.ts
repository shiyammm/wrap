/**
 * True only when a PostgreSQL connection string is configured.
 * Storefront previews use this to skip Prisma entirely instead of letting a
 * missing-env query fail noisily during development.
 */
export function isDatabaseConfigured() {
    return Boolean(process.env.DATABASE_URL?.trim());
}
