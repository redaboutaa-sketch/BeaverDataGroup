# SEO et GEO

Cible : France entière, puis Belgique, Luxembourg, Suisse et Maroc. Aucun ciblage local limité à une ville.

## Contrôlé automatiquement à chaque CI (`e2e/public.spec.ts`), sur chaque URL du sitemap
Statut 200, un seul H1 rendu par le serveur, titre et description uniques, URL canonique, JSON-LD valide ; `robots.txt`, `llms.txt`, vraies 404, redirections 301 qui conservent les paramètres.

Données structurées : Organization, Service, Person, Article, BreadcrumbList, FAQPage. Hors de `beaverdatagroup.fr`, le serveur envoie `noindex` : la validation n'est pas indexable.

## Mots-clés suivis et pages cibles
| Mot-clé | Page |
|---|---|
| cabinet conseil data · société de conseil data IA | `/` |
| cabinet conseil intelligence artificielle · consultant IA france | `/offres/intelligence-artificielle` |
| consultant databricks · expert azure databricks | `/technologies/databricks` |
| intégrateur microsoft fabric | `/technologies/microsoft-fabric` |
| consultant power bi | `/technologies/power-bi` |
| consultant SAP datasphere | `/technologies/sap-datasphere` |
| migration SAP BW | `/technologies/sap-bw` |
| intégration SAP databricks | `/technologies/sap-business-data-cloud` |
| intelligence artificielle industrielle · conseil industrie 4.0 | `/offres/industrie-4-0` |
| développement agent IA | `/innovation/agents-ia` |
| cabinet data engineering | `/offres/data-platforms-engineering` |
| gouvernance des données | `/offres/data-governance` |
| audit maturité IA | `/diagnostic-data-ia` |
| CDO as a service | `/offres/strategie-data-ia` |
| centre de compétences data maroc | `/france-maroc` |
| migration SAS vers databricks | aucune page dédiée |

Volumes et positions non mesurés : les relevés DataForSEO sont payants et attendent un accord. Aucun classement ne peut être garanti.

Les mesures Lighthouse sont dans [PRODUCTION_REPORT.md](PRODUCTION_REPORT.md).
