# 🎨 DESIGN SYSTEM — E-commerce Manga

> Référence visuelle complète. Claude consulte ce fichier avant tout travail UI.

## Direction Stylistique
**Mot-clé** : brutaliste moderne
**Ton** : Bold, décomplexé, énergique — comme la double page d'un shonen en climax
**Le hook mémorable** : Typographie ultra-massive qui "casse" la mise en page, bordures noires épaisses façon cases de manga, accents rouge vif tranchants sur fond noir profond

## Palette de Couleurs
```css
:root {
  --color-primary:    #FF2D2D;   /* Rouge manga — CTA, accents, urgence */
  --color-secondary:  #FFE500;   /* Jaune shonen — highlights, badges, énergie */
  --color-bg:         #0A0A0A;   /* Noir profond — fond principal */
  --color-surface:    #1A1A1A;   /* Gris charbon — cartes, surfaces élevées */
  --color-surface-2:  #2A2A2A;   /* Gris moyen — inputs, bordures subtiles */
  --color-text:       #F5F0E8;   /* Blanc cassé chaud — texte principal */
  --color-text-muted: #888880;   /* Gris chaud — texte secondaire, méta */
  --color-border:     #F5F0E8;   /* Blanc cassé — bordures brutales épaisses */
  --color-accent:     #FF2D2D;   /* Alias rouge pour les accents */
}
```

## Typographie
- **Display / Titres** : `Bebas Neue` — ultra-condensé, massif, impactant — [Google Fonts](https://fonts.google.com/specimen/Bebas+Neue)
- **Sous-titres / Labels** : `Space Grotesk` — technique, lisible — [Google Fonts](https://fonts.google.com/specimen/Space+Grotesk)
- **Body** : `IBM Plex Mono` — mono cru, clin d'œil aux dialogues de manga — [Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Mono)

```css
:root {
  --font-display: 'Bebas Neue', sans-serif;
  --font-ui:      'Space Grotesk', sans-serif;
  --font-body:    'IBM Plex Mono', monospace;

  --text-xs:   0.75rem;    /* 12px */
  --text-sm:   0.875rem;   /* 14px */
  --text-base: 1rem;       /* 16px */
  --text-lg:   1.25rem;    /* 20px */
  --text-xl:   1.5rem;     /* 24px */
  --text-2xl:  2rem;       /* 32px */
  --text-3xl:  3rem;       /* 48px */
  --text-hero: clamp(5rem, 12vw, 10rem);  /* Titre Hero — MASSIF */
}
```

## Espacement & Layout
```css
:root {
  --space-1:  0.25rem;   /* 4px */
  --space-2:  0.5rem;    /* 8px */
  --space-4:  1rem;      /* 16px */
  --space-6:  1.5rem;    /* 24px */
  --space-8:  2rem;      /* 32px */
  --space-12: 3rem;      /* 48px */
  --space-16: 4rem;      /* 64px */
  --space-24: 6rem;      /* 96px */
  --space-32: 8rem;      /* 128px */

  --radius-sm: 0px;      /* PAS de border-radius — brutaliste */
  --radius-md: 0px;
  --radius-lg: 0px;

  --border-brutal: 3px solid var(--color-border);   /* Bordure épaisse */
  --border-accent: 3px solid var(--color-primary);  /* Bordure rouge */

  --max-width: 1400px;
  --shadow-brutal: 6px 6px 0px var(--color-border);     /* Ombre décalée */
  --shadow-accent: 6px 6px 0px var(--color-primary);    /* Ombre rouge */
}
```

## Composants Créés
| Composant | Fichier | Description |
|-----------|---------|-------------|
| — | — | En attente de création |

## Animations & Motion
- **Durée courte** : 100ms (micro-interactions snap)
- **Durée moyenne** : 200ms (transitions brutales, sans douceur excessive)
- **Durée longue** : 400ms (révélations au scroll)
- **Easing** : `steps(1)` pour les effets "case de manga" / `ease-out` pour les slides
- **Hover cartes** : translateY(-4px) + ombre décalée amplifiée — effet "case qui saute"
- **CTA** : translateX(3px) translateY(3px) + ombre réduite au hover (effet pressé)

## Ce qui est INTERDIT dans ce projet
- ❌ border-radius > 0px (sauf exceptions explicites notées)
- ❌ Dégradés pastel ou violet/rose
- ❌ Fonts Inter, Roboto, Arial
- ❌ Fond blanc (#ffffff) en arrière-plan principal
- ❌ Ombres floues classiques (box-shadow avec blur > 0)
- ❌ Animations "bouncy" ou spring — tout doit être net et tranchant
