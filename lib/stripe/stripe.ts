import "server-only";

import Stripe from "stripe";

let stripeClient: Stripe | null = null;

function getStripeClient(): Stripe {
    const secretKey = process.env.STRIPE_SECRET_KEY;

    if (!secretKey) {
        throw new Error("STRIPE_SECRET_KEY is not configured");
    }

    if (!stripeClient) {
        stripeClient = new Stripe(secretKey);
    }

    return stripeClient;
}

/**
 * Lazily created Stripe client. Keeping the constructor behind a proxy lets
 * pages and API routes build/preview without payment credentials configured;
 * the key is only required when a checkout request actually runs.
 */
export const stripe = new Proxy({} as Stripe, {
    get(_target, property) {
        const client = getStripeClient();
        const value = Reflect.get(client, property, client);

        return typeof value === "function" ? value.bind(client) : value;
    }
});
