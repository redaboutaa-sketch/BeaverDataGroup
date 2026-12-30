# Beaver Data Group

Site français d'un cabinet de conseil Data & IA : contenus administrables, diagnostic de maturité, prospects.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

Voir le tableau d'architecture dans README.md. Contenus initiaux : `lib/content/src/seed` (insérés une fois ; la base fait ensuite foi).

## Architecture decisions

- En production, le service web est un serveur Node (rendu serveur) qui lit l'API sur 127.0.0.1:8080.
- Administration : Clerk, rôles résolus côté serveur, `ADMIN_EMAIL` = propriétaire.
- Aucun fait inventé : partenariats, informations légales et coordonnées restent vides tant que non fournis.

## Product

Voir README.md.

## User preferences

Site en français. Ne jamais inventer clients, témoignages, certifications ou partenariats.

## Gotchas

- Modifier un fichier de `seed/` ne met pas à jour un contenu déjà inséré : passer par l'administration.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
