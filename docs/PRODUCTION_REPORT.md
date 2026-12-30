# Recette

La recette de production (commit, mesures, scores) est complétée après la mise en service.

## Tests automatisés (CI et pile de validation)
| Domaine | Couverture |
|---|---|
| Unitaires (5) | Score du diagnostic, export CSV, règles de validation, Argon2id, modèles d'e-mails |
| Pages (48) | 24 pages en ordinateur et en mobile : un H1, aucune erreur de console, aucun débordement |
| Mobile (6) | Menu, accueil de 360 à 1920 px |
| Public (8) | Méga-menu, filtres, contact et e-mails, diagnostic et PDF, limites de débit, SEO des 73 URL, en-têtes, absence de tiers |
| Administration (8) | Routes fermées, inscription impossible, blocage après 10 échecs, mot de passe temporaire, 2FA et codes de récupération, comptes, contenus, prospects, CSV, journal, rôle éditeur, mot de passe oublié |
| Exploitation | Migrations, redémarrage sans perte, sauvegarde, essai isolé, restauration complète |
