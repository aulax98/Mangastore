# Audit White-Hat — E-commerce Manga
> Version 2 — 28 avril 2026

---

## ✅ TOUT CORRIGÉ — Résumé des fixes

| # | Problème | Fix |
|---|----------|-----|
| C1 | Stripe `CHANGE_ME` | ⚠️ Manuel uniquement |
| C2 | Upload sans limite taille | ✅ 5 MB max |
| C3 | Code postal 5 chiffres (FR) | ✅ `/^\d{4,5}$/` (CH + UE) |
| C4 | Country default `FR` | ✅ `.default("CH")` |
| C5 | Téléphone regex française | ✅ CH/FR/DE/IT/AT |
| C6 | `CookieBanner` doublon layout | ✅ Supprimé |
| C7 | `email.ts` doublon mailer | ✅ Refactorisé |
| I1 | Seuil livraison divergent panier/checkout | ✅ Uniformisé `>= 35 CHF` |
| I6 | Rate limiting routes publiques absent | ✅ Ajouté recherche/genres/auteurs/editeurs |
| I7 | Email `forgot-password` plain HTML | ✅ Template HTML soigné |
| I9 | Checkout non atomique | ✅ Rollback si Stripe échoue |
| I10 | Stock non vérifié au checkout | ✅ Vérif + erreur 409 détaillée |
| M4 | Tokens expirés jamais nettoyés | ✅ `/api/cron/cleanup` (CRON_SECRET) |
| M6 | Pas de healthcheck | ✅ `/api/health` |
| M7 | Pas de pagination genres/auteurs/éditeurs | ✅ `?page=&limit=` |
| M8 | Admin indexé par les moteurs | ✅ `robots: noindex` sur layout admin |
| W1 | Email confirmation commande plain HTML | ✅ Template HTML soigné |

---

## 🔒 Sécurité — État final

| Contrôle | Statut |
|----------|--------|
| HTTPS / TLS | ✅ Vercel |
| Headers HTTP (CSP, HSTS, X-Frame, Referrer) | ✅ `next.config.ts` |
| Mots de passe bcrypt coût 10 | ✅ |
| JWT signé `AUTH_SECRET` | ✅ |
| Paiement Stripe PCI-DSS (0 donnée bancaire stockée) | ✅ |
| Rate limiting toutes routes publiques | ✅ 30–120 req/min |
| Vérification stock au checkout | ✅ |
| Rollback commande si Stripe échoue | ✅ |
| Upload limité 5 MB + types images seuls | ✅ |
| Routes admin/compte/checkout protégées proxy | ✅ |
| Admin non indexé (robots noindex) | ✅ |
| Tokens reset expirés nettoyés (cron) | ✅ |
| Commandes PENDING > 2h annulées auto | ✅ |

---

## 🌐 RGPD / nLPD — État final

| Contrôle | Statut |
|----------|--------|
| Cookie banner consent (localStorage) | ✅ |
| Page `/cookies` liste + modifier préférences | ✅ |
| Page `/confidentialite` nLPD + RGPD (PFPDT) | ✅ |
| Page `/cgv` droit suisse CO/LCD | ✅ |
| Page `/mentions-legales` | ✅ |
| Désabonnement newsletter HMAC signé | ✅ |
| Country default CH, code postal 4 chiffres | ✅ |
| Bandeau démo visible partout | ✅ |

---

## 🔍 SEO — État final

| Contrôle | Statut |
|----------|--------|
| `sitemap.ts` dynamique | ✅ |
| `robots.ts` | ✅ |
| OpenGraph + Twitter Card globaux | ✅ |
| JSON-LD ProductSchema + BreadcrumbList | ✅ |
| OG image dynamique | ✅ |
| Canonical `/catalogue` | ✅ |
| Images WebP/AVIF `next/image` | ✅ |
| Admin noindex | ✅ |

---

## ⚠️ Reste (nécessite intervention manuelle ou Redis en prod)

| # | Problème | Note |
|---|----------|------|
| C1 | Clés Stripe | `dashboard.stripe.com` → copier dans `.env.local` |
| I8 | `unsafe-inline` CSP | Requis par Turbopack/Next.js — acceptable en dev |
| I2 | Panier localStorage | Architecture démo — OK |
| Prod | Rate limiting mémoire | Remplacer par Upstash Redis en production |
| Prod | SQLite | Remplacer par PostgreSQL (Neon/Supabase) en production |

---

## 📊 Score estimé

| Catégorie | Score |
|-----------|-------|
| Sécurité | 8.5 / 10 |
| RGPD / nLPD | 9 / 10 |
| SEO | 8 / 10 |
| Crédibilité portfolio | 9 / 10 |
| Performance | 7 / 10 |
| **Global** | **8.3 / 10** |
