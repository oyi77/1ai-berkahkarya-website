/**
 * Checkout link config — VilonaFX payment URLs in one place.
 *
 * Only provider-supported preselection is implemented: Scalev picks the
 * offer at checkout (no variant/SKU query contract is documented or
 * verified), so the single checkout URL is passed through as-is.
 */
export const SCALEV_CHECKOUT_URL =
  process.env.NEXT_PUBLIC_SCALEV_CHECKOUT_URL ||
  'https://jasahub.id/p/vilona-crypto-trading-assistant';

/** Base Lynk.id checkout (Sales2/Sales3) — provider handles tier selection there. */
export const LYNK_ID_CHECKOUT_URL = 'https://lynk.id/jendralbot/ox33n8n04792';