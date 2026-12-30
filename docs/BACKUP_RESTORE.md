# Sauvegardes et restauration

Archives chiffrées (age) dans `/opt/backups/beaverdatagroup/beaverdatagroup/` : base complète, `.env`, version en service, empreintes SHA-256. Chaque archive est déchiffrée et contrôlée dès sa création. Il n'existe pas de média téléversé : les visuels sont dans Git.

| Quand | Quoi | Conservation |
|---|---|---|
| Chaque nuit vers 01:30 | `quotidien` | 14 |
| Dimanche | `hebdo` | 8 |
| Avant déploiement, retour arrière, restauration | `avant-…` | 10 |
| Dimanche vers 02:00 | Essai de restauration dans un conteneur jetable | journal systemd |

**Copiez `secrets/backup.agekey` hors du serveur** (gestionnaire de mots de passe). Sans elle, les archives sont illisibles si le serveur est perdu.

```
scripts/backup.sh manuel                                                   # sauvegarder maintenant
scripts/restore.sh --test                                                  # essayer la dernière archive, sans risque
scripts/restore.sh <archive.tar.age> --oui-remplacer-beaverdatagroup       # REMPLACER la base de production
journalctl -u beaverdatagroup-backup -u beaverdatagroup-restore-test -n 50
```
La restauration sauvegarde d'abord l'état actuel et s'exécute en une transaction : en cas d'erreur, la base reste inchangée.

## Serveur perdu
Installer selon [DEPLOYMENT.md](DEPLOYMENT.md), déposer la clé dans `secrets/backup.agekey` et l'archive sur le serveur, reprendre le `.env` de l'archive (`age -d -i secrets/backup.agekey archive.tar.age | tar -xO ./env > .env`) avant `scripts/deploy.sh`, puis restaurer. Garder l'ancien `BETTER_AUTH_SECRET`, sinon la double authentification est à refaire.

## Copie hors du serveur (Cloudflare R2)
Prête, **non configurée** : elle demande un bucket et un jeton propres à ce site.
1. Créer un bucket (ex. `beaverdatagroup-sauvegardes`) et un jeton R2 limité à ce bucket (lecture et écriture).
2. Écrire `secrets/rclone.conf` (600) :
   ```
   [r2]
   type = s3
   provider = Cloudflare
   access_key_id = …
   secret_access_key = …
   endpoint = https://<compte>.r2.cloudflarestorage.com
   no_check_bucket = true
   ```
3. Dans `.env` : `OFFSITE_REMOTE=r2:beaverdatagroup-sauvegardes/prod`.
4. `scripts/backup-offsite.sh` puis `scripts/backup-offsite.sh --verifier`. L'envoi suit ensuite chaque sauvegarde nocturne ; les copies de plus de 90 jours sont supprimées, sur ce chemin seulement.
