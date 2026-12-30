# Recette

Mise en production le 30/12/2026, version `a8f50a8f797e` (PR 1 et 2). Verdict : **GO production avec réserves** (messagerie, identité légale, copie hors serveur : voir [TODO.md](TODO.md)).

## Constaté en production
- DNS, HTTPS, certificats Let's Encrypt (apex et www, renouvellement par Traefik), HTTP vers HTTPS et www vers l'apex avec chemin et paramètres conservés.
- 73 URL du sitemap en 200, avec H1 et indexables ; audit du kit SEO sans anomalie.
- Connexion d'un compte fictif : cookie `__Secure-`, `HttpOnly`, `SameSite=Strict` ; données refusées avant changement du mot de passe ; routes d'administration en 401 sans session ; origine étrangère refusée.
- Contact et diagnostic fictifs enregistrés, puis supprimés. État « non envoyé (messagerie non configurée) » inscrit dans l'historique.
- Sauvegarde, essai de restauration par systemd, déploiement, retour arrière puis retour à la dernière version.
- Base : 13 tables, 1 migration, 84 contenus (9 offres, 6 technologies, 8 secteurs, 18 cas d'usage, 12 articles, 8 pages, 3 innovation, 20 technologies partenaires).
- 76 noms de domaine d'autres applications : mêmes réponses avant et après.

## Lighthouse 12, mobile simulé, production, 30/12/2026
| Page | Perf. | Access. | Bonnes pratiques | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Accueil | 94 | 100 | 100 | 100 | 2,4 s | 0 |
| Offre SAP | 90 | 100 | 100 | 100 | 2,7 s | 0,025 |
| Article RAG | 87 | 100 | 100 | 100 | 2,1 s | 0 |
| Contact | 95 | 100 | 100 | 100 | 2,1 s | 0 |

Une mesure par page, sur le serveur lui-même et sous charge : la performance varie de quelques points. L'article est sous l'objectif de 90.

## Non vérifié
Envoi par la messagerie Hostinger (boîte inexistante), copie R2 (non configurée), 2FA en production (testée en validation), lecteur d'écran, navigateurs autres que Chromium.

## Tests automatisés (CI et pile de validation)
| Domaine | Couverture |
|---|---|
| Unitaires (5) | Score du diagnostic, export CSV, règles de validation, Argon2id, modèles d'e-mails |
| Pages (56) | 28 pages en ordinateur et en mobile : un H1, aucune erreur de console, aucun débordement |
| Mobile (6) | Menu, accueil de 360 à 1920 px |
| Public (12) | Méga-menu (souris, clavier, défilement), filtres, contact et e-mails, diagnostic et PDF, limites de débit, SEO des 73 URL, en-têtes, absence de tiers |
| Administration (8) | Routes fermées, inscription impossible, blocage après 10 échecs, mot de passe temporaire, 2FA et codes de récupération, comptes, contenus, prospects, CSV, journal, rôle éditeur, mot de passe oublié |
| Exploitation | Migrations, redémarrage sans perte, sauvegarde, essai isolé, restauration complète |
