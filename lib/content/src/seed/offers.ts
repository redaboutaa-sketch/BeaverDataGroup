import type { SeedItem, OfferData } from '../types';

export const offers: SeedItem<OfferData>[] = [
  {
    type: "offer",
    slug: "strategie-data-ia",
    title: "Stratégie Data & IA",
    summary: "Alignez ambition métier, capacités de l’entreprise et investissements pour faire de la Data et de l’IA des leviers pilotés de transformation.",
    seoTitle: "Stratégie Data & IA pour l’entreprise | BDG",
    seoDescription: "Évaluez votre maturité Data & IA, priorisez les cas d’usage et construisez une feuille de route alignée sur vos enjeux métier.",
    data: {
      number: "01",
      shortTitle: "Stratégie Data & IA",
      image: "/images/offers/strategie-data-ia.webp",
      heroTitle: "Donner une direction claire à votre transformation Data & IA.",
      heroLede: "Nous aidons les directions à relier leurs priorités métier aux choix de données, de technologies et d’organisation, puis à transformer cette ambition en décisions et en trajectoire exécutables.",
      stakes: [
        "Concentrer les investissements sur des enjeux métier explicites et mesurables.",
        "Faire converger stratégie, architecture, gouvernance et modèle opérationnel.",
        "Éclairer les arbitrages de portefeuille, de fournisseurs et de coûts."
      ],
      challenges: [
        { title: "Une ambition difficile à traduire", text: "Les intentions Data et IA restent parfois générales, sans priorités partagées, responsabilités claires ni trajectoire de mise en œuvre." },
        { title: "Des initiatives dispersées", text: "Les projets se multiplient sans portefeuille cohérent, réutilisation suffisante des actifs ni critères communs de valeur." },
        { title: "Des arbitrages complexes", text: "Les choix d’architecture, de sourcing et d’organisation doivent tenir compte des systèmes existants, des compétences et des contraintes économiques." }
      ],
      services: [
        { title: "Diagnostic et ambition", items: ["Audit de maturité Data & IA", "Évaluation des capacités, actifs et contraintes", "Stratégie Data et Intelligence Artificielle", "Accompagnement des COMEX et CODIR"] },
        { title: "Trajectoire et valeur", items: ["Feuille de route pluriannuelle", "Identification et priorisation des cas d’usage", "Business cases et dispositif de mesure du ROI", "Due diligence technologique et optimisation des coûts"] },
        { title: "Organisation et décisions", items: ["Data Target Operating Model", "Organisation des équipes Data et clarification des rôles", "CDO as a Service", "Sélection des solutions et des fournisseurs"] }
      ],
      methodology: [
        { title: "Comprendre", text: "Établir une lecture partagée des objectifs, processus, données, plateformes et initiatives en cours." },
        { title: "Évaluer", text: "Qualifier la maturité, les dépendances, les risques et les capacités à mobiliser, sans confondre ambition et faisabilité." },
        { title: "Prioriser", text: "Comparer les cas d’usage selon leur valeur attendue, leur faisabilité, leurs prérequis et leurs risques." },
        { title: "Orchestrer", text: "Formaliser une feuille de route, un modèle opérationnel et des décisions de gouvernance adaptés au contexte." }
      ],
      deliverables: ["Diagnostic de maturité et synthèse exécutive", "Portefeuille priorisé de cas d’usage et fiches de cadrage", "Business cases avec hypothèses explicites et indicateurs de suivi", "Feuille de route pluriannuelle et dépendances", "Data Target Operating Model et recommandations de sourcing"],
      technologies: ["Microsoft Azure", "Databricks", "SAP", "Microsoft Fabric", "Power BI", "AWS", "Google Cloud", "Snowflake"],
      examples: [
        { title: "Définir une trajectoire de modernisation décisionnelle", text: "Comparer les options de modernisation d’un environnement SAP BW et clarifier les prérequis, dépendances et étapes de transition.", useCaseSlug: "migration-sap-bw-datasphere-databricks" },
        { title: "Structurer un portefeuille de cas d’usage industriels", text: "Relier les enjeux de production, qualité et maintenance aux données disponibles, aux capacités requises et à un ordre de réalisation réaliste.", useCaseSlug: "maintenance-predictive" },
        { title: "Encadrer les investissements en IA générative", text: "Définir des critères de sélection, de risque, de supervision et de coûts avant le passage de prototypes à des usages intégrés.", useCaseSlug: "gouvernance-couts-llm" }
      ],
      benefits: [
        { title: "Des décisions mieux étayées", text: "Les investissements s’appuient sur des objectifs, des hypothèses et des critères d’arbitrage explicités." },
        { title: "Une trajectoire cohérente", text: "Les initiatives tiennent compte des prérequis d’architecture, de gouvernance, de compétences et de conduite du changement." },
        { title: "Une responsabilité clarifiée", text: "Les rôles de décision et de contribution sont définis pour faciliter l’exécution et le pilotage." }
      ],
      faq: [
        { q: "À qui s’adresse un diagnostic de maturité Data & IA ?", a: "Aux directions générales, métiers, Data et IT qui souhaitent disposer d’une lecture commune de leurs capacités, de leurs priorités et de leurs principaux points de vigilance." },
        { q: "La feuille de route suppose-t-elle de choisir immédiatement une technologie ?", a: "Non. Les choix technologiques sont formulés à partir des besoins, des actifs existants, des contraintes et des scénarios étudiés." },
        { q: "Comment priorisez-vous les cas d’usage ?", a: "Nous rapprochons valeur attendue, faisabilité, disponibilité des données, dépendances, risques et capacité d’adoption. Les hypothèses restent explicites." },
        { q: "Pouvez-vous accompagner un CDO ou une direction pendant la transformation ?", a: "Oui, un accompagnement de type CDO as a Service peut soutenir le pilotage, les arbitrages et la mise en place du modèle opérationnel." },
        { q: "Le ROI est-il garanti ?", a: "Non. Un business case formalise des hypothèses et des indicateurs à valider. Les résultats dépendent du contexte, de l’exécution et de l’adoption." }
      ],
      relatedOffers: ["data-platforms-engineering", "data-governance", "transformation-formation"],
      ctaLabel: "Échanger sur votre stratégie Data & IA"
    }
  },
  {
    type: "offer",
    slug: "data-platforms-engineering",
    title: "Data Platforms & Engineering",
    summary: "Concevez et faites évoluer des plateformes de données sécurisées, opérables et adaptées aux usages analytiques et opérationnels.",
    seoTitle: "Data Platforms & Engineering | Beaver Data Group",
    seoDescription: "Architecture cloud, lakehouse, data engineering, streaming, DataOps et FinOps : bâtissez une plateforme adaptée à vos usages.",
    data: {
      number: "02",
      shortTitle: "Data Platforms",
      image: "/images/offers/data-platforms-engineering.webp",
      heroTitle: "Construire des fondations Data prêtes pour les usages.",
      heroLede: "De l’architecture cible aux pipelines industrialisés, nous concevons des plateformes qui intègrent les contraintes de sécurité, de qualité, de performance et d’exploitation.",
      stakes: ["Rendre les données accessibles et fiables pour les métiers.", "Moderniser sans interrompre les usages critiques.", "Maîtriser les coûts et la complexité opérationnelle."],
      challenges: [
        { title: "Des architectures fragmentées", text: "Les environnements accumulent des flux et des technologies difficiles à faire évoluer ou à gouverner." },
        { title: "Des traitements fragiles", text: "La qualité, l’observabilité et la reprise sur incident ne sont pas toujours intégrées au cycle de développement." },
        { title: "Une modernisation à séquencer", text: "Les plateformes historiques doivent coexister avec les nouvelles capacités pendant une transition contrôlée." }
      ],
      services: [
        { title: "Architecture et plateforme", items: ["Architecture Cloud, Data Lake, Lakehouse et Data Warehouse", "Étude de Data Mesh, Data Fabric et Data Products", "Conception de plateformes Azure, AWS, GCP et Snowflake", "Migration et décommissionnement des environnements historiques"] },
        { title: "Engineering et intégration", items: ["Data Engineering et ETL / ELT", "Traitements batch et temps réel, streaming et Kafka", "API et intégration de données", "Développement avec Python, SQL, Scala, Spark et dbt"] },
        { title: "Industrialisation et maîtrise", items: ["DataOps, DevOps et CI/CD", "Infrastructure as Code et Terraform", "Orchestration, tests et observabilité des pipelines", "FinOps, optimisation et accompagnement à l’exploitation"] }
      ],
      methodology: [
        { title: "Cadrer les usages", text: "Qualifier les consommateurs, les exigences de fraîcheur, les volumes, les niveaux de service attendus et les contraintes." },
        { title: "Concevoir la cible", text: "Comparer les options d’architecture et définir les principes d’ingestion, de stockage, de transformation et de gouvernance." },
        { title: "Construire par incréments", text: "Livrer des fondations réutilisables et des produits de données testés avec leurs consommateurs." },
        { title: "Opérer et optimiser", text: "Installer l’observabilité, les pratiques de déploiement et le suivi des coûts et de la qualité." }
      ],
      deliverables: ["Architecture cible et décisions documentées", "Pipelines d’ingestion et de transformation testés", "Infrastructure déployable par code", "Dispositifs de supervision, qualité et reprise", "Plan de migration et de décommissionnement"],
      technologies: ["Azure Databricks", "Delta Lake", "Unity Catalog", "Apache Spark", "Kafka", "Python", "SQL", "Scala", "Azure Data Factory", "Microsoft Fabric", "Snowflake", "AWS", "Google Cloud", "dbt", "Kubernetes", "Terraform"],
      examples: [
        { title: "Moderniser une plateforme SAS", text: "Étudier la migration progressive des traitements et données analytiques vers une plateforme moderne, avec validation des usages et dépendances.", useCaseSlug: "modernisation-sas-databricks" },
        { title: "Mettre en place une plateforme industrielle temps réel", text: "Organiser l’ingestion et l’exploitation des événements de production en tenant compte des contraintes OT/IT et de sécurité.", useCaseSlug: "plateforme-industrielle-temps-reel" },
        { title: "Industrialiser les produits de données", text: "Structurer des pipelines réutilisables, des tests automatisés et des contrats de données pour les domaines métier.", useCaseSlug: "controle-qualite-donnees" }
      ],
      benefits: [
        { title: "Des fondations évolutives", text: "L’architecture peut s’adapter à de nouveaux usages sans multiplier les chaînes spécifiques." },
        { title: "Une exploitation plus maîtrisée", text: "La supervision, les tests et la gestion des incidents sont intégrés à la conception." },
        { title: "Des coûts plus lisibles", text: "Les choix de capacité et de traitement sont rapprochés des usages et suivis dans la durée." }
      ],
      faq: [
        { q: "Faut-il choisir entre Data Lake, Lakehouse et Data Warehouse ?", a: "Le choix dépend des usages, des données, des exigences de gouvernance et des compétences. Une architecture peut combiner plusieurs approches." },
        { q: "Pouvez-vous intervenir sur une plateforme existante ?", a: "Oui. L’intervention peut porter sur un audit, une évolution ciblée, l’industrialisation ou une trajectoire de migration." },
        { q: "Comment gérez-vous le temps réel ?", a: "Nous qualifions d’abord le besoin de fraîcheur et les contraintes de bout en bout, puis sélectionnons les mécanismes d’ingestion et de traitement adaptés." },
        { q: "Que couvre l’Infrastructure as Code ?", a: "Elle permet de décrire et versionner les composants d’infrastructure afin de rendre les déploiements plus reproductibles et contrôlables." },
        { q: "Comment intégrer le FinOps ?", a: "Les usages et coûts sont observés, puis rapprochés des choix de stockage, de calcul, de planification et de rétention pour guider l’optimisation." }
      ],
      relatedOffers: ["strategie-data-ia", "sap-enterprise-data", "data-governance"],
      ctaLabel: "Étudier votre plateforme Data"
    }
  },
  {
    type: "offer",
    slug: "sap-enterprise-data",
    title: "SAP & Enterprise Data",
    summary: "Modernisez les architectures décisionnelles SAP et reliez les données d’entreprise aux usages analytiques, financiers et IA.",
    seoTitle: "SAP & Enterprise Data : modernisation et intégration",
    seoDescription: "Audit SAP BW, Datasphere, S/4HANA, Databricks, Fabric et Power BI : comparez les options selon vos besoins et contraintes.",
    data: {
      number: "03",
      shortTitle: "SAP & Enterprise Data",
      image: "/images/offers/sap-enterprise-data.webp",
      heroTitle: "Faire évoluer vos données SAP sans perdre le contexte métier.",
      heroLede: "Nous accompagnons l’audit et la modernisation des environnements SAP décisionnels, de l’extraction à la restitution, en tenant compte des processus, des droits d’accès et des dépendances de chaque paysage.",
      stakes: ["Préserver la cohérence des indicateurs et des processus métier.", "Faire évoluer les plateformes sans supposer qu’une architecture convient à tous.", "Rendre les données SAP exploitables avec les données non-SAP."],
      challenges: [
        { title: "Un patrimoine décisionnel complexe", text: "SAP BW, BusinessObjects, HANA et les applications ERP peuvent porter des règles métier, historiques et dépendances spécifiques." },
        { title: "Des chemins d’intégration multiples", text: "Les options dépendent des versions, des produits souscrits, des droits d’usage, de la connectivité et des contraintes de sécurité." },
        { title: "Une sémantique à préserver", text: "Les modèles et mesures doivent être rapprochés des processus fonctionnels et validés avec leurs responsables." }
      ],
      services: [
        { title: "Audit et modernisation SAP", items: ["Audit des architectures SAP décisionnelles", "Analyse de SAP ECC, SAP S/4HANA, SAP BW, SAP BW/4HANA et SAP BusinessObjects", "Étude des trajectoires vers SAP Datasphere ou SAP Business Data Cloud", "Modernisation des plateformes SAP historiques et migration SAP BW"] },
        { title: "Données et intégration", items: ["SAP HANA, SAP BTP et SAP Analytics Cloud", "SAP CDS Views, SAP ODP et ODQ lorsque adaptés au contexte", "SAP Data Products et intégration des données SAP et non-SAP", "Scénarios d’intégration SAP avec Databricks ou Microsoft Fabric"] },
        { title: "Usages d’entreprise", items: ["Power BI sur les données SAP", "Modèles sémantiques d’entreprise", "Réconciliation des données financières", "Gouvernance des données SAP et cadrage des accès"] }
      ],
      methodology: [
        { title: "Cartographier", text: "Inventorier les systèmes, flux, objets, usages, règles de calcul, dépendances et contraintes contractuelles ou techniques." },
        { title: "Qualifier les scénarios", text: "Comparer les chemins de connexion et de transformation au regard des droits, capacités, latence, sécurité et responsabilités d’exploitation." },
        { title: "Valider la sémantique", text: "Faire confirmer les indicateurs, rapprochements et règles par les interlocuteurs métier et fonctionnels SAP." },
        { title: "Migrer par étapes", text: "Planifier coexistence, tests, réconciliation, bascule et retrait éventuel des composants, avec des critères de validation convenus." }
      ],
      deliverables: ["Cartographie des flux, objets et usages SAP", "Diagnostic d’architecture et scénarios comparés", "Recommandations d’intégration et de gouvernance", "Plan de migration avec stratégie de coexistence et tests", "Modèles sémantiques et règles de réconciliation documentés"],
      technologies: ["SAP ECC", "SAP S/4HANA", "SAP BW", "SAP BW/4HANA", "SAP HANA", "SAP Datasphere", "SAP Business Data Cloud", "SAP Analytics Cloud", "SAP BTP", "SAP CDS Views", "SAP ODP / ODQ", "Databricks", "Microsoft Fabric", "Power BI"],
      examples: [
        { title: "Étudier une migration SAP BW", text: "Comparer les options de transition et les moyens de préserver les transformations, historiques et définitions métier.", useCaseSlug: "migration-sap-bw-datasphere-databricks" },
        { title: "Rendre les données SAP accessibles à Power BI", text: "Cadrer les modèles sémantiques, la sécurité et les mécanismes de connexion adaptés à l’environnement réel.", useCaseSlug: "migration-businessobjects-power-bi" },
        { title: "Réconcilier les données financières", text: "Définir les contrôles et règles de rapprochement entre données de gestion et données comptables pour fiabiliser l’analyse.", useCaseSlug: "detection-anomalies-financieres" }
      ],
      benefits: [
        { title: "Des choix contextualisés", text: "Les scénarios sont comparés au lieu de présenter une cible unique comme universelle." },
        { title: "Une continuité métier mieux préparée", text: "Les règles, historiques et rapprochements prioritaires sont identifiés avant la migration." },
        { title: "Une intégration gouvernée", text: "Les responsabilités, accès et transformations sont documentés sur le parcours de la donnée." }
      ],
      faq: [
        { q: "Faut-il systématiquement migrer SAP BW vers SAP Datasphere ?", a: "Non. La cible dépend des usages, des versions, des compétences, des contraintes de connectivité et de licence, ainsi que de l’architecture d’entreprise." },
        { q: "Peut-on connecter directement SAP à Databricks ou Microsoft Fabric ?", a: "Plusieurs mécanismes peuvent être envisagés, mais leur disponibilité, leurs prérequis et leurs droits d’usage varient selon les produits et versions. Ils doivent être vérifiés dans la documentation SAP et celle des solutions concernées." },
        { q: "Comment prenez-vous en compte les licences SAP ?", a: "Les droits d’extraction, d’accès et d’utilisation des données sont examinés avec les équipes compétentes et les contrats applicables. Une hypothèse d’architecture ne vaut pas validation de licence." },
        { q: "Quelles fonctions SAP peuvent être concernées ?", a: "Les domaines fonctionnels peuvent inclure FI/CO, MM, SD, PP, PM, QM, Supply Chain et RH, selon le périmètre et les processus de l’entreprise." },
        { q: "Comment éviter les écarts d’indicateurs après une migration ?", a: "En documentant les règles, en définissant des jeux de réconciliation et en organisant la validation avec les responsables métier avant la bascule." },
        { q: "SAP Business Data Cloud remplace-t-il toutes les autres briques ?", a: "Il ne faut pas présumer d’un remplacement universel. La pertinence et le périmètre de chaque composant se vérifient selon les besoins, les capacités disponibles et la documentation produit à jour." }
      ],
      relatedOffers: ["data-platforms-engineering", "business-intelligence", "data-governance"],
      extraSections: [
        {
          title: "Domaines fonctionnels concernés",
          intro: "Les données d’entreprise sont interprétées à partir des processus qui les produisent. Le cadrage associe les spécialistes fonctionnels et les responsables métier.",
          items: [
            { title: "FI/CO — Finance et contrôle de gestion", text: "Comptabilité, clôture, coûts, marges et rapprochements financiers." },
            { title: "MM — Achats", text: "Approvisionnement, commandes, fournisseurs, réceptions et stocks." },
            { title: "SD — Ventes", text: "Commandes clients, livraisons, facturation et analyse commerciale." },
            { title: "PP — Production", text: "Planification, ordres, consommations et suivi de fabrication." },
            { title: "PM — Maintenance", text: "Équipements, interventions, ordres de maintenance et historique." },
            { title: "QM — Qualité", text: "Contrôles, lots, résultats et traitement des non-conformités." },
            { title: "Supply Chain", text: "Flux, approvisionnements, stocks et synchronisation des opérations." },
            { title: "RH", text: "Données de personnel et processus RH, dans le respect des habilitations et règles applicables." }
          ]
        },
        {
          title: "Comparer les scénarios d’architecture",
          intro: "Le schéma de principe peut relier SAP ECC ou S/4HANA à des mécanismes d’extraction ou de partage compatibles, puis à une couche de données et aux outils de restitution ou d’IA. Les étapes et composants ne sont pas obligatoires dans tous les cas.",
          paragraphs: [
            "Un scénario centré sur SAP peut s’appuyer sur des capacités SAP telles que CDS, ODP/ODQ, SAP Datasphere ou, selon le contexte et la disponibilité, SAP Business Data Cloud. Le périmètre exact dépend de la version, des produits activés, des droits contractuels, de la connectivité et des exigences de résidence, de sécurité et de fraîcheur.",
            "Un scénario hybride peut exposer ou répliquer certaines données vers Databricks ou Microsoft Fabric pour les combiner avec des sources non-SAP. Il faut alors vérifier les connecteurs et mécanismes effectivement pris en charge, les limites de débit et de latence, les modes d’authentification, les droits d’extraction SAP et les responsabilités de support.",
            "La restitution peut mobiliser Power BI, SAP Analytics Cloud ou les deux selon les usages, les modèles sémantiques, l’identité et les règles d’accès. Toute conception est à confirmer avec les documentations officielles SAP et éditeurs à jour ainsi qu’avec les équipes licences et sécurité de l’entreprise."
          ],
          bullets: ["Aucune architecture n’est universelle : comparer les options sur les besoins métier et les contraintes réelles.", "Vérifier les droits d’usage, les prérequis de connectivité et les compatibilités de versions avant engagement.", "Prévoir réconciliation, gouvernance, supervision et stratégie de coexistence lors d’une migration."]
        }
      ],
      ctaLabel: "Étudier la modernisation de mon environnement SAP"
    }
  },
  {
    type: "offer",
    slug: "business-intelligence",
    title: "Business Intelligence & Analytics",
    summary: "Rendez les indicateurs plus fiables, compréhensibles et accessibles grâce à une BI gouvernée et conçue pour la décision.",
    seoTitle: "Business Intelligence & Analytics | BDG",
    seoDescription: "Power BI, Microsoft Fabric, modèles sémantiques, gouvernance, migrations décisionnelles et industrialisation des rapports.",
    data: {
      number: "04",
      shortTitle: "Business Intelligence",
      image: "/images/offers/business-intelligence.webp",
      heroTitle: "Faire de la BI un langage commun de décision.",
      heroLede: "Nous structurons les modèles, les rapports et les pratiques de gouvernance pour rapprocher les indicateurs des décisions exécutives et opérationnelles.",
      stakes: ["Améliorer la confiance dans les indicateurs.", "Concilier autonomie métier et maîtrise des définitions.", "Moderniser les usages sans dégrader les restitutions critiques."],
      challenges: [
        { title: "Des chiffres qui divergent", text: "Des calculs dupliqués et des définitions implicites compliquent la comparaison entre équipes." },
        { title: "Une expérience de restitution inégale", text: "Des rapports trop nombreux, lents ou difficiles à maintenir nuisent à l’adoption." },
        { title: "Une gouvernance à l’échelle", text: "Les accès, capacités et cycles de livraison doivent accompagner la croissance des usages." }
      ],
      services: [
        { title: "Conseil et conception", items: ["Conseil décisionnel et cadrage des besoins", "Reporting exécutif et tableaux de bord opérationnels", "Self-Service BI avec principes de gouvernance", "Modèles sémantiques et définition des indicateurs"] },
        { title: "Plateformes et performance", items: ["Power BI et Microsoft Fabric", "DAX et Power Query", "Gouvernance Power BI, sécurité RLS et OLS", "Optimisation des performances et gestion des capacités Fabric"] },
        { title: "Modernisation et delivery", items: ["Migration SAS vers Databricks", "Migration BusinessObjects vers Power BI", "Migration d’anciens Data Warehouses", "Industrialisation, tests et CI/CD des rapports"] }
      ],
      methodology: [
        { title: "Clarifier les décisions", text: "Identifier les décisions à soutenir, les indicateurs nécessaires et les publics concernés." },
        { title: "Stabiliser les modèles", text: "Consolider définitions, granularités, règles de calcul et contrôles de qualité." },
        { title: "Concevoir et éprouver", text: "Prototyper les parcours, tester la lisibilité et vérifier les performances sur les usages cibles." },
        { title: "Gouverner et faire évoluer", text: "Définir les rôles, la sécurité, le cycle de livraison et les règles de maintenance." }
      ],
      deliverables: ["Cartographie des rapports et recommandations de rationalisation", "Modèles sémantiques et dictionnaire d’indicateurs", "Rapports exécutifs et opérationnels", "Règles d’accès et de gouvernance", "Plan de migration et chaîne de déploiement documentés"],
      technologies: ["Power BI", "Microsoft Fabric", "Databricks", "DAX", "Power Query", "Azure", "SAP", "SAS"],
      examples: [
        { title: "Migrer des restitutions BusinessObjects", text: "Inventorier les rapports et reconstruire les usages prioritaires dans un modèle de restitution gouverné.", useCaseSlug: "migration-businessobjects-power-bi" },
        { title: "Structurer la gouvernance Power BI", text: "Définir les espaces, responsabilités, modèles certifiés ou partagés et règles d’accès pour des équipes réparties.", useCaseSlug: "gouvernance-power-bi-internationale" },
        { title: "Moderniser des traitements SAS", text: "Distinguer logique de calcul, données et restitution afin de séquencer la modernisation de la chaîne analytique.", useCaseSlug: "modernisation-sas-databricks" }
      ],
      benefits: [
        { title: "Une lecture partagée", text: "Les indicateurs importants disposent de définitions et de règles d’usage explicites." },
        { title: "Une BI plus maintenable", text: "Les modèles et rapports sont organisés pour limiter la duplication et faciliter les évolutions." },
        { title: "Des usages mieux gouvernés", text: "Les responsabilités et accès soutiennent l’autonomie sans renoncer au contrôle nécessaire." }
      ],
      faq: [
        { q: "Faut-il migrer tous les rapports vers Power BI ?", a: "Non. L’inventaire et la valeur d’usage permettent de distinguer les rapports à conserver, consolider, remplacer ou retirer." },
        { q: "Quelle différence entre un rapport et un modèle sémantique ?", a: "Le modèle sémantique porte notamment les relations, mesures et définitions partagées ; plusieurs rapports peuvent s’appuyer sur un modèle commun." },
        { q: "Comment encadrer le Self-Service BI ?", a: "En clarifiant les espaces, rôles, sources de confiance, règles de publication, sécurité et accompagnement des utilisateurs." },
        { q: "La sécurité RLS et OLS est-elle suffisante à elle seule ?", a: "Elle contribue au contrôle d’accès dans les modèles concernés, mais doit s’inscrire dans une conception globale des identités, espaces, sources et responsabilités." },
        { q: "Comment améliorer les performances ?", a: "L’analyse porte sur le modèle, les mesures, la source, les modes de connexion, la volumétrie et les capacités utilisées." }
      ],
      relatedOffers: ["sap-enterprise-data", "data-platforms-engineering", "data-governance"],
      ctaLabel: "Faire évoluer votre environnement décisionnel"
    }
  },
  {
    type: "offer",
    slug: "intelligence-artificielle",
    title: "Intelligence Artificielle",
    summary: "Concevez des solutions prédictives, génératives et agentiques utiles, évaluables et gouvernées de l’expérimentation à l’exploitation.",
    seoTitle: "Intelligence artificielle en entreprise | BDG",
    seoDescription: "IA prédictive, générative, agentique, MLOps et LLMOps : concevez des usages adaptés à vos processus et contraintes.",
    data: {
      number: "05",
      shortTitle: "Intelligence Artificielle",
      image: "/images/offers/intelligence-artificielle.webp",
      heroTitle: "Intégrer l’IA aux décisions et processus de l’entreprise.",
      heroLede: "Nous relions les capacités des modèles aux données, aux règles métier et aux utilisateurs, avec une attention portée à l’évaluation, à la supervision et aux conditions d’exploitation.",
      stakes: ["Choisir des usages adaptés aux objectifs et aux risques.", "Connecter les modèles à des données et processus maîtrisés.", "Passer de l’expérimentation à une exploitation observable et gouvernée."],
      challenges: [
        { title: "Une valeur à démontrer", text: "Un prototype convaincant ne suffit pas : qualité, intégration, adoption et coût doivent être évalués dans le contexte réel." },
        { title: "Des risques à encadrer", text: "Les données, sorties, actions et décisions nécessitent des contrôles adaptés à leur impact." },
        { title: "Une exploitation à concevoir", text: "Évaluation, observabilité, sécurité et maîtrise des coûts doivent être pensées dès la conception." }
      ],
      services: [
        { title: "IA prédictive", items: ["Machine Learning", "Prévision des ventes et de la demande", "Détection d’anomalies et scoring", "Maintenance prédictive et optimisation"] },
        { title: "IA générative", items: ["Assistants intelligents et copilotes métiers", "RAG et GraphRAG", "Recherche documentaire et traitement de documents", "Extraction d’informations et génération de contenu"] },
        { title: "IA agentique", items: ["Agents autonomes supervisés et agents spécialisés par fonction", "Orchestration multi-agents et automatisation de processus", "Intégration ERP, CRM et applications métiers", "Human-in-the-loop, Knowledge Graphs et ontologies d’entreprise"] },
        { title: "Industrialisation et gouvernance", items: ["MLOps et LLMOps", "Évaluation des modèles et observabilité", "Maîtrise des coûts et gestion des risques", "IA responsable, sécurité et supervision des décisions"] }
      ],
      methodology: [
        { title: "Cadrer le problème", text: "Définir l’utilisateur, la tâche, les critères de succès, les limites et les conséquences d’une erreur." },
        { title: "Évaluer les options", text: "Comparer les approches de modèle, de données, de recherche et d’intégration avec des critères explicites." },
        { title: "Prototyper et tester", text: "Éprouver les performances, la robustesse, la sécurité et l’expérience sur des scénarios représentatifs." },
        { title: "Industrialiser sous contrôle", text: "Mettre en place les évaluations, la supervision humaine, l’observabilité et les mécanismes de retour arrière nécessaires." }
      ],
      deliverables: ["Cadrage d’usage et analyse des risques", "Architecture et stratégie de données / modèles", "Prototype évalué sur des critères documentés", "Chaîne d’évaluation et d’observabilité", "Recommandations d’industrialisation et de gouvernance"],
      technologies: ["OpenAI", "Azure OpenAI", "Anthropic", "Mistral AI", "Google Gemini", "Databricks Mosaic AI", "LangChain", "LangGraph", "Solutions open source", "Bases vectorielles", "Knowledge Graphs"],
      examples: [
        { title: "Analyser les non-conformités avec un agent supervisé", text: "Rassembler les éléments utiles, proposer une synthèse traçable et laisser la validation aux personnes habilitées.", useCaseSlug: "agent-ia-non-conformites" },
        { title: "Créer un assistant documentaire pour opérateurs", text: "Rendre des consignes et documents consultables avec des réponses reliées aux sources pertinentes.", useCaseSlug: "assistant-documentaire-operateurs" },
        { title: "Gouverner les coûts d’usage des LLM", text: "Suivre les volumes, modèles, applications et profils de consommation pour éclairer les arbitrages d’architecture.", useCaseSlug: "gouvernance-couts-llm" }
      ],
      benefits: [
        { title: "Des usages reliés au métier", text: "Les solutions sont cadrées à partir de tâches, utilisateurs et critères d’évaluation concrets." },
        { title: "Une supervision explicite", text: "Les validations humaines et limites d’action sont définies selon le niveau de risque." },
        { title: "Une exploitation maîtrisable", text: "Les coûts, performances, incidents et changements de modèles peuvent être observés." }
      ],
      faq: [
        { q: "Comment choisir entre IA prédictive et IA générative ?", a: "Le choix dépend de la tâche. La prédiction estime une valeur ou une classe à partir de données ; la génération produit ou transforme du contenu. Le besoin doit guider la méthode." },
        { q: "Qu’est-ce qu’un RAG ?", a: "Une approche de génération augmentée par la recherche qui récupère des éléments pertinents dans des sources autorisées pour contextualiser la réponse." },
        { q: "Un agent peut-il agir sans validation humaine ?", a: "Le niveau d’autonomie doit être déterminé selon les tâches, risques et contrôles. Une supervision humaine peut être requise avant toute action sensible." },
        { q: "Comment évaluer un assistant IA ?", a: "Avec un jeu de scénarios représentatifs et des critères définis, par exemple pertinence, exactitude, citation des sources, sécurité et robustesse." },
        { q: "Comment maîtriser les coûts des modèles ?", a: "En instrumentant les usages et en comparant modèles, volumes, contextes, stratégies de cache et architectures, sans dégrader les exigences de qualité." },
        { q: "L’IA générative remplace-t-elle la gouvernance des données ?", a: "Non. La qualité, les droits d’accès, la protection et la traçabilité des sources restent des prérequis essentiels." }
      ],
      relatedOffers: ["data-platforms-engineering", "data-governance", "industrie-4-0"],
      ctaLabel: "Cadrer un cas d’usage IA"
    }
  },
  {
    type: "offer",
    slug: "industrie-4-0",
    title: "Industrie 4.0 & Smart Factory",
    summary: "Connectez les données de production, de qualité et de maintenance pour améliorer l’analyse opérationnelle sans compromettre la sécurité industrielle.",
    seoTitle: "Industrie 4.0 et Smart Factory | Beaver Data Group",
    seoDescription: "Convergence OT/IT, données temps réel, IA industrielle, qualité, maintenance et performance énergétique avec une approche sûre.",
    data: {
      number: "06",
      shortTitle: "Industrie 4.0",
      image: "/images/offers/industrie-4-0.webp",
      heroTitle: "Relier les données industrielles aux décisions de terrain.",
      heroLede: "Nous concevons des architectures de données industrielles qui rapprochent systèmes OT et IT, contextualisent les événements et soutiennent les équipes opérationnelles dans un cadre de sécurité maîtrisé.",
      stakes: ["Exploiter les données d’usine sans fragiliser les systèmes critiques.", "Relier événements, équipements, produits et processus.", "Transformer les analyses en aide à la décision compréhensible."],
      challenges: [
        { title: "Des sources hétérogènes", text: "PLC, SCADA, MES, capteurs et systèmes d’entreprise utilisent des protocoles, modèles et temporalités différents." },
        { title: "Une contextualisation indispensable", text: "Les séries temporelles sont difficiles à interpréter sans relier équipements, ordres, lots, opérations et conditions de production." },
        { title: "Des frontières de sécurité à respecter", text: "Les flux analytiques et les systèmes de contrôle doivent être conçus avec des responsabilités et des zones de confiance explicites." }
      ],
      services: [
        { title: "Architecture industrielle", items: ["Digitalisation des usines et architecture OT/IT", "Intégration MES, SCADA et PLC", "IoT, IIoT, OPC-UA, MQTT et ISA-95", "Historisation des séries temporelles et analyse temps réel"] },
        { title: "Données et représentations", items: ["Modèle d’information industriel unifié", "Jumeaux numériques", "Qualité, contextualisation et traçabilité des données industrielles", "Analyse des causes racines"] },
        { title: "Performance des opérations", items: ["Maintenance prédictive et inspection visuelle", "Computer Vision et réduction des non-conformités", "Optimisation du rendement matière et performance énergétique", "Analyse du TRS / OEE et traçabilité industrielle"] }
      ],
      methodology: [
        { title: "Observer les opérations", text: "Cartographier actifs, systèmes, flux, processus, points de mesure et responsabilités de sécurité." },
        { title: "Définir les frontières", text: "Déterminer les zones, sens de circulation, interfaces et contrôles avec les équipes OT, IT et sécurité." },
        { title: "Contextualiser et expérimenter", text: "Relier les données techniques au contexte de production, puis tester un usage opérationnel ciblé." },
        { title: "Déployer avec maîtrise", text: "Installer supervision, procédures de support et mécanismes de validation, sans confondre recommandation analytique et commande industrielle." }
      ],
      deliverables: ["Cartographie OT/IT et principes d’architecture", "Modèle de données et de contexte industriel", "Flux de données et tableaux de bord de suivi", "Prototype analytique ou IA évalué sur un périmètre défini", "Recommandations de sécurité, d’exploitation et d’extension"],
      technologies: ["MES", "SCADA", "PLC", "IoT / IIoT", "OPC-UA", "MQTT", "ISA-95", "Databricks", "Microsoft Azure", "Microsoft Fabric", "Power BI", "Computer Vision"],
      examples: [
        { title: "Construire une plateforme industrielle temps réel", text: "Organiser l’ingestion et la contextualisation des événements de production dans une architecture segmentée et observable.", useCaseSlug: "plateforme-industrielle-temps-reel" },
        { title: "Anticiper les besoins de maintenance", text: "Combiner historiques d’équipement, événements et contexte d’intervention pour soutenir la planification des actions.", useCaseSlug: "maintenance-predictive" },
        { title: "Analyser les défauts visuels", text: "Évaluer une approche de vision par ordinateur avec des images représentatives, des critères de qualité et une validation opérateur.", useCaseSlug: "detection-defauts-computer-vision" }
      ],
      benefits: [
        { title: "Une lecture contextualisée", text: "Les données de procédé sont rapprochées des événements et objets métier utiles à leur interprétation." },
        { title: "Des décisions mieux informées", text: "Les analyses peuvent aider les équipes à investiguer et prioriser, avec des limites clairement explicitées." },
        { title: "Une architecture attentive à la sécurité", text: "Les frontières OT/IT et les responsabilités associées sont considérées dès la conception." }
      ],
      faq: [
        { q: "L’IA peut-elle commander directement une machine ?", a: "Cette offre privilégie l’aide à la décision. Toute interaction avec un système de contrôle critique exige une analyse de sécurité, une validation spécialisée et un cadre d’autorisation distinct." },
        { q: "Comment aborder la convergence OT/IT ?", a: "En cartographiant les systèmes et flux, puis en définissant avec les équipes concernées les zones, interfaces, accès et responsabilités." },
        { q: "Faut-il mettre toutes les données industrielles en temps réel ?", a: "Non. La fréquence utile dépend de la décision et du processus. Une fraîcheur excessive peut ajouter de la complexité sans valeur métier." },
        { q: "Quelles données sont nécessaires à la maintenance prédictive ?", a: "Le périmètre dépend des équipements et de l’objectif, mais peut inclure historiques de mesures, événements, interventions et contexte d’exploitation." },
        { q: "Comment mesurer l’apport d’un cas d’usage industriel ?", a: "En définissant avant expérimentation des indicateurs pertinents, une situation de référence et une méthode de validation avec les responsables opérationnels." },
        { q: "Les modèles de données industriels sont-ils standardisés ?", a: "Des normes et modèles peuvent orienter la conception, mais le modèle retenu doit être adapté aux processus, équipements et systèmes de l’entreprise." }
      ],
      relatedOffers: ["data-platforms-engineering", "intelligence-artificielle", "data-governance"],
      ctaLabel: "Étudier un enjeu Data industriel"
    }
  },
  {
    type: "offer",
    slug: "data-governance",
    title: "Data Governance & Responsible AI",
    summary: "Établissez les responsabilités, règles et contrôles qui rendent les données et systèmes d’IA plus fiables, traçables et maîtrisés.",
    seoTitle: "Data Governance & Responsible AI | BDG",
    seoDescription: "Gouvernance, qualité, catalogue, lineage, accès, protection des données et gestion des risques liés à l’IA.",
    data: {
      number: "07",
      shortTitle: "Data Governance",
      image: "/images/offers/data-governance.webp",
      heroTitle: "Instaurer la confiance dans les données et les usages d’IA.",
      heroLede: "Nous aidons les organisations à définir un cadre proportionné, attribuer les responsabilités et intégrer les contrôles aux pratiques et plateformes existantes.",
      stakes: ["Clarifier qui décide, documente et améliore les données.", "Rendre qualité, accès et provenance observables.", "Encadrer les risques des modèles et des usages d’IA."],
      challenges: [
        { title: "Des responsabilités diffuses", text: "La propriété, la définition et la correction des données peuvent être réparties sans mécanisme de décision commun." },
        { title: "Une qualité difficile à piloter", text: "Les anomalies ne sont pas toujours reliées à leur impact métier, leur origine ou un responsable de résolution." },
        { title: "Des usages IA à encadrer", text: "Les risques varient selon le contexte d’utilisation, les données, le rôle du système et les décisions concernées." }
      ],
      services: [
        { title: "Organisation de la gouvernance", items: ["Stratégie de gouvernance et modèle de responsabilité", "Data Ownership et Data Stewardship", "Master Data Management et référentiels d’entreprise", "Catalogue de données et Data Lineage"] },
        { title: "Qualité, accès et protection", items: ["Data Quality et Data Quality Index", "Observabilité des données", "Classification et gouvernance des accès", "Unity Catalog, Microsoft Purview et accompagnement RGPD"] },
        { title: "Gouvernance de l’IA", items: ["Gouvernance des modèles IA", "Gestion des risques liés à l’IA", "Accompagnement à l’analyse des obligations applicables, dont l’EU AI Act", "Contrôles, documentation et supervision proportionnés aux usages"] }
      ],
      methodology: [
        { title: "Délimiter le périmètre", text: "Identifier les domaines, données, usages et obligations à traiter en priorité." },
        { title: "Attribuer les rôles", text: "Définir les responsabilités de décision, de gestion, de contrôle et de remédiation." },
        { title: "Intégrer les contrôles", text: "Relier règles, métadonnées et mesures aux processus et outils retenus." },
        { title: "Améliorer en continu", text: "Suivre les incidents, indicateurs et retours pour ajuster le cadre et les priorités." }
      ],
      deliverables: ["Politique et principes de gouvernance adaptés au périmètre", "Matrice de rôles et responsabilités", "Règles de qualité et indicateurs de suivi", "Cartographie de données, accès et lignage prioritaire", "Cadre de gouvernance des usages et modèles IA"],
      technologies: ["Unity Catalog", "Microsoft Purview", "Databricks", "Microsoft Fabric", "Power BI", "SAP"],
      examples: [
        { title: "Mettre en place des contrôles de qualité", text: "Définir des règles et alertes associées à des responsables et processus de remédiation.", useCaseSlug: "controle-qualite-donnees" },
        { title: "Structurer un référentiel client", text: "Clarifier les règles de rapprochement, les responsabilités et les usages du référentiel partagé.", useCaseSlug: "referentiel-client-360" },
        { title: "Encadrer les coûts et risques des LLM", text: "Documenter les usages, responsabilités, mesures de suivi et mécanismes d’arbitrage.", useCaseSlug: "gouvernance-couts-llm" }
      ],
      benefits: [
        { title: "Des responsabilités explicites", text: "Les équipes savent qui définit, valide, utilise et améliore les données." },
        { title: "Des problèmes traçables", text: "La qualité et la provenance deviennent des sujets suivis plutôt que des constats isolés." },
        { title: "Un cadre proportionné", text: "Les contrôles sont ajustés à la nature des données, aux usages et aux risques." }
      ],
      faq: [
        { q: "La gouvernance ralentit-elle les projets ?", a: "Un cadre clair peut réduire les arbitrages tardifs et les reprises. Il doit rester proportionné et intégré aux pratiques de delivery." },
        { q: "Par où commencer ?", a: "Choisir un périmètre métier prioritaire, identifier ses données critiques et convenir des rôles, règles et indicateurs associés." },
        { q: "Avez-vous une certification de conformité ?", a: "Aucune certification n’est revendiquée ici. L’accompagnement porte sur le cadrage et la mise en œuvre de pratiques adaptées, en lien avec les spécialistes compétents." },
        { q: "Pouvez-vous garantir la conformité au RGPD ou à l’EU AI Act ?", a: "Non. La conformité dépend de l’organisation, des traitements et des obligations applicables. L’accompagnement ne remplace pas l’avis juridique ou réglementaire." },
        { q: "Qu’est-ce qu’un Data Quality Index ?", a: "Un indicateur construit à partir de dimensions et règles de qualité définies pour un périmètre donné ; sa composition doit être documentée et adaptée aux usages." }
      ],
      relatedOffers: ["strategie-data-ia", "intelligence-artificielle", "data-platforms-engineering"],
      ctaLabel: "Structurer votre gouvernance Data & IA"
    }
  },
  {
    type: "offer",
    slug: "transformation-formation",
    title: "Transformation & Academy",
    summary: "Accompagnez l’évolution des pratiques et développez les compétences nécessaires à une adoption durable de la Data et de l’IA.",
    seoTitle: "Transformation & Academy Data et IA | BDG",
    seoDescription: "Conduite du changement, Data Literacy, AI Literacy, formations techniques, ateliers de cas d’usage et coaching.",
    data: {
      number: "08",
      shortTitle: "Transformation & Academy",
      image: "/images/offers/transformation-formation.webp",
      heroTitle: "Faire évoluer les compétences avec les usages.",
      heroLede: "Nous concevons des parcours et accompagnements ancrés dans les objectifs de transformation, les rôles des équipes et leurs situations de travail.",
      stakes: ["Développer des compétences directement mobilisables.", "Accompagner l’adoption sans réduire le changement à la formation.", "Faire émerger des pratiques communes entre métiers et équipes techniques."],
      challenges: [
        { title: "Des niveaux de maîtrise différents", text: "Les besoins des dirigeants, métiers, analystes et ingénieurs ne se confondent pas." },
        { title: "Une formation déconnectée du terrain", text: "Sans exemples liés aux processus et outils utilisés, les acquis sont difficiles à transposer." },
        { title: "Des pratiques à ancrer", text: "La transformation demande des relais, du coaching et des espaces de partage au-delà d’un événement ponctuel." }
      ],
      services: [
        { title: "Adoption et culture", items: ["Accompagnement au changement", "Data Literacy et AI Literacy", "Formation des dirigeants et équipes métiers", "Création de communautés de pratiques"] },
        { title: "Parcours techniques", items: ["Formation Power BI", "Formation Databricks", "Formation Data Engineering", "Formation à l’IA générative"] },
        { title: "Apprentissage par la pratique", items: ["Ateliers d’identification et de cadrage de cas d’usage", "Ateliers de prototypage", "Coaching des équipes internes", "Conception de parcours adaptés aux rôles et prérequis"] }
      ],
      methodology: [
        { title: "Comprendre les publics", text: "Identifier rôles, pratiques actuelles, prérequis, contraintes et objectifs d’adoption." },
        { title: "Concevoir les parcours", text: "Définir formats, contenus, exercices et critères de progression adaptés aux besoins." },
        { title: "Apprendre en situation", text: "Mobiliser des cas et données adaptés, avec des consignes de confidentialité appropriées." },
        { title: "Ancrer et ajuster", text: "Recueillir les retours, soutenir les communautés et faire évoluer les contenus." }
      ],
      deliverables: ["Diagnostic des besoins de compétences", "Parcours et supports de formation adaptés", "Ateliers de cadrage ou de prototypage", "Plan d’accompagnement au changement", "Recommandations pour les communautés de pratiques"],
      technologies: ["Power BI", "Databricks", "Microsoft Fabric", "Azure", "IA générative", "Data Engineering"],
      examples: [
        { title: "Acculturer les équipes à la gouvernance BI", text: "Travailler sur les rôles, règles d’usage et pratiques de publication autour de l’environnement décisionnel.", useCaseSlug: "gouvernance-power-bi-internationale" },
        { title: "Former des opérateurs à un assistant documentaire", text: "Préparer les usages, limites, vérification des réponses et modalités de remontée des problèmes.", useCaseSlug: "assistant-documentaire-operateurs" },
        { title: "Cadrer un atelier de cas d’usage industriel", text: "Faire converger équipes métiers, opérations, Data et IT autour d’un problème testable et de ses prérequis.", useCaseSlug: "maintenance-predictive" }
      ],
      benefits: [
        { title: "Des apprentissages contextualisés", text: "Les contenus répondent aux responsabilités et outils réellement rencontrés par les participants." },
        { title: "Une adoption accompagnée", text: "Les pratiques sont soutenues par le coaching, les relais et les retours d’expérience." },
        { title: "Des équipes plus autonomes", text: "Les compétences développées facilitent la contribution et le dialogue entre métiers et spécialistes." }
      ],
      faq: [
        { q: "Proposez-vous un catalogue standard de formations ?", a: "Les parcours sont conçus selon les besoins et niveaux identifiés. Un catalogue externe pourra être intégré ultérieurement, mais n’est pas présenté ici." },
        { q: "À qui s’adresse l’AI Literacy ?", a: "Aux publics concernés par l’usage, l’évaluation ou la gouvernance de systèmes d’IA, avec un contenu adapté à leurs rôles." },
        { q: "La formation peut-elle utiliser les données de l’entreprise ?", a: "Oui, si le périmètre est autorisé et préparé. Des données adaptées ou anonymisées peuvent être privilégiées selon les contraintes." },
        { q: "Comment mesurer l’efficacité d’un parcours ?", a: "Les objectifs et modalités d’évaluation sont définis au cadrage : progression, mise en pratique, retours et adoption des méthodes." },
        { q: "Pouvez-vous accompagner les équipes après la formation ?", a: "Oui, le coaching et l’animation de communautés peuvent soutenir l’application des acquis dans la durée." }
      ],
      relatedOffers: ["strategie-data-ia", "business-intelligence", "intelligence-artificielle"],
      ctaLabel: "Construire un parcours de transformation"
    }
  },
  {
    type: "offer",
    slug: "managed-services",
    title: "Managed Services & Delivery Center",
    summary: "Renforcez vos capacités Data & IA avec des modalités d’intervention adaptées au pilotage, au delivery et au maintien en conditions opérationnelles.",
    seoTitle: "Managed Services & Delivery Center Data & IA",
    seoDescription: "Assistance technique, équipes dédiées, TMA décisionnelle, support et exploitation de plateformes Data selon votre contexte.",
    data: {
      number: "09",
      shortTitle: "Managed Services",
      image: "/images/offers/managed-services.webp",
      heroTitle: "Prolonger la capacité de delivery et d’exploitation.",
      heroLede: "Nous adaptons les modalités de collaboration aux besoins de votre organisation, de l’assistance technique au support applicatif et à l’évolution de solutions Data et IA.",
      stakes: ["Maintenir les plateformes et produits de données utiles aux métiers.", "Accéder aux compétences nécessaires au bon moment.", "Organiser une collaboration lisible entre équipes internes et externes."],
      challenges: [
        { title: "Une demande de support variable", text: "Les incidents, évolutions et besoins de delivery mobilisent des compétences différentes selon les périodes." },
        { title: "Une connaissance à préserver", text: "Les changements de périmètre ou d’intervenants peuvent fragiliser la documentation et la continuité." },
        { title: "Un modèle à adapter", text: "Régie, assistance, forfait ou équipe dédiée ne répondent pas aux mêmes besoins ni aux mêmes responsabilités." }
      ],
      services: [
        { title: "Capacité de delivery", items: ["Centre de compétences Data & IA", "Assistance technique et régie", "Prestations au forfait", "Équipes dédiées selon le périmètre convenu"] },
        { title: "Exploitation et support", items: ["Support applicatif", "Maintenance corrective et évolutive", "TMA décisionnelle", "Administration de plateformes Data et supervision des pipelines"] },
        { title: "Collaboration et amélioration", items: ["Modalités nearshore France-Maroc", "Support Power BI, Fabric et Databricks", "Maintien en conditions opérationnelles", "Optimisation continue et transfert de connaissances"] }
      ],
      methodology: [
        { title: "Définir le service", text: "Clarifier périmètre, interlocuteurs, responsabilités, compétences et modalités de collaboration." },
        { title: "Préparer la prise en charge", text: "Organiser l’accès, la documentation, la connaissance de l’architecture et les procédures de support." },
        { title: "Délivrer et suivre", text: "Traiter les demandes et évolutions avec une visibilité adaptée au mode d’intervention convenu." },
        { title: "Améliorer", text: "Analyser les problèmes récurrents, la qualité de service observée et les besoins d’évolution avec le client." }
      ],
      deliverables: ["Périmètre et modalités de service documentés", "Plan de prise en charge et transfert de connaissances", "Suivi des demandes, incidents et évolutions selon le cadre convenu", "Documentation et procédures de support", "Recommandations d’amélioration continue"],
      technologies: ["Power BI", "Microsoft Fabric", "Databricks", "Microsoft Azure", "SAP", "Data Engineering"],
      examples: [
        { title: "Superviser des pipelines de données", text: "Organiser le suivi des exécutions, alertes et incidents en lien avec les responsabilités d’exploitation.", useCaseSlug: "controle-qualite-donnees" },
        { title: "Soutenir une plateforme décisionnelle SAP", text: "Structurer la maintenance et les évolutions des flux et restitutions, avec documentation des dépendances.", useCaseSlug: "migration-sap-bw-datasphere-databricks" },
        { title: "Accompagner les évolutions Power BI", text: "Gérer les demandes de support et d’amélioration en cohérence avec les règles de gouvernance définies.", useCaseSlug: "gouvernance-power-bi-internationale" }
      ],
      benefits: [
        { title: "Une capacité ajustée", text: "Le mode de collaboration est choisi selon le périmètre, les compétences et le niveau de responsabilité attendu." },
        { title: "Une continuité organisée", text: "Documentation, transfert et préparation de la prise en charge limitent la dépendance aux connaissances informelles." },
        { title: "Une amélioration progressive", text: "Les problèmes récurrents et besoins d’évolution alimentent des actions suivies." }
      ],
      faq: [
        { q: "Quels modes d’intervention proposez-vous ?", a: "Selon le besoin : assistance technique, régie, prestation au forfait, équipe dédiée, support ou maintenance. Le périmètre et les responsabilités sont définis au cas par cas." },
        { q: "Le nearshore France-Maroc est-il systématique ?", a: "Non. L’organisation est étudiée selon le contexte, les compétences requises, les contraintes de collaboration et les exigences du client." },
        { q: "Proposez-vous des engagements de service standard ?", a: "Aucun niveau d’engagement universel n’est annoncé. Les modalités et indicateurs éventuels sont à convenir contractuellement pour chaque périmètre." },
        { q: "Quels environnements pouvez-vous accompagner ?", a: "Les interventions peuvent concerner notamment Power BI, Microsoft Fabric, Databricks, Azure, SAP et les chaînes de données associées, selon le périmètre." },
        { q: "Comment organisez-vous le transfert de connaissances ?", a: "La prise en charge peut inclure documentation, sessions de transfert, cartographie des dépendances et clarification des procédures avec les équipes concernées." }
      ],
      relatedOffers: ["data-platforms-engineering", "business-intelligence", "transformation-formation"],
      ctaLabel: "Échanger sur votre besoin de delivery"
    }
  }
];
