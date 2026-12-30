# Recette (30/12/2026)

## Réussi
- TypeScript strict, lint, build de production (client et serveur).
- 3 tests unitaires : score du diagnostic, injection CSV, règles de validation.
- API : santé ; création d'un prospect et détection du doublon ; champ piège ; limitation de débit (429) ; refus sans authentification (401/403) ; diagnostic et PDF ; validation (400) ; 404.
- Exploration des 73 pages et de leurs liens ; métadonnées, sitemap, JSON-LD ; redirection www ; Lighthouse (SEO_REPORT.md).
- Captures : accueil (1440 et 390 px), offre SAP, diagnostic, contact, connexion.
- Données fictives supprimées après les tests. Aucun e-mail envoyé.

## Non réalisé
- Tests en navigateur avec interactions (« App testing » désactivé pour la session). La suite Playwright `e2e/` est écrite (liste de 34 tests) mais **jamais exécutée** ; ses sélecteurs peuvent demander des ajustements. Lancer `pnpm exec playwright install chromium && pnpm run test:e2e`, hors production.
- Administration connectée (écrans, export, modification de contenus) : compile, non vérifiée à l'écran.
- Saisie réelle des formulaires, démonstrateurs, filtres, menus.
- Largeurs 360, 430, 768, 1024, 1920 px ; navigation clavier manuelle ; lecteur d'écran.
- Envoi SMTP, Docker, déploiement et redéploiement.
