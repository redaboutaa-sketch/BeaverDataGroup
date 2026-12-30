# Architecture

```
Internet ── Traefik (partagé, TLS) ── beaverdatagroup-web ── beaverdatagroup-api ── beaverdatagroup-db
             réseau traefik-public      réseau -app            réseau -data (interne, sans Internet)
```

| Conteneur | Rôle | Mémoire |
|---|---|---|
| `beaverdatagroup-web` | Rendu serveur, fichiers statiques, relais de `/api`. Seul relié à Traefik | 384 Mo |
| `beaverdatagroup-api` | Express : contenus, prospects, diagnostic, PDF, e-mails, authentification | 384 Mo |
| `beaverdatagroup-db` | PostgreSQL 17, volume `beaverdatagroup_db-data`, sommes de contrôle | 384 Mo |
| `beaverdatagroup-migrate` | Applique les migrations puis s'arrête (état normal : `Exited (0)`) | 256 Mo |

Aucun port publié sur l'hôte. Conteneurs Node : non-root, système de fichiers en lecture seule, aucune capacité. Sous-réseaux fixes `10.248.210.0/28` et `10.248.210.16/28` (validation : `.32/28` et `.48/28`).

Pas de worker : les e-mails partent pendant la requête, et la purge de conservation tourne chaque jour dans l'API.

## Adaptations depuis Replit
| Replit | Remplacement |
|---|---|
| Clerk géré par Replit, écrans `/sign-in` et `/sign-up` | better-auth dans l'API et en base : `/connexion`, `/mot-de-passe-oublie`, `/reinitialisation`, « Mon compte » |
| Table `admin_users`, rôles admin/commercial/éditeur | `auth_users`, rôles `super_admin`/`admin`/`editor` |
| `drizzle-kit push --force` après fusion | Migrations SQL versionnées et conteneur dédié |
| Proxy de la plateforme | Relais `/api` du serveur web |
| Secrets Replit | `.env` (600) |
| Greffons Vite, connecteurs, thème Clerk | Supprimés |
| Stockage d'objets | N'était pas utilisé : visuels dans le code, ou par adresse |

Défauts corrigés au passage : erreurs de saisie invisibles dans les formulaires (incompatibilité zod 4 et resolvers 3) ; limitation de débit commune à tous les visiteurs derrière deux relais ; purge de conservation liée à l'ouverture de l'administration ; page 200 presque vide quand le rendu serveur échouait (503 désormais).
