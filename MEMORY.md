# 🧠 MEMORY — E-commerce Manga

> Fichier de contexte principal. Claude lit ce fichier EN PREMIER à chaque session.

## Vision du Projet
Site e-commerce **démo** dédié à la vente de mangas en ligne, développé par **Arcane Concept Dev**.
Interface brutaliste moderne — typographie massive, grille cassée, identité visuelle forte cohérente avec l'univers manga.

> ⚠️ **Version démo** : seules les coordonnées de création de compte sont stockées.
> Pas de paiement réel, pas d'achat réel, pas d'envoi d'emails réel.

## Utilisateurs Cibles
Fans de manga de tout âge souhaitant acheter des volumes, découvrir de nouvelles séries et gérer leurs commandes. Ambiance bold et décomplexée, pas un site "corporatif".

## Stack Technique
- **Framework** : Next.js 16.2.4 (App Router) — installé via create-next-app
- **Style** : Tailwind CSS 4 — config via `@theme` dans globals.css (pas de tailwind.config.js)
- **Base de données** : Prisma + SQLite (dev) — `prisma/dev.db` (opérationnel ✅)
- **Auth** : NextAuth.js v5 — credentials ✅, Google OAuth conditionnel (si GOOGLE_CLIENT_ID défini)
- **Paiement** : Stripe — clés de test à renseigner dans `.env.local`
- **Emails** : SMTP Ionos — `contact@arcane-concept-dev.ch` (démo)
- **État client** : Zustand + persist (`cartStore` opérationnel ✅)
- **Déploiement** : Vercel (prévu)

## Skills Actifs
- ✅ frontend-design → `.claude/skills/frontend-design/SKILL.md`

## Décisions Importantes
| Date | Décision | Raison |
|------|----------|--------|
| 2026-04-26 | Next.js 16 App Router | SSR/SSG natif, performances optimales pour catalogue |
| 2026-04-26 | Direction brutaliste moderne | Identité forte, mémorable, cohérente avec l'univers manga shonen |
| 2026-04-26 | Palette Noir/Blanc cassé/Rouge/Jaune | Couleurs iconiques du manga shonen (Naruto, One Piece, DB) |
| 2026-04-27 | Google OAuth conditionnel | Évite l'erreur `invalid_client` si les clés ne sont pas renseignées |
| 2026-04-27 | Rate limit en mémoire | Pas de Redis requis en démo (100 req/min par IP) |

## Contraintes Connues
- Tailwind CSS uniquement (pas de CSS Modules ni styled-components)
- Fichier unique par composant, CSS intégré via tokens
- Respecter la direction brutaliste — pas de border-radius excessif, pas de dégradés pastel
- SQLite : pas de `mode: "insensitive"` dans Prisma (spécifique PostgreSQL)
- `promoPrice` retourné `null` par la DB (pas `undefined`) → toujours tester `!= null`

## Patterns à Connaître
- **`flattenManga()`** : L'API retourne `genres[].genre.name`, MangaCard attend `genres[].name` → toujours transformer
- **RawManga type** : `Omit<Manga, "genres"|"authors"> & { genres: nested[], authors: nested[] }` — pas d'intersection directe
- **`next/image`** : MangaCard utilise `<Image fill />` si `manga.coverImage` est défini, sinon fallback initiales colorées

## Journal de Session
### 2026-04-26 — Session 1
- ✅ Initialisation du projet
- ✅ Création des 4 fichiers mémoire
- ✅ Installation du skill frontend-design
- ✅ Scaffolding Next.js 16 + Tailwind 4 — structure complète créée
- ✅ Sprint 1 terminé : page d'accueil complète (Hero, Marquee, NewReleases, GenreShowcase, CTA)
- ✅ Composants : Header, Footer, 4 sections home créées

### 2026-04-26 — Session 2
- ✅ BUG FIX : `"use client"` ajouté sur compte/page.tsx + compte/commandes/page.tsx
- ✅ `package.json` complété : zustand, zod, prisma, next-auth, stripe, resend, bcryptjs
- ✅ **Backend complet créé** :
  - `prisma/schema.prisma` — 14 modèles
  - `prisma/seed.ts` — 8 mangas, 8 auteurs, 7 éditeurs, 12 genres
  - `src/lib/db.ts` — Prisma client singleton
  - `src/lib/auth.ts` — NextAuth v5
  - `src/lib/validations.ts` — schémas Zod
- ✅ **API Routes** : mangas, genres, auteurs, editeurs, recherche, panier, commandes, wishlist, newsletter, checkout, webhook Stripe, register, forgot-password, reset-password
- ✅ **Middleware** : protection /compte/** + /checkout/** + /admin/**
- ✅ **SEO** : sitemap.ts dynamique, robots.ts, OpenGraph global, layouts metadata par section

### 2026-04-27 — Session 3
- ✅ `compte/page.tsx` — connecté aux vraies API, plus de mock data
- ✅ TypeScript 0 erreur
- ✅ Livraison offerte : seuil 35€ cohérent dans panier + checkout + API

### 2026-04-27 — Session 4
- ✅ **Admin panel** : dashboard, commandes, utilisateurs, catalogue + API admin
- ✅ `catalogue/page.tsx` → API réelle (`/api/mangas`, `/api/genres`, `/api/editeurs`)
- ✅ `manga/[slug]/page.tsx` → API réelle (flattenManga pattern)
- ✅ MangaCard : `promoPrice != null` fixé
- ✅ Admin : suppression utilisateur (avec guards rôle/self)
- ✅ Admin : création produit (image upload, numéro de tome)
- ✅ Admin : modification produit (`/admin/catalogue/[id]/modifier`)
- ✅ API upload : `POST /api/admin/upload` → `public/covers/`

### 2026-04-27 — Session 5 (Audit white-hat + corrections RGPD/SEO/sécurité)
- ✅ **RGPD #1** — Bandeau cookies `CookieBanner.tsx` (localStorage, accept/refuse, lien politique)
- ✅ **SEO #2** — `manga/[slug]/layout.tsx` : Prisma réel + JSON-LD ProductSchema + BreadcrumbList
- ✅ **Sécurité #3** — `next.config.ts` : X-Frame-Options, CSP, HSTS (prod), X-Content-Type-Options, Referrer-Policy, `poweredByHeader:false`, `compress:true`, images AVIF/WebP
- ✅ **SEO #4** — `opengraph-image.tsx` dynamique (edge runtime)
- ✅ **Perf #5** — Rate limit en mémoire (`src/lib/rateLimit.ts`) sur `/api/mangas` (120 req/min)
- ✅ **Perf #6** — `next/image` dans MangaCard (`<Image fill />` si coverImage)
- ✅ **RGPD #7** — Lien désabonnement newsletter : `GET /api/newsletter/unsubscribe?email=&token=`
- ✅ **UX #8** — Formulaire d'avis (étoiles + commentaire) sur fiche manga, connecté à `/api/mangas/[slug]/avis`
- ✅ **A11y #9** — `aria-label`, `aria-expanded`, `aria-controls` sur Header (burger, search) et FAQ (accordéon)
- ✅ **SEO #10** — `alternates.canonical: "/catalogue"` dans `catalogue/layout.tsx`
- ✅ **FIX Google OAuth** — provider conditionnel (si GOOGLE_CLIENT_ID non défini → pas de provider Google → plus d'erreur 401)
