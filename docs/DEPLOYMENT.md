# Déploiement

Répertoire : `/opt/beaverdatagroup`. Toutes les commandes se lancent depuis ce répertoire, en root.

## Déployer une nouvelle version
```
git switch main && git pull --ff-only
scripts/deploy.sh
```
Le script exige un dépôt propre, un commit de `main` et une CI verte. Il construit les images, sauvegarde la base, migre, démarre, contrôle, et revient à la version précédente en cas d'échec.

## Exploiter
| Besoin | Commande |
|---|---|
| État | `scripts/compose.sh ps` puis `scripts/healthcheck.sh` |
| Journaux | `scripts/compose.sh logs -f --tail 100 beaverdatagroup-api` (ou `-web`, `-db`) |
| Version en service | `cat runtime/beaverdatagroup.release` |
| Retour arrière | `scripts/rollback.sh` (ou `scripts/rollback.sh <étiquette>`) |
| Redémarrer un service | `scripts/compose.sh restart beaverdatagroup-api` |

Le retour arrière change les images, pas la base. Si une migration doit être défaite, restaurez la sauvegarde `avant-deploiement` ([BACKUP_RESTORE.md](BACKUP_RESTORE.md)).

## Première installation
```
git clone https://github.com/redaboutaa-sketch/BeaverDataGroup.git /opt/beaverdatagroup && cd /opt/beaverdatagroup
scripts/init-env.sh        # .env (600), secrets aléatoires
scripts/deploy.sh
scripts/admin.sh init      # super_admin, identifiants dans ACCES.txt (600)
cp deploy/systemd/* /etc/systemd/system/ && systemctl daemon-reload
systemctl enable --now beaverdatagroup-backup.timer beaverdatagroup-restore-test.timer
```
Prérequis : Docker, `age`, `gh` connecté, réseau `traefik-public`, résolveur Traefik `letsencrypt`.

## Domaine
`A beaverdatagroup.fr` vers le VPS, `CNAME www` vers l'apex. Traefik obtient et renouvelle les deux certificats. HTTP vers HTTPS est global au Traefik du serveur ; www vers l'apex est déclaré dans `docker-compose.prod.yml`.

## Messagerie
1. Dans Hostinger (hPanel > E-mails), créer la boîte `contact@beaverdatagroup.fr`.
2. Remplacer les enregistrements actuels, qui interdisent tout e-mail (`MX 0 .`, `v=spf1 -all`), par les MX, SPF et DKIM affichés par Hostinger.
3. `scripts/set-smtp.sh` : saisie masquée du mot de passe, relance de l'API et test de connexion.

Sans messagerie, les demandes sont enregistrées ; l'historique de chaque prospect indique que l'e-mail n'est pas parti.

## Pile de validation
Séparée de la production, sur 127.0.0.1:18700, e-mails captés sur 127.0.0.1:18701.
```
export BDG_STACK=beaverdatagroup-val
scripts/init-env.sh && scripts/deploy.sh && scripts/admin.sh init admin-test@example.com
pnpm run test:e2e
scripts/compose.sh down -v && rm runtime/beaverdatagroup-val.*      # tout effacer (validation seulement)
```
La suite d'administration part d'un compte neuf : recréer la pile avant de la relancer.
