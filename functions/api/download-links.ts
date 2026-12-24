/**
 * Download links — Cloudflare Pages Function.
 *
 * Set one secret (plain text env var, not a secret is fine):
 *   DOWNLOAD_LINKS_JSON = {
 *     "digital-products-starter": [
 *       { "label": "Prompt Pack AI — PDF", "url": "https://drive.google.com/..." }
 *     ],
 *     "digital-products-professional": [ ... ],
 *     "digital-products-enterprise": [ ... ]
 *   }
 *
 * Links live server-side so they can be changed without rebuilding the site.
 * They are only returned for a payment reference that 1ai-payment itself
 * reports as successful for this SKU — a bare ?sku= request gets nothing,
 * so the paid links cannot be enumerated by guessing product names.
 * Secrets: PAYMENT_API_KEY (merchant key, same as checkout/order-status),
 * optional PAYMENT_AGGREGATOR_URL.
 */
interface Env {
  DOWNLOAD_LINKS_JSON?: string;
  PAYMENT_AGGREGATOR_URL?: string;
  PAYMENT_API_KEY?: string;
}

interface HandlerContext {
  request: Request;
  env: Env;
}

interface DownloadLink {
  label: string;
  url: string;
}

/** Mirrors SKU_PRICES_IDR in checkout.ts — used to bind a paid order to a SKU. */
const SKU_PRICES_IDR: Record<string, number> = {
  'digital-products-starter': 49000,
  'digital-products-professional': 99000,
  'digital-products-enterprise': 199000,
  'one-ai-pro': 999000,
  'academy-ai-produktivitas': 500000,
  'academy-meta-ads': 500000,
  'academy-affiliate-marketing': 500000,
  'academy-ai-coding': 500000,
};

const normSku = (v: unknown) =>
  typeof v === 'string' ? v.trim().toLowerCase().replace(/\s+/g, '-') : '';

export const onRequestGet = async ({ request, env }: HandlerContext): Promise<Response> => {
  const headers = { 'Cache-Control': 'no-store' };
  const params = new URL(request.url).searchParams;
  const sku = normSku(params.get('sku'));
  const ref = params.get('ref') || '';
  if (!/^[a-z0-9_-]{3,64}$/.test(sku) || !(sku in SKU_PRICES_IDR)) {
    return Response.json({ links: [] }, { status: 400, headers });
  }
  if (!/^[a-zA-Z0-9_-]{3,128}$/.test(ref)) {
    return Response.json({ links: [] }, { status: 403, headers });
  }
  if (!env.PAYMENT_API_KEY) {
    return Response.json({ links: [] }, { status: 503, headers });
  }

  // Authoritative check: ask 1ai-payment about this exact order.
  const aggUrl = (env.PAYMENT_AGGREGATOR_URL || 'https://pay.berkahkarya.org').replace(/\/$/, '');
  let order: {
    status?: string;
    amount?: number;
    metadata?: Record<string, unknown>;
  } | undefined;
  try {
    const res = await fetch(`${aggUrl}/api/payments/${encodeURIComponent(ref)}`, {
      headers: { 'X-API-Key': env.PAYMENT_API_KEY },
    });
    const data = (await res.json()) as { success?: boolean; data?: typeof order };
    order = data.data;
  } catch {
    return Response.json({ links: [] }, { status: 502, headers });
  }

  if (!order || order.status !== 'success') {
    return Response.json({ links: [] }, { status: 403, headers });
  }
  // Bind the order to the requested SKU: metadata when the aggregator
  // returns it, otherwise the paid amount must match the SKU price.
  const orderSku = normSku(order.metadata?.sku);
  const bound = orderSku ? orderSku === sku : order.amount === SKU_PRICES_IDR[sku];
  if (!bound) {
    return Response.json({ links: [] }, { status: 403, headers });
  }

  let map: Record<string, DownloadLink[]>;
  try {
    map = JSON.parse(env.DOWNLOAD_LINKS_JSON || '{}') as Record<string, DownloadLink[]>;
  } catch {
    return Response.json({ links: [] }, { status: 503, headers });
  }

  const raw = Array.isArray(map[sku]) ? map[sku] : [];
  const links = raw
    .filter((l) => l && typeof l.label === 'string' && typeof l.url === 'string')
    .map((l) => ({ label: l.label.slice(0, 120), url: l.url.slice(0, 2048) }))
    .filter((l) => /^https?:\/\//.test(l.url));

  return Response.json({ links }, { headers });
};
