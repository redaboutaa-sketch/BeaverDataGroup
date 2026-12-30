# DNS de beaverdatagroup.fr

## État constaté le 30/12/2026 (résolution publique)
| Type | Nom | Valeur |
|---|---|---|
| NS | @ | cosmos.dns-parking.com, nova.dns-parking.com |
| A | @ | 76.13.44.177 |
| CNAME | www | beaverdatagroup.fr |
| MX | @ | `0 .` (MX nul : le domaine **ne reçoit aucun e-mail**) |
| TXT | @ | `v=spf1 -all` (**aucun envoi autorisé**) |
| TXT | _dmarc | `v=DMARC1; p=reject` |

Un serveur répond déjà à l'adresse 76.13.44.177 (redirection HTTPS puis « 404 »). **Vérifiez ce qu'il héberge avant toute bascule** (il peut porter d'autres services) et notez les valeurs ci-dessus pour pouvoir revenir en arrière.

## Bascule vers Replit
Après publication, ouvrir Publishing > Domains, ajouter `beaverdatagroup.fr` **puis séparément** `www.beaverdatagroup.fr`. Replit affiche les valeurs exactes ; elles ne sont pas connues à l'avance.

| Type | Nom | Valeur | TTL | Action chez le registrar |
|---|---|---|---|---|
| A | @ | fournie par Replit | 300 pendant la bascule | Remplacer 76.13.44.177 |
| TXT | @ | `replit-verify=…` fourni par Replit | 300 | Ajouter et conserver |
| A | www | fournie par Replit | 300 | Supprimer le CNAME www, ajouter l'enregistrement A |
| TXT | www | fourni par Replit | 300 | Ajouter et conserver |

Ne pas modifier MX, SPF, DKIM, DMARC pour le site web. La propagation peut prendre jusqu'à 48 h. Le domaine n'est opérationnel qu'après vérification du certificat et de `https://`.

## Messagerie (action séparée)
Pour utiliser contact@beaverdatagroup.fr, créez la boîte chez votre fournisseur puis remplacez le MX nul et le SPF `-all` par les valeurs qu'il fournit, et ajoutez son DKIM. Sans cela, aucun message ne peut partir ni arriver.
