// ─── Formatage monétaire — Suisse (CHF) ─────────────────────
// Format standard suisse : CHF 12.90 (point décimal, CHF devant)

/**
 * Formate un montant en CHF — ex : 12.9 → "CHF 12.90"
 */
export function formatCHF(amount: number): string {
  return `CHF ${amount.toFixed(2)}`;
}

/** Seuil livraison offerte (CHF) */
export const FREE_SHIPPING_THRESHOLD = 35;

/** Frais de livraison standard (CHF) */
export const SHIPPING_COST = 3.90;
