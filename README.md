# Beaver Data Group : site institutionnel et commercial

Site en français : offres, technologies, secteurs, 18 exemples de cas d'usage, 12 articles, innovation, diagnostic Data & IA, contact et administration.

## Architecture
| Élément | Emplacement | Rôle |
|---|---|---|
| Site (React, Vite, Tailwind) | `artifacts/beaver-data-group` | Pages publiques et `/admin` |
| Serveur web de production | `artifacts/beaver-data-group/server` | Rendu serveur, sitemap, robots, llms.txt, redirections, en-têtes de sécurité |
| API (Express) | `artifacts/api-server` (`/api`) | Contenus, prospects, diagnostic, PDF, e-mails, administration |
| Base (PostgreSQL, Drizzle) | `lib/db` | Schéma |
| Contenus initiaux et types | `lib/content` | Insérés une seule fois ; ensuite administrables |
| Contrat d'API | `lib/api-spec/openapi.yaml` | Génère les clients typés |

Next.js (suggéré au cahier des charges) a été remplacé par React/Vite + Express avec rendu serveur.

## Installation (Node 24, pnpm, PostgreSQL)
```
pnpm install
pnpm --filter @workspace/db run push          # DATABASE_URL requis, base de développement
pnpm --filter @workspace/api-server run dev   # PORT requis
pnpm --filter @workspace/beaver-data-group run dev   # PORT et BASE_PATH requis
```
Sur Replit, les services se lancent automatiquement.

## Contrôles
`pnpm run typecheck`, `pnpm run lint`, `pnpm test`, `pnpm run test:e2e` (voir TEST_REPORT.md).

## Multilingue
La table des contenus porte une colonne `locale`. Les libellés d'interface sont encore écrits en français dans le code : ajouter l'anglais ou l'arabe (RTL) demandera de les externaliser. Aucun sélecteur de langue n'est affiché.
