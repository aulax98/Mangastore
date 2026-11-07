# 🏗️ ARCHITECTURE — E-commerce Manga

> Structure technique du projet. Claude consulte ce fichier avant tout refactor.
> **Développé par Arcane Concept Dev — Version démo**

## Vue d'Ensemble
```
Next.js 16.2.4 App Router (SSR/SSG hybride)
├── Frontend : React + Tailwind CSS 4 + CSS custom properties (brutaliste)
├── API Routes : /api/* (mangas, auth, panier, commandes, admin, newsletter…)
├── Base de données : Prisma ORM + PostgreSQL (Neon sur Vercel, Docker en local)
├── Auth : NextAuth.js v5 — credentials + Google OAuth (conditionnel)
├── Paiement : Stripe Checkout (sessions côté serveur, démo)
├── Emails : SMTP Ionos via Nodemailer (démo)
└── State client : Zustand + persist (cartStore)
```

## Pages & Routes
| Route | Fichier | Description |
|-------|---------|-------------|
| `/` | `app/page.tsx` | Accueil — Hero + Nouveautés + MarqueeStrip + GenreShowcase |
| `/catalogue` | `app/catalogue/page.tsx` | Grille + filtres sidebar (API réelle) |
| `/manga/[slug]` | `app/manga/[slug]/page.tsx` | Fiche produit (API réelle + formulaire avis) |
| `/genre/[slug]` | `app/genre/[slug]/page.tsx` | Grille par genre |
| `/auteur/[slug]` | `app/auteur/[slug]/page.tsx` | Page auteur |
| `/editeur/[slug]` | `app/editeur/[slug]/page.tsx` | Page éditeur |
| `/serie/[slug]` | `app/serie/[slug]/page.tsx` | Liste volumes |
| `/recherche` | `app/recherche/page.tsx` | Recherche temps réel |
| `/nouveautes` | `app/nouveautes/page.tsx` | Nouvelles sorties |
| `/meilleures-ventes` | `app/meilleures-ventes/page.tsx` | Podium + classement |
| `/promotions` | `app/promotions/page.tsx` | Hero rouge + grille promos |
| `/panier` | `app/panier/page.tsx` | Récap panier + contrôles qty |
| `/checkout` | `app/checkout/page.tsx` | Wizard 3 étapes (adresse → livraison → paiement) |
| `/checkout/confirmation` | `app/checkout/confirmation/page.tsx` | Page de confirmation |
| `/compte` | `app/compte/page.tsx` | Dashboard (API réelle) |
| `/compte/commandes` | `app/compte/commandes/page.tsx` | Historique commandes |
| `/compte/commandes/[id]` | `app/compte/commandes/[id]/page.tsx` | Détail commande (timeline) |
| `/compte/profil` | `app/compte/profil/page.tsx` | Édition profil + zone danger |
| `/compte/adresses` | `app/compte/adresses/page.tsx` | Gestion adresses |
| `/compte/wishlist` | `app/compte/wishlist/page.tsx` | Liste souhaits |
| `/auth/connexion` | `app/auth/connexion/page.tsx` | Login |
| `/auth/inscription` | `app/auth/inscription/page.tsx` | Register |
| `/auth/mot-de-passe-oublie` | `…/page.tsx` | Reset email |
| `/auth/reinitialisation` | `…/page.tsx` | Nouveau mot de passe |
| `/admin` | `app/admin/page.tsx` | Dashboard admin (rôle admin requis) |
| `/admin/commandes` | `app/admin/commandes/page.tsx` | Toutes les commandes |
| `/admin/commandes/[id]` | `…/page.tsx` | Détail + changement statut |
| `/admin/utilisateurs` | `app/admin/utilisateurs/page.tsx` | Gestion utilisateurs + suppression |
| `/admin/catalogue` | `app/admin/catalogue/page.tsx` | Liste mangas + suppression |
| `/admin/catalogue/nouveau` | `…/page.tsx` | Création produit (image upload) |
| `/admin/catalogue/[id]/modifier` | `…/page.tsx` | Édition complète produit |
| `/cgv`, `/retours`, `/faq`, `/mentions-legales`, `/confidentialite` | Pages légales |
| `not-found.tsx`, `error.tsx` | 404 + erreur globale |

## API Routes
| Endpoint | Méthodes | Description |
|----------|----------|-------------|
| `/api/mangas` | GET | Liste paginée + filtres (rate limité 120/min) |
| `/api/mangas/[slug]` | GET | Fiche manga + related |
| `/api/mangas/[slug]/avis` | GET, POST | Avis (POST = auth requise) |
| `/api/genres` | GET | Liste genres |
| `/api/auteurs` | GET | Liste auteurs |
| `/api/editeurs` | GET | Liste éditeurs |
| `/api/recherche` | GET | Recherche full-text |
| `/api/panier` | GET, POST, DELETE | Panier server |
| `/api/panier/[volumeId]` | PATCH, DELETE | Modifier/supprimer item |
| `/api/panier/fusion` | POST | Fusion panier local→compte |
| `/api/commandes` | GET, POST | Commandes utilisateur |
| `/api/commandes/[id]` | GET | Détail commande |
| `/api/wishlist` | GET, POST, DELETE | Liste souhaits |
| `/api/newsletter` | POST | Inscription newsletter (+ lien désinscription) |
| `/api/newsletter/unsubscribe` | GET | Désabonnement (RGPD art. 21) |
| `/api/checkout` | POST | Création session Stripe |
| `/api/webhooks/stripe` | POST | Webhook Stripe (→ order PAID) |
| `/api/auth/register` | POST | Inscription |
| `/api/auth/forgot-password` | POST | Envoi lien reset |
| `/api/auth/reset-password` | POST | Réinitialisation MDP |
| `/api/auth/[...nextauth]` | * | NextAuth.js handler |
| `/api/compte/profil` | GET, PATCH | Profil utilisateur |
| `/api/admin/stats` | GET | KPIs dashboard admin |
| `/api/admin/commandes` | GET | Toutes les commandes |
| `/api/admin/commandes/[id]` | GET, PATCH | Détail + changement statut |
| `/api/admin/utilisateurs` | GET | Liste utilisateurs |
| `/api/admin/utilisateurs/[id]` | DELETE | Suppression user (guards: pas soi-même, pas admin) |
| `/api/admin/catalogue` | GET, POST | Liste mangas / création |
| `/api/admin/catalogue/[id]` | GET, PATCH, DELETE | Détail / modif / suppression |
| `/api/admin/upload` | POST | Upload image couverture → Vercel Blob (repli `public/covers/` en dev local), 4 MB max |
| `/api/cron/cleanup` | GET | Nettoyage tokens expirés / commandes PENDING (Vercel Cron, protégé par `CRON_SECRET`) |

## Composants Clés
```
src/components/
├── layout/
│   ├── Header.tsx          — Navigation sticky + burger (aria-expanded ✅)
│   └── Footer.tsx          — 4 colonnes + newsletter
├── ui/
│   ├── MangaCard.tsx       — Carte produit réutilisable (next/image ✅, promoPrice != null)
│   └── CookieBanner.tsx    — Bandeau RGPD (localStorage, accept/refuse)
├── admin/
│   └── AdminNav.tsx        — Sidebar admin brutaliste
├── Providers.tsx            — SessionProvider NextAuth
└── home/
    ├── HeroSection.tsx
    ├── MarqueeStrip.tsx
    ├── NewReleasesSection.tsx
    └── GenreShowcase.tsx
```

## Middleware (`src/middleware.ts`)
- `/compte/**` → requiert session authentifiée
- `/checkout/**` → requiert session authentifiée
- `/admin/**` → requiert session + `role === "admin"`

## Sources de Données
- **ORM** : Prisma + PostgreSQL (`DATABASE_URL` poolée pour l'app, `DATABASE_URL_UNPOOLED` pour les migrations)
- **Modèles** : Manga, Volume, Genre, Author, Publisher, User, Account, Session, VerificationToken, PasswordResetToken, Address, CartItem, Order, OrderItem, Review, WishlistItem, Newsletter
- **Images** : upload vers Vercel Blob en prod (repli `public/covers/` en dev local) ; les anciennes couvertures restent statiques dans `public/covers/`
- **Pattern API→UI** : `flattenManga()` transforme `genres[].genre` → `genres[]` attendu par MangaCard

## Sécurité & RGPD
- **En-têtes HTTP** : X-Frame-Options, CSP, X-Content-Type-Options, Referrer-Policy, HSTS (prod) — via `next.config.ts`
- **`poweredByHeader: false`** — cache Next.js
- **Rate limiting** : 120 req/min en mémoire sur `/api/mangas` (`src/lib/rateLimit.ts`)
- **Cookie banner** : consentement localStorage, cookies fonctionnels uniquement (session + panier)
- **Désabonnement newsletter** : `GET /api/newsletter/unsubscribe` avec HMAC token (RGPD art. 21)
- **Suppression compte** : `/compte/profil` zone danger

## SEO
- **Metadata globale** : `src/app/layout.tsx` (OpenGraph, Twitter cards, keywords)
- **OG image dynamique** : `src/app/opengraph-image.tsx` (edge runtime)
- **JSON-LD** : ProductSchema + AggregateRatingSchema + BreadcrumbList sur `/manga/[slug]`
- **Sitemap dynamique** : `src/app/sitemap.ts` (pages statiques + mangas + genres + auteurs)
- **Robots.txt** : `src/app/robots.ts`
- **Canonical** : `/catalogue` → pas de duplicate content sur les URLs filtrées

## Variables d'Environnement (`.env` — modèle complet dans `.env.example`)
```env
DATABASE_URL="postgresql://…-pooler…?pgbouncer=true&sslmode=require"
DATABASE_URL_UNPOOLED="postgresql://…?sslmode=require"   # obligatoire aussi pour la CLI Prisma
AUTH_SECRET="..."
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="http://localhost:3000"
# GOOGLE_CLIENT_ID="..."      # Optionnel — OAuth Google activé si renseigné
# GOOGLE_CLIENT_SECRET="..."  # Optionnel
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
SMTP_HOST="smtp.ionos.fr"
SMTP_PORT="465"
SMTP_USER="contact@arcane-concept-dev.ch"
SMTP_PASS="..."
SMTP_FROM_EMAIL="contact@arcane-concept-dev.ch"
SMTP_FROM_NAME="MangaStore"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="MangaStore"
```

## Commandes Utiles
```bash
npm run dev                              # Développement (port 3000)
npm run build                            # Build de production
npx prisma studio                        # Interface admin base de données
npx prisma migrate dev --name init       # Créer migration initiale
npx prisma db seed                       # Seeder la base (8 mangas…)
```

## Déploiement
Vercel (fonctions en `fra1`) + Neon PostgreSQL + Vercel Blob. Procédure complète, migration des données
depuis l'ancien VPS (PM2 + SQLite) et bascule du domaine : voir **`DEPLOY_VERCEL.md`**.

## Décisions d'Architecture
| Décision | Alternative | Raison |
|----------|------------|--------|
| PostgreSQL (Neon) | SQLite | Vercel est serverless : filesystem en lecture seule/éphémère, SQLite impossible |
| Vercel Blob (uploads) | `public/covers/` | Écriture dans `public/` impossible en production sur Vercel |
| Next.js App Router | Pages Router | RSC, layouts imbriqués natifs, metadata par page |
| Tailwind CSS 4 | CSS Modules | Rapidité, tokens via `@theme` |
| Zustand | Redux | Léger, persist intégré, idéal panier |
| Prisma | Drizzle | DX supérieure, migrations auto, Studio |
| NextAuth v5 | Clerk | Open-source, intégration Next.js native |
| Rate limit mémoire | Upstash | Zéro dépendance externe en démo |
| Google OAuth conditionnel | Toujours activé | Évite `invalid_client` si clés absentes |
