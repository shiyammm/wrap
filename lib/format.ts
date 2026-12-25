/**
 * Format a price stored in paise (the app's database unit) for display.
 * Whole amounts stay compact (₹1,899); fractional amounts keep two decimals.
 */
export function formatMoney(amountInPaise: number, symbol = "₹") {
    const amount = amountInPaise / 100;
    const hasFraction = !Number.isInteger(amount);

    const formatted = new Intl.NumberFormat("en-IN", {
        minimumFractionDigits: hasFraction ? 2 : 0,
        maximumFractionDigits: 2
    }).format(amount);

    return `${symbol}${formatted}`;
}
