# Arty

Site web Arty basé sur Nuxt (Nuxt 4) + Nuxt UI, avec internationalisation (i18n) et une couche serveur (API) utilisant Prisma/PostgreSQL.

## Structure du repo

- `arty/` : application Nuxt
	- `app/` : pages, layouts, composants, assets
	- `server/api/` : endpoints API (Nuxt server routes)
	- `i18n/locales/` : traductions
	- `prisma/` : schéma Prisma + migrations

## Prérequis

- Node.js 20+
- pnpm 10+

## Installation

```bash
cd arty
pnpm install
```

## Lancer en développement

```bash
cd arty
pnpm dev
```

## Lancer via Docker (PostgreSQL inclus)

```bash
cd arty
docker compose up --build
```

- App : http://localhost:3000
- Adminer : http://localhost:8080

## Base de données (Prisma)

Variables attendues dans `arty/.env` :

- `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`
- `DATABASE_URL`

Exemples de commandes utiles :

```bash
cd arty
pnpm prisma migrate dev
pnpm prisma studio
```

## Qualité / Build

```bash
cd arty
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
```

## UI Components (Atomic Design)

Les composants UI sont organisés selon une approche “atomic design” :

- `arty/app/components/atoms/` : primitives (Button, inputs, etc.)
- `arty/app/components/molecules/` : assemblages simples (cards, rows, etc.)
- `arty/app/components/organisms/` : sections plus larges (footer, hero, sections, etc.)

Objectif : garder des noms stables (`Button`, `EventCard`, etc.) et limiter les doublons.