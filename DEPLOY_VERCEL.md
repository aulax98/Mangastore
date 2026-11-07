# 🚀 Déploiement sur Vercel

> Migration depuis le VPS (PM2 + SQLite) vers Vercel (serverless + PostgreSQL + Blob).
> **État au 2026-11-07** : le site est publié sur **https://mangastore-ten.vercel.app**, sans domaine personnalisé (le sous-domaine `mangastore.arcane-concept-dev.ch` a été supprimé du DNS IONOS et du projet Vercel). MangaStore est arrêté sur le VPS (`pm2 stop`), pas encore supprimé.
> Si un domaine est rattaché plus tard : chez IONOS, un sous-domaine porte des lignes MX/TXT/CNAME de messagerie qui interdisent un CNAME, donc utiliser des enregistrements **A** vers les IP indiquées par Vercel (ex. `216.198.79.1`, `64.29.17.1`), sans ligne AAAA, puis remettre `NEXT_PUBLIC_APP_URL` et redéployer.

## Ce qui a changé dans le code

| Sujet | Avant (VPS) | Maintenant (Vercel) |
|-------|-------------|---------------------|
| Base de données | SQLite `prisma/data/prod.db` | **PostgreSQL** (Neon). Migration unique `20261107000000_init_postgres` |
| Variables DB | `DATABASE_URL` | `DATABASE_URL` (poolée) + `DATABASE_URL_UNPOOLED` (migrations) |
| Recherche | `contains` (insensible à la casse par défaut sous SQLite) | `contains` + `mode: "insensitive"` (sinon « naru » ne trouve plus « Naruto ») |
| Upload couvertures | écriture dans `public/covers/` | **Vercel Blob** (`BLOB_READ_WRITE_TOKEN`), 4 MB max (limite Vercel : 4,5 MB) |
| Cron de nettoyage | à brancher à la main | `vercel.json` → `/api/cron/cleanup` 1×/jour. L'endpoint refuse maintenant tout appel si `CRON_SECRET` est absent (avant : `Bearer undefined` passait) |
| Sitemap | figé au build | régénéré toutes les heures |
| Affichage en iframe | nginx masquait `X-Frame-Options` et autorisait `arcane-concept-dev.ch` | CSP `frame-ancestors 'self' https://arcane-concept-dev.ch` dans `next.config.ts` (`X-Frame-Options` retiré) |
| Région | — | fonctions en `fra1` (Francfort), à placer près de la base |
| Supprimés | `deploy.sh`, `ecosystem.config.js` | sans objet sur Vercel |

Les anciennes images (`public/covers/*`, `public/images/*`) restent servies telles quelles ; seuls les **nouveaux** uploads vont sur Blob.

## Étapes

### 1. Dépôt Git
Le projet n'est pas encore versionné. `git init`, commit, puis push vers GitHub/GitLab/Bitbucket (`.env*` et les dumps sont ignorés par `.gitignore`).

### 2. Projet Vercel
Vercel → *Add New Project* → importer le dépôt. Framework : Next.js (auto-détecté), aucune commande à changer.
**Ne pas lancer le premier déploiement avant l'étape 5** (la base doit exister et contenir les données).

### 3. Base PostgreSQL
Projet → *Storage* → *Create Database* → **Neon**, région **Frankfurt (eu-central-1)**, connecter au projet.
Vérifier ensuite dans *Settings → Environment Variables* :
- `DATABASE_URL` = URL **poolée** (host avec `-pooler`). L'URL fournie par Neon fonctionne telle quelle (testé : 60 requêtes concurrentes, avec et sans `pgbouncer=true`) ;
- `DATABASE_URL_UNPOOLED` = URL directe (sans `-pooler`).

### 4. Blob + variables
- *Storage* → *Create* → **Blob** (accès public), connecter au projet → `BLOB_READ_WRITE_TOKEN` est ajouté tout seul.
- Ajouter les variables de `.env.example` (environnements Production + Preview) :
  `AUTH_SECRET` (**même valeur que sur le VPS**, pour garder les sessions), `STRIPE_*`, `SMTP_*`, `NEXT_PUBLIC_APP_URL` (URL finale, sans slash), `NEXT_PUBLIC_APP_NAME`, `CRON_SECRET` (nouveau : `openssl rand -hex 32`).
- **Ne pas** définir `NEXTAUTH_URL` (ou alors avec le nouveau domaine, jamais l'ancien).
- `NEXT_PUBLIC_*` est figé au build : après modification, redéployer.

### 5. Schéma + données (depuis une machine avec `npm ci` fait)
Prisma exige **les deux** variables pour toute commande (même si seule l'URL directe sert ici) :
```bash
export DATABASE_URL="<url directe Neon>"
export DATABASE_URL_UNPOOLED="<url directe Neon>"   # même valeur

# a) Créer les tables sur Neon
npm run db:deploy

# b) Sur le VPS : exporter la base SQLite (lecture seule)
cd /var/www/mangastore
NODE_PATH="$PWD/node_modules" node /chemin/vers/scripts/migrate/export-sqlite.cjs \
    prisma/data/prod.db  ~/mangastore-dump.json

# c) Rapatrier le dump, puis importer (atomique, refuse une base non vide)
npm run db:import -- mangastore-dump.json

# d) Supprimer le dump partout : il contient hash de mots de passe + clés Stripe
shred -u mangastore-dump.json
```
L'import affiche le nombre de lignes par table (dump vs base) et échoue en cas d'écart.

### 6. Premier déploiement et recette
Déployer, tester sur l'URL `*.vercel.app` : recherche (casse mixte), inscription/connexion, panier, checkout Stripe **en mode test**, e-mail reçu, admin (créer un produit **avec upload d'image**), `/api/health`, `/sitemap.xml`.
Si la recette se fait sur `*.vercel.app`, mettre temporairement `NEXT_PUBLIC_APP_URL` à cette URL (liens Stripe/e-mails), puis la remettre au domaine final avant la bascule.

### 7. Bascule du domaine
1. Prévenir / baisser le TTL DNS quelques heures avant.
2. Mettre le VPS en maintenance (plus de commandes/inscriptions), **ré-exporter** (étape 5b) et **ré-importer avec `--truncate`** (`npm run db:import -- mangastore-dump.json --truncate`) pour ne perdre aucune donnée créée depuis la recette.
   Récupérer aussi les images ajoutées depuis sur le VPS (`/var/www/mangastore/public/covers/`, servi directement par nginx) : celles qui ne sont pas dans le dépôt sont à y ajouter, puis à redéployer, avant de basculer.
3. Vercel → *Settings → Domains* → ajouter `mangastore.arcane-concept-dev.ch` ; Vercel affiche l'enregistrement DNS exact à créer chez votre hébergeur de domaine (CNAME pour un sous-domaine).
4. Remettre `NEXT_PUBLIC_APP_URL` au domaine final et redéployer.
5. **Stripe** : si l'URL du webhook ne change pas (même domaine), rien à faire. Sinon, créer le nouvel endpoint `https://<domaine>/api/webhooks/stripe` — ⚠ le secret `whsec_…` enregistré dans *Admin → Paramètres* (table `settings`) **a priorité** sur la variable d'environnement : il faut le mettre à jour là aussi.

### Retour arrière
Le VPS n'est pas touché : repointer le DNS suffit. Garder le VPS quelques jours après la bascule.

## À savoir
- **Plan Vercel** : le plan *Hobby* est réservé à un usage non commercial et limite les crons à 1×/jour. Pour une vraie boutique : *Pro*.
- **Rate limiting** (`src/lib/rateLimit.ts`) : en mémoire, donc par instance serverless — il freine peu en pratique. Pour un vrai plafond, passer à Upstash Redis.
- `npm run db:reset` supprime **toute** la base pointée par `DATABASE_URL` : ne jamais le lancer avec les variables de production chargées.
- Évolutions du schéma : `prisma migrate dev` en local, puis `npm run db:deploy` contre la base de prod (les migrations ne sont volontairement pas lancées au build, pour qu'une preview ne touche jamais la prod).
