# Guide d'administration

## Première connexion
1. Sur le serveur : `cat /opt/beaverdatagroup/ACCES.txt`.
2. Ouvrir https://beaverdatagroup.fr/connexion et se connecter ; le changement du mot de passe est demandé.
3. **Mon compte** : activer la double authentification et ranger les codes de récupération.
4. Supprimer le fichier : `rm /opt/beaverdatagroup/ACCES.txt`.

## Menus
- **Tableau de bord** : prospects, diagnostics, répartitions.
- **Prospects** : filtres, statut, responsable, notes, historique (dont l'état des e-mails), export CSV, suppression.
- **Contenus** : brouillon ou publié. Un partenaire « confirmé » ou « certifié » exige une référence documentaire.
- **Paramètres** : coordonnées, identité légale, LinkedIn, rendez-vous, photo, conservation, test SMTP (n'envoie rien).
- **Utilisateurs** (super_admin) : créer un compte, changer un rôle, réinitialiser, supprimer. Le mot de passe temporaire s'affiche une seule fois.
- **Journal** (super_admin) : connexions et actions sensibles.

Rôles : voir [SECURITY.md](SECURITY.md). Les visuels se renseignent par adresse d'image. Les textes de l'accueil et de la navigation sont dans le code.

## Accès perdu
```
scripts/admin.sh list
scripts/admin.sh reset <adresse>          # nouveau mot de passe temporaire dans ACCES.txt
scripts/admin.sh disable-2fa <adresse>    # téléphone et codes de récupération perdus
```
