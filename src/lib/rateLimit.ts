// Rate limiter en mémoire — suffit pour la démo
// En production, préférer @upstash/ratelimit + Redis

interface RateLimitEntry {
  count: number;
  reset: number; // timestamp ms
}

const store = new Map<string, RateLimitEntry>();

// Nettoyage périodique des entrées expirées (toutes les 5 min)
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of store.entries()) {
      if (entry.reset < now) store.delete(key);
    }
  }, 5 * 60 * 1000);
}

/**
 * @param key      Clé d'identification (ex: IP)
 * @param max      Nombre max de requêtes dans la fenêtre
 * @param windowMs Durée de la fenêtre en ms (défaut 60 000 ms = 1 min)
 * @returns { success: boolean, remaining: number, reset: number }
 */
export function rateLimit(
  key: string,
  max = 60,
  windowMs = 60_000
): { success: boolean; remaining: number; reset: number } {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || entry.reset < now) {
    // Nouvelle fenêtre
    store.set(key, { count: 1, reset: now + windowMs });
    return { success: true, remaining: max - 1, reset: now + windowMs };
  }

  entry.count++;
  const remaining = Math.max(0, max - entry.count);
  return {
    success: entry.count <= max,
    remaining,
    reset: entry.reset,
  };
}
