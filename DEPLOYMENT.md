# Déploiement

## Replit (Publishing, Autoscale)
1. Ajouter les Secrets : `ADMIN_EMAIL` (obligatoire pour administrer), puis `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `CONTACT_EMAIL` si l'envoi d'e-mails est souhaité. Les clés Clerk sont déjà gérées.
2. Cliquer sur **Publish**. Le schéma de base est appliqué à la base de production, distincte de celle de développement ; les contenus initiaux sont insérés au premier démarrage de l'API. Les prospects et modifications faites en préproduction ne sont pas copiés.
3. Vérifier sur l'URL publiée : `/api/health`, une page d'offre (afficher le code source : le texte doit y figurer, preuve du rendu serveur), `/sitemap.xml`, `/contact`, `/admin`.
4. Relier le domaine : voir DNS_CONFIGURATION.md.

Surveillance : configurer un moniteur externe sur `/api/health`. Les journaux sont dans le panneau de publication.

## VPS avec Docker et Traefik (non testé : Docker indisponible sur Replit)
1. Copier `.env.example` en `.env` et le remplir. Il faut **votre propre application Clerk** (les clés gérées par Replit ne sont pas transférables).
2. `docker compose up -d --build` (services `db`, `migrate`, `api`, `web`).
3. Traefik doit exposer l'entrypoint `websecure`, le résolveur `letsencrypt` et partager un réseau Docker avec le service `web`. La redirection HTTP vers HTTPS se configure dans Traefik ; la redirection www est gérée par l'application.
4. Exporter la base Replit avec `pg_dump`, puis restaurer avec `psql`. Les comptes Clerk sont à recréer.

## Sauvegarde et restauration
- Base de production Replit : restauration à un instant donné activée par défaut (7 jours). Sauvegardes quotidiennes désactivées par défaut : Database > Production > Settings > Scheduled backups. Restaurer depuis ce même panneau.
- Code : historique Git et checkpoints.
- VPS : `docker compose exec -T db pg_dump -U bdg bdg > bdg.sql` ; restauration dans une base vide avec `docker compose exec -T db psql -U bdg bdg < bdg.sql`.

## Coûts récurrents (documentation Replit consultée le 30/12/2026, à revérifier)
- Autoscale : 2 $ par mois, plus 0,60 $ par million d'unités de calcul et 0,40 $ par million de requêtes.
- PostgreSQL de production : 0,16 $ par heure de calcul, 0,35 $ par Gio et par mois.
- Non compris : abonnement Replit, nom de domaine, messagerie. Aucun abonnement n'a été activé.
