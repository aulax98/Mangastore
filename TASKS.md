# ✅ TASKS — E-commerce Manga

> Claude met à jour ce fichier après chaque action significative.

## 🔴 PRIORITÉ HAUTE

- [ ] **#21** Stripe — renseigner clés de test dans `.env.local` + tester end-to-end *(manuel : dashboard.stripe.com)*

## 🟡 EN COURS

- [ ] **#31** Migration VPS → Vercel — **en ligne sur https://mangastore-ten.vercel.app** (projet `arcane-concept-dev/mangastore`, base Neon `mangastore-db` à Francfort, Blob store `mangastore-blob`). Données finales importées le 2026-11-07 (20 tables vérifiées), MangaStore arrêté sur le VPS (`pm2 stop`). Décision : pas de domaine personnalisé (`mangastore.arcane-concept-dev.ch` supprimé du DNS IONOS et du projet Vercel).
  - **Reste** : changer l’URL du webhook Stripe → `https://mangastore-ten.vercel.app/api/webhooks/stripe` (le secret enregistré en base est prioritaire) ; relier GitHub à Vercel (application GitHub de Vercel) ; mettre à jour les liens vers l’ancienne adresse ; **MangaStore retiré du VPS le 2026-11-08** (pm2, nginx, certificat, dossier, journaux) ; sauvegarde conservée sur le VPS dans `/home/debian/backups/` (à télécharger puis supprimer : elle contient `prod.db` et le `.env`) → voir `DEPLOY_VERCEL.md`

## 🟢 BACKLOG

- [ ] **#23** Zustand stores — cartStore ✅, review + expand si besoin
- [ ] Responsive mobile complet (audit global)
- [ ] Tests unitaires / E2E (Vitest + Playwright)
- [ ] Page compte/adresses — formulaire d'ajout/édition
- [ ] Rate limiting sur autres routes publiques (`/api/genres`, `/api/recherche`)

## ✅ TERMINÉ

- [x] Lecture du WEB_PROJECT_GUIDE.md
- [x] Création des fichiers mémoire (MEMORY.md, TASKS.md, DESIGN_SYSTEM.md, ARCHITECTURE.md)
- [x] Installation du skill frontend-design
- [x] **#1** Scaffolding Next.js 16 App Router + Tailwind CSS 4
- [x] **#2** Configuration `globals.css` — design tokens brutalistes
- [x] **#2** `layout.tsx` — polices Bebas Neue + Space Grotesk + IBM Plex Mono
- [x] **#3** `Header.tsx` — navigation sticky + barre promo + menu mobile
- [x] **#3** `Footer.tsx` — 4 colonnes + newsletter
- [x] **#4** `HeroSection.tsx` — titre massif, bloc rouge diagonal, cartes empilées, stats
- [x] **#4** `MarqueeStrip.tsx` — défilement genres en boucle
- [x] **#4** `NewReleasesSection.tsx` — grille 6 produits
- [x] **#4** `GenreShowcase.tsx` — layout asymétrique 4 genres
- [x] **#4** `page.tsx` — assemblage complet home
- [x] **#5** `src/lib/types.ts` — interfaces TypeScript
- [x] **#5** `src/lib/mockData.ts` — données de démo
- [x] **#6** `src/store/cartStore.ts` — Zustand + persist
- [x] **#7** `MangaCard.tsx` — composant carte réutilisable
- [x] **#8** `src/app/catalogue/page.tsx` — filtres sidebar + tri + pagination (API réelle)
- [x] **#9** Fiches produit, genres, auteurs, éditeurs, séries
- [x] **#10** Recherche, nouveautés, meilleures ventes, promotions
- [x] **#11** Panier complet (qty controls, recap sticky, livraison offerte)
- [x] **#12** Checkout wizard 3 étapes + confirmation + pages auth
- [x] **#13** Espace compte (dashboard, commandes, profil, adresses, wishlist)
- [x] **#14** Pages légales (CGV, retours, FAQ, mentions légales, confidentialité) + 404 + error
- [x] **#15** API Routes auth (register, forgot-password, reset-password)
- [x] **#16** API Routes catalogue (mangas, genres, auteurs, editeurs, recherche)
- [x] **#17** API Routes panier
- [x] **#18** API Routes commandes, wishlist, newsletter, checkout, webhook Stripe
- [x] **#19** Prisma schema (14 modèles) + seed + `src/lib/db.ts`
- [x] **#20** NextAuth.js v5 (credentials + Google OAuth conditionnel) + Providers.tsx
- [x] **#21** `src/app/api/checkout/route.ts` + webhook Stripe
- [x] **#24** `src/middleware.ts` — protection `/compte/**` + `/checkout/**` + `/admin/**`
- [x] **#25** sitemap.ts dynamique + robots.ts + metadata globale OpenGraph
- [x] **#26** `src/lib/validations.ts` — schémas Zod
- [x] 🐛 FIX — TypeScript 0 erreur (Stripe apiVersion, mode insensitive SQLite, promoPrice)
- [x] 🐛 FIX — Livraison offerte seuil 35€ cohérent panier/checkout/API
- [x] **#27** Panel admin complet (dashboard, commandes, utilisateurs, catalogue)
- [x] **Admin — suppression utilisateur** (guards: pas soi-même, pas admin)
- [x] **Admin — création produit** (image upload, numéro tome)
- [x] **Admin — modification produit** `/admin/catalogue/[id]/modifier`
- [x] **API upload** `POST /api/admin/upload` → `public/covers/`
- [x] 🐛 FIX — `catalogue/page.tsx` → API réelle
- [x] 🐛 FIX — `manga/[slug]/page.tsx` → API réelle (flattenManga pattern)
- [x] 🐛 FIX — `MangaCard.tsx` : `promoPrice != null` (SQLite retourne null)
- [x] 🐛 FIX — Google OAuth conditionnel (évite erreur 401 `invalid_client` si clés absentes)

### 🔒 Audit White-Hat — Sécurité + SEO + RGPD + Accessibilité (2026-04-27)
- [x] **RGPD #1** — `CookieBanner.tsx` : bandeau fonctionnel (localStorage accept/refuse, lien politique de conf.)
- [x] **SEO #2** — `manga/[slug]/layout.tsx` : Prisma réel + JSON-LD ProductSchema + BreadcrumbList + AggregateRating
- [x] **Sécurité #3** — `next.config.ts` : X-Frame-Options DENY, CSP, HSTS (prod), X-Content-Type-Options, Referrer-Policy, Permissions-Policy, `poweredByHeader:false`, `compress:true`, images AVIF/WebP
- [x] **SEO #4** — `src/app/opengraph-image.tsx` : OG image dynamique (edge runtime)
- [x] **Perf #5** — `src/lib/rateLimit.ts` : rate limit mémoire 120 req/min sur `/api/mangas`
- [x] **Perf #6** — `MangaCard.tsx` : `next/image` (`<Image fill />` si coverImage défini)
- [x] **RGPD #7** — `GET /api/newsletter/unsubscribe` : lien désabonnement HMAC signé (RGPD art. 21) + template email mis à jour
- [x] **UX #8** — Formulaire d'avis (étoiles interactives + commentaire) sur `/manga/[slug]` → `POST /api/mangas/[slug]/avis`
- [x] **A11y #9** — `aria-label`, `aria-expanded`, `aria-controls` : Header (burger + search) + FAQ (accordéon ARIA complet)
- [x] **SEO #10** — `catalogue/layout.tsx` : `alternates.canonical: "/catalogue"` (évite duplicate content sur URLs filtrées)
- [x] Mise à jour MEMORY.md, ARCHITECTURE.md, TASKS.md
- [x] **#22** Email de bienvenue après inscription — `src/lib/email.ts` + nodemailer + template HTML brutaliste
- [x] **#28** Copyright Arcane Concept Dev + liens vers arcane-concept-dev.ch (footer, emails, mentions légales)
- [x] **#29** Mention explicite démo — bandeau global layout + footer + emails + pages légales au nom d'Arcane Concept Dev
- [x] **#30** `audit.md` créé — état conformité complet (sécurité, nLPD, SEO, a11y, crédibilité)

## 🐛 BUGS CONNUS

| ID | Description | Priorité | Statut |
|----|-------------|----------|--------|
| — | Aucun bug pour l'instant | — | — |

## 💡 IDÉES FUTURES

- Mode lecture : prévisualisation des premières pages d'un tome
- Système de collections / séries avec tracker de lecture
- Recommandations personnalisées par genre
- Éditions collector et précommandes
- Rate limiting sur toutes les routes publiques (Redis/Upstash en production)
