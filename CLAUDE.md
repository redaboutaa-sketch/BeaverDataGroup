# Beaver Data Group : consignes pour les agents

- Dépôt **public** : aucun secret, aucune donnée personnelle, aucun nom de client. Secrets dans `.env`, `ACCES.txt`, `secrets/`, `runtime/` (ignorés par Git et par Docker). Ne jamais les afficher.
- Ne jamais modifier `main` directement : branche, PR, CI verte, fusion, puis `scripts/deploy.sh`.
- VPS partagé avec d'autres applications : pas de `docker system prune`, `volume prune`, redémarrage de Docker ou du serveur, ni changement global de Traefik. Constructions l'une après l'autre (`scripts/build.sh`).
- Toujours passer par `scripts/compose.sh`, jamais `docker compose` seul. `BDG_STACK=beaverdatagroup-val` vise la pile de validation ; sans elle, c'est la **production**.
- Tests navigateur contre la pile de validation seulement : ils créent des prospects et des comptes.
- Schéma : modifier `lib/db/src/schema`, puis `pnpm --filter @workspace/db run generate`. Migrations additives, compatibles avec la version précédente (retour arrière). Jamais de `push` en production.
- API : modifier `lib/api-spec/openapi.yaml`, puis `pnpm --filter @workspace/api-spec run codegen`.
- `lib/content` : un nouvel élément est inséré une seule fois, au démarrage de l'API. Modifier un élément déjà inséré n'a aucun effet en production : passer par l'administration.
- Contenu : pas de certification, partenariat, référence client ou témoignage inventés. Microsoft, SAP et Databricks sont des technologies maîtrisées. Les chiffres du fondateur relèvent de son parcours personnel.
- Ne pas toucher aux enregistrements MX, SPF, DKIM, DMARC. Aucune requête DataForSEO payante sans accord.
- `.replit`, `artifact.toml` et `artifacts/mockup-sandbox` sont des vestiges conservés, hors de la construction.
