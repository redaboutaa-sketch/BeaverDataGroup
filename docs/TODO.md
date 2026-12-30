# À faire

## Par le propriétaire
1. **Messagerie** : créer `contact@beaverdatagroup.fr` chez Hostinger, remplacer le MX nul et le SPF `-all`, ajouter le DKIM, puis `scripts/set-smtp.sh`. Aucun e-mail ne part d'ici là.
2. **Identité légale** (obligatoire en France), dans Paramètres : dénomination, forme juridique, capital, SIREN/RCS, TVA, siège, directeur de publication, contact. Vérifier l'entité Hostinger sur une facture. Faire relire les pages légales.
3. **Première connexion** : changer le mot de passe, activer la double authentification, supprimer `ACCES.txt`.
4. **Clé de sauvegarde** : copier `secrets/backup.agekey` hors du serveur.
5. **Copie R2** : bucket et jeton dédiés ([BACKUP_RESTORE.md](BACKUP_RESTORE.md)).
6. **Base Replit** : si des prospects ou des contenus y ont été saisis, fournir un export `pg_dump`. Sans accès, seuls les contenus versionnés ont été repris.
7. **Contenu** : confirmer que les chiffres du parcours du fondateur sont publiables ; fournir photo, LinkedIn et lien de rendez-vous.
8. **Référencement** : Google Search Console et Bing (validation DNS) ; accord éventuel pour le suivi de positions payant.
9. **Replit** : ne pas republier `main` ; arrêter l'ancienne version quand vous le jugerez utile.

## Technique, facultatif
- Pages dédiées SAP Datasphere, SAP BW et SAP Business Data Cloud, aujourd'hui traitées dans l'offre SAP, la page technologie SAP et un article.
- Téléversement d'images dans l'administration ; externalisation des libellés (anglais, arabe).
- Surveillance externe de `/api/health`.
