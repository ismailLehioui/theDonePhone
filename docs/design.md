# Design : tokens CSS

Les couleurs, rayons et ombres du site sont définis à **un seul endroit** : `client/src/styles/theme.ts`.
Pour changer l'apparence du site, on modifie la valeur d'un token, pas les fichiers des composants.

## Comment ça marche ?
| Où | Utilisation |
|---|---|
| `client/src/styles/theme.ts` | source unique des valeurs |
| `client/src/app/layout.tsx` | injecte les valeurs dans `:root` sous forme de variables CSS (`tokensCss`) |
| `*.module.css`, `globals.css`, styles inline | lisent les variables : `var(--color-primary)` |
| JavaScript (thème Ant Design, graphiques) | importe `colors` / `radius` depuis `theme.ts` |

Le nom CSS est déduit de la clé : `colors.primaryHover` → `--color-primary-hover`, `radius.md` → `--radius-md`.

Ant Design : un seul thème, `client/src/styles/antdTheme.ts`, appliqué au site public et aux dashboards par `Providers.tsx`.

## Changer la marque
| Élément | Fichier |
|---|---|
| Couleurs, rayons, ombres | `client/src/styles/theme.ts` |
| Nom, téléphone, WhatsApp, ville, réseaux sociaux | `client/src/constants/brand.ts` |
| Adresse complète et carte Google Maps | `client/src/constants/store.ts` |
| Logo (PNG carré, fond transparent) | `client/src/assets/brand/logo.png` |
| Favicon | `client/src/app/favicon.ico` |

Garder un contraste d'au moins 4,5:1 : texte noir sur `primary`, et `primaryText` (pas `primary`) pour du texte sur fond clair.
Ne pas renommer la clé `donetech-shop` (localStorage) : les clients perdraient leur panier.

## Couleurs
| Token | Valeur | Usage |
|---|---|---|
| `--color-primary` | `#f08000` | accent orange : badges, surlignages |
| `--color-primary-hover` | `#ff9a2e` | survol de l'accent |
| `--color-primary-active` | `#d96a00` | accent appuyé / plus foncé |
| `--color-primary-text` | `#a34700` | orange lisible sur fond clair (liens, libellés) |
| `--color-primary-text-hover` | `#c95f00` | survol des liens (Ant Design) |
| `--color-primary-text-strong` | `#7a3500` | orange foncé |
| `--color-primary-soft` | `#ffe9d1` | fond orange clair |
| `--color-primary-softer` | `#fff7ed` | fond orange très clair, survol de ligne |
| `--color-primary-light` | `#ffd2a3` | remplissage orange clair, badges |
| `--color-primary-border` | `#e5a566` | bordure orange |
| `--color-text` | `#171717` | texte principal, boutons noirs |
| `--color-text-strong` | `#111111` | noir le plus profond |
| `--color-text-secondary` | `#4a4740` | texte secondaire |
| `--color-text-muted` | `#6b685f` | texte atténué |
| `--color-text-subtle` | `#8a8780` | aides, légendes, icônes |
| `--color-on-dark` | `#ffffff` | texte sur fond sombre |
| `--color-surface` | `#ffffff` | cartes, panneaux, champs |
| `--color-bg` | `#fbf7f1` | fond de page |
| `--color-bg-alt` | `#f6f0e7` | fond alternatif, survol |
| `--color-table-header-bg` | `#fcf8f3` | en-tête de tableau (Ant Design) |
| `--color-border` | `#e4e0d7` | bordure par défaut |
| `--color-border-soft` | `#ece8de` | bordure légère |
| `--color-border-subtle` | `#efede6` | bordure très légère, séparateurs |
| `--color-border-neutral` | `#d9d9d9` | bordure grise des champs |
| `--color-divider` | `#eeeeee` | séparateur gris neutre |
| `--color-header-bg` | `rgba(255, 255, 255, 0.97)` | fond du header |
| `--color-footer-bg` | `#f8f1e7` | fond du footer |
| `--color-success` | `#2f7d4b` | succès |
| `--color-success-border` | `#b7eb8f` | bordure succès |
| `--color-error` | `#d6332a` | erreur, action destructive |
| `--color-error-soft` | `#fff5f4` | fond d'erreur |
| `--color-error-border` | `#f3c2c2` | bordure d'erreur |
| `--color-warning` | `#c77700` | avertissement |
| `--color-info` | `#1d3557` | info, accent bleu foncé |
| `--color-danger` | `#c83341` | rouge fort (carte d'alerte du dashboard) |
| `--color-danger-light` | `#e95a64` | rouge clair (début de dégradé) |
| `--color-banner-bg` | `#2b2420` | fond sombre des bannières de section |

## Rayons et ombres
| Token | Valeur |
|---|---|
| `--radius-sm` / `--radius-md` / `--radius-lg` / `--radius-xl` / `--radius-pill` | 8px / 10px / 14px / 18px / 999px |
| `--shadow-sm` | `0 1px 6px rgb(0 0 0 / 10%)` |
| `--shadow-md` | `0 2px 10px rgb(0 0 0 / 12%)` |
| `--focus-ring` | `0 0 0 3px rgb(23 23 23 / 8%)` |

## Règles
- Transparence : `rgb(var(--color-primary-rgb) / 20%)`. Existe pour `primary`, `primary-text`, `text` et `surface`.
- Dans un nouveau style, utiliser `var(--token)` ; ne pas écrire de couleur en dur si un token convient.
- Nommer un nouveau token par son **rôle** (`--color-…-bg`), jamais par sa couleur (`--gold`).
- Ajouter le token dans `theme.ts` uniquement ; la variable CSS est créée automatiquement.

## Encore en dur (volontairement)
Les nuances proches d'un token ont été fusionnées dans ce token (écart de teinte faible, peu visible) pour garder une seule palette.
Aucune couleur hexadécimale ne reste en dur dans les `*.module.css`. Reste en dur :
- `client/src/styles/bootstrap-subset.css` : extrait de Bootstrap, non modifié.
