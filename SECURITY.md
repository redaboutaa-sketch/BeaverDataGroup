# Sécurité et données personnelles

## En place
- Authentification Clerk ; rôle vérifié côté serveur à chaque requête (`ADMIN_EMAIL` = propriétaire ; rôles admin, commercial, éditeur). E-mail vérifié obligatoire. Créer un compte ne donne aucun droit. Aucun compte ni mot de passe par défaut.
- Protection CSRF par contrôle d'origine sur les écritures d'administration ; aucun en-tête CORS.
- Validation serveur (Zod), requêtes paramétrées (Drizzle), échappement React, CSP, HSTS et en-têtes de sécurité en production.
- Formulaires : champ piège, durée minimale, limitation de débit (en mémoire, par instance), détection des doublons.
- Export CSV protégé contre l'injection de formules. Actions sensibles journalisées. Journaux sans contenu de formulaire.
- Consentement commercial distinct et facultatif. Aucun traceur d'audience ou publicitaire.
- Suppression d'un prospect par un administrateur. Conservation configurable (36 mois par défaut) : **les prospects non « gagnés » inactifs au-delà sont supprimés automatiquement** à la consultation de l'administration. 0 désactive la purge.

## À faire
- Authentification multifacteur : se règle dans le tableau de bord Clerk, dont l'accès exige actuellement un abonnement Replit Pro personnel. **Non activée.** Utiliser en attendant un compte Google protégé par la validation en deux étapes.
- Faire relire les pages légales par un juriste et compléter l'identité légale.
- `pnpm audit` signale 2 alertes modérées dans les dépendances de développement (aucune en production).
- Aucun test d'intrusion réalisé.
