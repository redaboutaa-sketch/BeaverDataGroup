# Audit SEO et performances (30/12/2026, serveur de production local)

## Vérifié sur les 73 URL du sitemap
Statut 200, un seul H1, titre et description uniques, URL canonique sans www, JSON-LD valide, aucun lien interne cassé. Pages inconnues en 404.
Présents : Open Graph, sitemap.xml, robots.txt, llms.txt, fil d'Ariane, rendu serveur. Données structurées : Organization, BreadcrumbList, Service, Article, FAQPage, Person.
Les domaines autres que beaverdatagroup.fr reçoivent `noindex` (préproduction non indexable).

## Lighthouse 12, profil mobile simulé
| Page | Perf. | Access. | Bonnes pratiques | SEO | LCP |
|---|---|---|---|---|---|
| Accueil | 88 | 100 | 100 | 100 | 3,1 s |
| Offre SAP | 91 | 100 | 100 | 100 | 3,1 s |
| Industrie | 93 | 100 | 100 | 100 | 2,8 s |
| Article RAG | 90 | 100 | 100 | 100 | 2,3 s |
| Diagnostic | 94 | 100 | 100 | 100 | 2,4 s |
| Contact | 91 | 100 | 100 | 100 | 2,4 s |

Mesures de laboratoire, variables de quelques points d'un passage à l'autre. L'accueil est légèrement sous l'objectif de 90 ; l'accueil, l'offre SAP et la page Industrie dépassent l'objectif LCP de 2,5 s. INP non mesurable en laboratoire.

## Après publication
Ajouter le domaine à Google Search Console et Bing Webmaster Tools (validation DNS) et soumettre `/sitemap.xml`. Aucun classement ne peut être garanti.
