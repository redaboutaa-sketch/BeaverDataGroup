# Sécurité et données personnelles

## Authentification
- better-auth, comptes en base. Aucune inscription publique ; un super administrateur crée les comptes.
- Mots de passe : Argon2id, 12 caractères au minimum. Les mots de passe temporaires doivent être changés avant tout accès aux données.
- Sessions en base, 12 h, révocables. Cookie `HttpOnly`, `Secure`, `SameSite=Strict`. Le jeton n'est jamais renvoyé dans une réponse.
- TOTP et codes de récupération à usage unique, chiffrés avec `BETTER_AUTH_SECRET`. Facultatif, recommandé par un bandeau.
- Limites par adresse IP, conservées en base : 10 connexions par 15 min, 5 demandes de réinitialisation par heure, 10 vérifications 2FA par 5 min.
- Liens de réinitialisation : une heure, un seul usage, jeton hors des journaux. Une adresse inconnue reçoit la même réponse.
- Seules les routes listées dans `artifacts/api-server/src/routes/auth.ts` sont ouvertes ; les autres routes de la bibliothèque répondent 404.

| Rôle | Contenus | Prospects, export | Paramètres | Comptes, journal |
|---|---|---|---|---|
| `super_admin` | oui | oui | oui | oui |
| `admin` | oui | oui | oui | non |
| `editor` | oui | non | non | non |

Le rôle est relu en base à chaque requête. Connexions, échecs, changements de compte et actions sensibles sont inscrits au journal.

## Application
CSRF par contrôle strict de l'origine en plus de SameSite ; validation Zod ; requêtes paramétrées ; échappement React et des e-mails ; CSP limitée au site pour les scripts ; HSTS, Referrer-Policy, Permissions-Policy, X-Frame-Options. Formulaires : champ piège, durée minimale, limite de débit, doublons. Export CSV protégé contre les formules.

## Infrastructure
Base et API sans port public, base sur un réseau sans Internet, conteneurs non-root en lecture seule, journaux limités (5 × 10 Mo), mémoire et CPU plafonnés. Secrets en 600, hors de Git et des images. CI : dépendances (`pnpm audit`) et secrets (gitleaks).

## Données personnelles
Aucun traceur ni service tiers. Prospects sans suite et diagnostics supprimés après la durée réglée dans Paramètres (36 mois par défaut), par une purge quotidienne. Les sauvegardes contiennent ces données jusqu'à leur expiration (8 semaines au plus pour les hebdomadaires).

## Limites connues
- `style-src` autorise les styles en ligne, nécessaires aux graphiques.
- Aucun test d'intrusion externe. Pages légales à faire relire par un juriste.
