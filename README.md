# Beaver Data Group : site institutionnel et commercial

Production : https://beaverdatagroup.fr (VPS, Docker, Traefik). Site en français : 9 offres, 6 technologies, 8 secteurs, 18 cas d'usage, 12 articles, innovation, diagnostic Data & IA avec rapport PDF, contact, administration.

| Élément | Emplacement |
|---|---|
| Site React/Vite/Tailwind et `/admin` | `artifacts/beaver-data-group` |
| Serveur web (rendu serveur, sitemap, robots, llms.txt, en-têtes) | `artifacts/beaver-data-group/server` |
| API Express (contenus, prospects, diagnostic, PDF, e-mails, comptes) | `artifacts/api-server` |
| Schéma et migrations PostgreSQL (Drizzle) | `lib/db` |
| Contenus initiaux | `lib/content` |
| Contrat OpenAPI, dont sont générés les clients | `lib/api-spec` |
| Exploitation | `scripts`, `deploy/systemd`, `docker-compose*.yml` |

## Développer
Node 24, pnpm (version fixée par `packageManager`), PostgreSQL 17.
```
corepack enable && pnpm install
export DATABASE_URL=postgres://… BETTER_AUTH_SECRET=$(openssl rand -hex 32) PUBLIC_URL=http://localhost:5173
pnpm --filter @workspace/api-server run build && node artifacts/api-server/dist/migrate.mjs
PORT=8080 pnpm --filter @workspace/api-server run start
pnpm --filter @workspace/beaver-data-group run dev
```
Contrôles : `pnpm run typecheck`, `pnpm run lint`, `pnpm test`, `pnpm run test:e2e` (pile de validation, voir [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)).

## Documentation
[Architecture](docs/ARCHITECTURE.md) · [Déploiement](docs/DEPLOYMENT.md) · [Sécurité](docs/SECURITY.md) · [Sauvegardes](docs/BACKUP_RESTORE.md) · [Administration](docs/ADMIN_GUIDE.md) · [SEO](docs/SEO_REPORT.md) · [Recette](docs/PRODUCTION_REPORT.md) · [À faire](docs/TODO.md)
