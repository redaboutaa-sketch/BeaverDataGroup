import type { SeedItem, TechnologyData } from '../types';

export const technologies: SeedItem<TechnologyData>[] = [
  {
    type: "technology",
    slug: "microsoft-azure",
    title: "Microsoft Azure",
    summary: "Concevoir des architectures de données et d’IA sur Azure en tenant compte des usages, de la sécurité, des coûts et des contraintes d’exploitation.",
    seoTitle: "Microsoft Azure : données, cloud et IA | BDG",
    seoDescription: "Architecture, ingénierie Data et IA sur Microsoft Azure : cadrage des usages, intégration, gouvernance et mise en production.",
    data: {
      vendor: "Microsoft",
      heroTitle: "Faire d’Azure un socle cloud cohérent pour la Data et l’IA",
      heroLede: "Azure rassemble des services d’infrastructure, d’intégration et d’analytique. Leur pertinence dépend de l’architecture existante, des exigences de sécurité et des usages à servir.",
      overview: [
        "Une architecture Azure Data se construit à partir des systèmes sources, des besoins de traitement et des consommateurs de données. Il s’agit de choisir les services utiles sans confondre disponibilité technologique et nécessité métier.",
        "Beaver Data Group intervient sur le cadrage et l’ingénierie de plateformes Azure, depuis les flux d’ingestion jusqu’à l’exposition de données gouvernées et aux usages analytiques ou d’intelligence artificielle.",
        "Les choix d’architecture doivent intégrer les responsabilités d’exploitation, les accès, la localisation des données, les coûts et les mécanismes de reprise."
      ],
      capabilities: [
        { title: "Plateformes de données", text: "Concevoir des architectures cloud adaptées aux traitements batch et aux besoins de mise à disposition des données." },
        { title: "Intégration", text: "Organiser l’ingestion et l’orchestration des flux avec des interfaces et des contrôles adaptés aux systèmes concernés." },
        { title: "Gouvernance et sécurité", text: "Définir les accès, la traçabilité et les pratiques de gouvernance en cohérence avec les responsabilités de l’entreprise." },
        { title: "IA et analytique", text: "Préparer les données et les environnements nécessaires à l’analytique avancée et aux applications d’IA." }
      ],
      components: ["Microsoft Azure", "Azure Data Factory", "Azure SQL", "Microsoft Purview", "Azure OpenAI", "Azure DevOps"],
      whenToUse: [
        "Lorsque l’entreprise souhaite structurer ou moderniser une plateforme Data dans son environnement Microsoft.",
        "Lorsque plusieurs sources doivent être intégrées avec une exploitation et des responsabilités clairement définies.",
        "Lorsque des usages analytiques ou d’IA nécessitent un socle cloud gouverné et évolutif."
      ],
      approach: [
        { title: "Cadrer les besoins", text: "Cartographier les usages, les sources, les contraintes de sécurité et les modes d’exploitation avant de sélectionner les services." },
        { title: "Concevoir les fondations", text: "Définir les zones de données, les flux, les interfaces, les contrôles et les principes de gestion des accès." },
        { title: "Construire et fiabiliser", text: "Mettre en œuvre les pipelines et composants nécessaires, puis vérifier leur qualité, leur observabilité et leur maintenabilité." },
        { title: "Préparer l’exploitation", text: "Documenter les responsabilités, les procédures de supervision et les axes d’optimisation des coûts." }
      ],
      relatedOffers: ["data-platforms-engineering", "data-governance", "intelligence-artificielle"],
      relatedUseCases: ["plateforme-industrielle-temps-reel", "controle-qualite-donnees", "assistant-documentaire-operateurs"],
      faq: [
        { q: "Azure est-il nécessaire pour tous les projets Data ?", a: "Non. Le choix d’un cloud ou d’une combinaison de plateformes doit découler des contraintes, des usages et de l’existant de l’organisation." },
        { q: "Comment limiter la complexité d’une plateforme Azure ?", a: "En partant des besoins réels, en définissant des standards d’architecture et en attribuant clairement les responsabilités d’exploitation." },
        { q: "Azure peut-il coexister avec Databricks ou Microsoft Fabric ?", a: "Oui. Les rôles respectifs se déterminent selon les traitements, les usages analytiques, les compétences et les contraintes de l’entreprise." },
        { q: "Comment aborder la sécurité ?", a: "La conception doit intégrer les identités, les droits, la protection des données, la traçabilité et les exigences internes dès le cadrage." }
      ],
      sources: [
        { label: "Documentation Microsoft Azure", url: "https://learn.microsoft.com/azure/" },
        { label: "Azure Architecture Center", url: "https://learn.microsoft.com/azure/architecture/" }
      ]
    }
  },
  {
    type: "technology",
    slug: "databricks",
    title: "Databricks",
    summary: "Structurer des plateformes Lakehouse et des traitements Data et IA avec Databricks, selon les besoins de l’entreprise et son cadre de gouvernance.",
    seoTitle: "Databricks et Lakehouse : expertise Data | BDG",
    seoDescription: "Architecture Lakehouse, ingénierie des données, gouvernance et IA avec Databricks, intégrées aux besoins de votre organisation.",
    data: {
      vendor: "Databricks",
      heroTitle: "Organiser les données et les usages autour d’une plateforme Lakehouse",
      heroLede: "Databricks réunit des capacités de traitement des données, d’analytique et d’IA. Une mise en œuvre pertinente exige une architecture lisible, une gouvernance opérable et des usages priorisés.",
      overview: [
        "Le modèle Lakehouse vise à rapprocher les pratiques des lacs de données et des entrepôts analytiques. Il ne dispense pas de concevoir les zones, les produits de données, les contrôles de qualité et les règles d’accès.",
        "BDG accompagne le cadrage et l’ingénierie de plateformes Databricks, de l’intégration des sources à la préparation des données analytiques et des cas d’usage IA.",
        "La conception tient compte des volumes, des modes de traitement, des compétences disponibles, de l’intégration au cloud et des mécanismes de maîtrise des coûts."
      ],
      capabilities: [
        { title: "Lakehouse et Delta Lake", text: "Structurer les données et les traitements en fonction des exigences de fiabilité, de performance et de partage." },
        { title: "Data Engineering", text: "Concevoir des pipelines batch ou temps réel, testables et observables, avec des contrats de données adaptés." },
        { title: "Gouvernance", text: "Organiser les accès, la découverte et la traçabilité des données selon le modèle de responsabilité retenu." },
        { title: "Analytique et IA", text: "Préparer les environnements de travail et les données pour l’analyse, l’apprentissage automatique ou l’IA générative." }
      ],
      components: ["Azure Databricks", "Lakehouse", "Delta Lake", "Unity Catalog", "Databricks SQL", "Mosaic AI", "MLflow", "AI/BI Genie"],
      whenToUse: [
        "Pour consolider des traitements distribués et des usages Data au sein d’une plateforme cohérente.",
        "Pour faire évoluer un environnement analytique historique vers des architectures plus ouvertes et industrialisées.",
        "Pour rapprocher des données gouvernées de besoins de Machine Learning ou d’IA générative."
      ],
      approach: [
        { title: "Évaluer l’existant", text: "Qualifier les sources, les traitements, les dépendances, les usages et les exigences de sécurité." },
        { title: "Définir l’architecture cible", text: "Choisir les zones, les conventions, les patterns d’intégration et les responsabilités de gouvernance." },
        { title: "Industrialiser les pipelines", text: "Mettre en œuvre des traitements versionnés, contrôlés et observables, en préparant leur exploitation." },
        { title: "Mesurer et ajuster", text: "Suivre la qualité de service et l’usage des ressources pour faire évoluer la plateforme de manière maîtrisée." }
      ],
      relatedOffers: ["data-platforms-engineering", "data-governance", "intelligence-artificielle"],
      relatedUseCases: ["migration-sap-bw-datasphere-databricks", "modernisation-sas-databricks", "gouvernance-couts-llm"],
      faq: [
        { q: "Qu’est-ce qu’une architecture Lakehouse ?", a: "C’est une approche de plateforme qui combine des caractéristiques de stockage de données ouvertes et des usages analytiques, avec des mécanismes de gestion et de gouvernance à définir." },
        { q: "Databricks remplace-t-il un entrepôt de données ?", a: "Cela dépend des usages et de l’architecture. Une analyse des charges, des modèles sémantiques et des contraintes d’exploitation est nécessaire avant toute décision." },
        { q: "Quel est le rôle d’Unity Catalog ?", a: "Il contribue à la gouvernance des données et des actifs analytiques dans les environnements Databricks, selon les capacités et configurations utilisées." },
        { q: "Comment maîtriser les coûts ?", a: "En reliant les ressources aux usages, en définissant des règles d’exploitation et en observant régulièrement les consommations et performances." }
      ],
      sources: [
        { label: "Documentation Databricks", url: "https://docs.databricks.com/" },
        { label: "Databricks Lakehouse", url: "https://www.databricks.com/product/data-lakehouse" }
      ]
    }
  },
  {
    type: "technology",
    slug: "sap",
    title: "SAP",
    summary: "Faire évoluer les architectures de données SAP et articuler les données ERP avec les plateformes analytiques et les usages d’entreprise.",
    seoTitle: "SAP et Enterprise Data : expertise | Beaver Data Group",
    seoDescription: "Modernisation des environnements SAP décisionnels, intégration des données et architectures d’entreprise adaptées à vos usages.",
    data: {
      vendor: "SAP",
      heroTitle: "Relier les données SAP aux décisions de l’entreprise",
      heroLede: "Les systèmes SAP portent des processus essentiels et des données structurantes. Leur valorisation analytique suppose de comprendre les modèles, les flux et les contraintes de chaque environnement.",
      overview: [
        "Les architectures SAP évoluent entre systèmes transactionnels, entrepôts historiques, services de données et solutions analytiques. Le chemin de modernisation dépend des versions, des licences, des mécanismes d’extraction et des besoins métiers.",
        "BDG accompagne l’étude d’architectures SAP décisionnelles et l’intégration de données SAP et non-SAP, sans imposer de scénario unique.",
        "Les choix doivent préserver la cohérence sémantique et les contrôles financiers, tout en clarifiant les responsabilités entre systèmes sources et plateformes consommatrices."
      ],
      capabilities: [
        { title: "Évaluation des environnements", text: "Analyser les composants, les flux, les modèles et les usages afin d’identifier les options réalistes de modernisation." },
        { title: "Intégration SAP et non-SAP", text: "Concevoir des échanges adaptés aux mécanismes disponibles et aux contraintes de connectivité." },
        { title: "Données d’entreprise", text: "Structurer les modèles et règles de transformation en tenant compte des processus finance, achats, ventes ou production." },
        { title: "Modernisation décisionnelle", text: "Étudier les trajectoires depuis SAP BW et les outils historiques vers des architectures cibles adaptées au contexte." }
      ],
      components: ["SAP ECC", "SAP S/4HANA", "SAP BW", "SAP BW/4HANA", "SAP HANA", "SAP Datasphere", "SAP Business Data Cloud", "SAP Analytics Cloud", "SAP BTP", "CDS Views", "ODP / ODQ"],
      whenToUse: [
        "Lorsque les données SAP doivent alimenter une plateforme analytique d’entreprise.",
        "Lorsqu’un environnement décisionnel historique doit être évalué ou modernisé.",
        "Lorsque plusieurs systèmes SAP et non-SAP doivent être rapprochés avec des règles explicites."
      ],
      approach: [
        { title: "Cartographier", text: "Documenter systèmes, objets, flux, dépendances, usages et contraintes de licences ou de connectivité." },
        { title: "Comparer les trajectoires", text: "Évaluer les options d’architecture à partir des exigences métiers et des capacités existantes." },
        { title: "Sécuriser la sémantique", text: "Définir les transformations, réconciliations et contrôles nécessaires à des données fiables." },
        { title: "Migrer par étapes", text: "Organiser la transition, la validation des résultats et la continuité des usages sans présumer d’une cible universelle." }
      ],
      relatedOffers: ["sap-enterprise-data", "data-platforms-engineering", "business-intelligence"],
      relatedUseCases: ["migration-sap-bw-datasphere-databricks", "migration-businessobjects-power-bi", "automatisation-purchase-to-pay"],
      faq: [
        { q: "Faut-il migrer systématiquement SAP BW ?", a: "Non. La décision dépend de l’état de la plateforme, des usages, des coûts, des contraintes de licences et des options de destination." },
        { q: "SAP Datasphere est-il obligatoire pour exploiter les données SAP ?", a: "Non. Les architectures possibles varient selon les besoins, les mécanismes d’accès et l’environnement cible." },
        { q: "Peut-on associer SAP et Databricks ?", a: "Des scénarios d’intégration peuvent être étudiés. Leur faisabilité dépend notamment des interfaces, des droits, de la connectivité et des besoins de données." },
        { q: "Comment fiabiliser les indicateurs financiers ?", a: "En documentant les règles de calcul, les sources, les transformations et les contrôles de réconciliation avec les référentiels concernés." }
      ],
      sources: [
        { label: "Portail d’aide SAP", url: "https://help.sap.com/" },
        { label: "SAP Datasphere", url: "https://www.sap.com/products/technology-platform/datasphere.html" },
        { label: "SAP Business Data Cloud", url: "https://www.sap.com/products/data-cloud.html" }
      ]
    }
  },
  {
    type: "technology",
    slug: "microsoft-fabric",
    title: "Microsoft Fabric",
    summary: "Évaluer et concevoir une plateforme analytique Microsoft Fabric alignée sur les usages, les responsabilités et les exigences de gouvernance.",
    seoTitle: "Microsoft Fabric : plateforme analytique | BDG",
    seoDescription: "Cadrage et ingénierie Microsoft Fabric : données, modèles analytiques, gouvernance et intégration des usages métiers.",
    data: {
      vendor: "Microsoft",
      heroTitle: "Unifier les usages analytiques avec Microsoft Fabric",
      heroLede: "Microsoft Fabric rassemble plusieurs expériences analytiques au sein d’un environnement intégré. La valeur repose sur la qualité des modèles, la gouvernance et la maîtrise des usages.",
      overview: [
        "Fabric peut couvrir différentes étapes de la chaîne analytique, de l’ingestion à la préparation, au stockage et à la restitution. Son adoption doit être évaluée en regard des architectures et des compétences déjà en place.",
        "L’enjeu n’est pas de déplacer des composants sans discernement, mais de clarifier les cas d’usage, les modèles de données, les capacités nécessaires et les frontières avec les autres plateformes.",
        "BDG accompagne la conception, l’industrialisation et la gouvernance de scénarios Fabric, y compris leur articulation avec Power BI et les environnements d’entreprise."
      ],
      capabilities: [
        { title: "Architecture analytique", text: "Définir l’organisation des données et des espaces de travail selon les domaines, les responsabilités et les usages." },
        { title: "Pipelines et préparation", text: "Concevoir des flux de traitement documentés, contrôlés et adaptés aux sources concernées." },
        { title: "Modèles et restitution", text: "Structurer les modèles sémantiques et les modes de consommation pour fiabiliser les analyses." },
        { title: "Gouvernance des capacités", text: "Établir des pratiques de suivi, d’administration et de maîtrise des capacités en fonction des besoins." }
      ],
      components: ["OneLake", "Data Factory", "Data Engineering", "Data Warehouse", "Real-Time Intelligence", "Power BI", "Modèles sémantiques"],
      whenToUse: [
        "Pour étudier une plateforme intégrée de préparation et de consommation analytique dans un environnement Microsoft.",
        "Pour structurer ou rationaliser des usages Power BI et leurs modèles sémantiques.",
        "Pour comparer une trajectoire Fabric avec l’architecture Data existante et les besoins de l’organisation."
      ],
      approach: [
        { title: "Qualifier les usages", text: "Distinguer les besoins de reporting, d’ingénierie, de temps réel et de partage de données." },
        { title: "Définir le modèle de gouvernance", text: "Clarifier les espaces, les rôles, les règles d’accès, les conventions et les responsabilités." },
        { title: "Construire un socle", text: "Mettre en place les flux et modèles prioritaires avec des contrôles de qualité et une documentation exploitable." },
        { title: "Piloter l’adoption", text: "Suivre les usages, la performance et les capacités afin d’ajuster l’architecture et les pratiques." }
      ],
      relatedOffers: ["business-intelligence", "data-platforms-engineering", "data-governance"],
      relatedUseCases: ["migration-businessobjects-power-bi", "gouvernance-power-bi-internationale", "controle-qualite-donnees"],
      faq: [
        { q: "Microsoft Fabric remplace-t-il Power BI ?", a: "Non, Power BI reste une expérience de consommation analytique au sein de Fabric. Les rôles exacts dépendent de l’architecture retenue." },
        { q: "Fabric convient-il à toute organisation Microsoft ?", a: "Pas nécessairement. Il faut examiner les usages, les capacités, les exigences de gouvernance et les investissements existants." },
        { q: "Comment organiser les espaces de travail ?", a: "La structure doit refléter les responsabilités et les domaines de données, avec des règles d’accès et de cycle de vie explicites." },
        { q: "Comment migrer des rapports existants ?", a: "Une migration commence par l’inventaire des rapports et dépendances, puis priorise les modèles et contenus à conserver, refondre ou retirer." }
      ],
      sources: [
        { label: "Documentation Microsoft Fabric", url: "https://learn.microsoft.com/fabric/" },
        { label: "Microsoft Fabric", url: "https://www.microsoft.com/microsoft-fabric" }
      ]
    }
  },
  {
    type: "technology",
    slug: "power-bi",
    title: "Power BI",
    summary: "Développer une pratique Power BI gouvernée, des modèles sémantiques fiables aux rapports adaptés aux décisions et aux opérations.",
    seoTitle: "Power BI : gouvernance et BI d’entreprise | BDG",
    seoDescription: "Conseil Power BI : modèles sémantiques, migration, gouvernance, sécurité et industrialisation des rapports d’entreprise.",
    data: {
      vendor: "Microsoft",
      heroTitle: "Faire de Power BI un outil de décision fiable et gouverné",
      heroLede: "La valeur d’un rapport ne tient pas seulement à sa visualisation. Elle dépend de définitions partagées, de données fiables, d’une sécurité maîtrisée et d’un cycle de vie organisé.",
      overview: [
        "Power BI permet de concevoir et partager des analyses interactives. À l’échelle d’une organisation, la cohérence des indicateurs et la maîtrise des accès deviennent aussi importantes que la production des rapports.",
        "BDG accompagne la définition de modèles sémantiques, la gouvernance des espaces et des contenus, l’optimisation de rapports ainsi que l’étude de migrations depuis des environnements décisionnels existants.",
        "Les principes de sécurité, de publication et de maintenance sont définis en fonction des rôles, des données et des exigences de chaque organisation."
      ],
      capabilities: [
        { title: "Modèles sémantiques", text: "Concevoir des modèles réutilisables, documentés et alignés sur les définitions métier des indicateurs." },
        { title: "Gouvernance", text: "Organiser les espaces, les rôles, les pratiques de publication et le cycle de vie des contenus." },
        { title: "Sécurité", text: "Étudier les règles de sécurité au niveau des lignes ou des objets selon le contexte et les besoins." },
        { title: "Performance et migration", text: "Analyser les rapports et modèles, optimiser les usages et préparer une transition contrôlée depuis les solutions existantes." }
      ],
      components: ["Power BI Desktop", "Power BI Service", "DAX", "Power Query", "Modèles sémantiques", "Sécurité RLS et OLS", "Microsoft Fabric"],
      whenToUse: [
        "Pour diffuser des indicateurs partagés aux fonctions métier et aux directions.",
        "Pour structurer un environnement de self-service BI avec des règles de gouvernance explicites.",
        "Pour évaluer une migration depuis un outil décisionnel existant ou rationaliser des rapports redondants."
      ],
      approach: [
        { title: "Inventorier", text: "Recenser rapports, sources, audiences, dépendances, indicateurs et niveaux de criticité." },
        { title: "Standardiser", text: "Définir les modèles de référence, les conventions de développement et les règles de publication." },
        { title: "Sécuriser et tester", text: "Vérifier les droits, la cohérence des mesures, les performances et les résultats avec les métiers." },
        { title: "Faire vivre", text: "Organiser le support, la documentation, la gestion des changements et la revue des usages." }
      ],
      relatedOffers: ["business-intelligence", "data-governance", "transformation-formation"],
      relatedUseCases: ["migration-businessobjects-power-bi", "gouvernance-power-bi-internationale", "detection-anomalies-financieres"],
      faq: [
        { q: "Pourquoi définir des modèles sémantiques partagés ?", a: "Ils réduisent les divergences de définition entre rapports et facilitent la réutilisation des indicateurs." },
        { q: "Le self-service BI doit-il être libre ?", a: "Il peut être encouragé dans un cadre adapté : données certifiées ou validées, rôles clairs et règles de publication." },
        { q: "Comment migrer depuis BusinessObjects ?", a: "Il faut inventorier les contenus, identifier les usages encore nécessaires et reconstruire les indicateurs prioritaires en validant les résultats." },
        { q: "Comment aborder la sécurité des rapports ?", a: "Les règles doivent être conçues à partir des populations, de la sensibilité des données et des responsabilités métier, puis testées avec des profils représentatifs." }
      ],
      sources: [
        { label: "Documentation Power BI", url: "https://learn.microsoft.com/power-bi/" },
        { label: "Power BI", url: "https://www.microsoft.com/power-platform/products/power-bi" }
      ]
    }
  },
  {
    type: "technology",
    slug: "ia-generative",
    title: "IA générative",
    summary: "Concevoir des usages d’IA générative reliés aux connaissances de l’entreprise, évalués et supervisés dans un cadre de sécurité explicite.",
    seoTitle: "IA générative en entreprise : cadrage et intégration",
    seoDescription: "Cadrage, RAG, assistants et industrialisation de l’IA générative : qualité, sécurité, supervision et maîtrise des coûts.",
    data: {
      vendor: "Écosystème technologique",
      heroTitle: "Relier l’IA générative aux connaissances et processus métier",
      heroLede: "Un assistant utile ne se limite pas à un modèle de langage. Il s’appuie sur des données autorisées, un contexte maîtrisé, des évaluations et une supervision adaptées au risque.",
      overview: [
        "L’IA générative peut faciliter la recherche d’information, la synthèse ou certaines tâches de rédaction et de traitement documentaire. La pertinence d’un cas d’usage dépend de la qualité des sources, des attentes des utilisateurs et des conséquences d’une réponse erronée.",
        "Les architectures peuvent mobiliser la génération augmentée par la recherche (RAG), des outils métiers et, lorsque c’est justifié, des agents supervisés. Le choix des modèles et services doit être évalué au regard de la confidentialité, des performances, des coûts et des conditions d’utilisation.",
        "BDG accompagne le cadrage, le prototypage, l’évaluation et l’industrialisation progressive, avec des mécanismes de traçabilité et de validation humaine lorsque le contexte le requiert."
      ],
      capabilities: [
        { title: "Cadrage des usages", text: "Prioriser des tâches où l’assistance générative répond à un besoin précis et où les limites peuvent être explicitées." },
        { title: "Recherche augmentée", text: "Préparer les sources documentaires, la recherche et la restitution de références pour mieux contextualiser les réponses." },
        { title: "Évaluation", text: "Définir des jeux de tests, des critères de qualité et des scénarios d’échec en lien avec les utilisateurs." },
        { title: "Industrialisation responsable", text: "Concevoir supervision, contrôle des accès, observabilité et suivi des coûts selon les risques et le périmètre." }
      ],
      components: ["RAG", "Recherche documentaire", "LLM", "Azure OpenAI", "Mistral AI", "Anthropic", "Google Gemini", "Databricks Mosaic AI", "LangChain", "LangGraph", "Bases vectorielles", "Knowledge Graphs"],
      whenToUse: [
        "Pour aider des collaborateurs à retrouver et synthétiser des informations dans un corpus documentaire autorisé.",
        "Pour assister une activité comportant des tâches textuelles répétitives, avec vérification adaptée.",
        "Pour explorer l’automatisation supervisée de tâches définies, après analyse des risques et des mécanismes de contrôle."
      ],
      approach: [
        { title: "Délimiter le problème", text: "Décrire les utilisateurs, les données, les réponses attendues et les erreurs qui seraient inacceptables." },
        { title: "Choisir une architecture proportionnée", text: "Comparer recherche classique, RAG, modèles et outils selon le besoin, sans complexité superflue." },
        { title: "Évaluer sur des cas représentatifs", text: "Tester la pertinence, les sources citées, les comportements limites et l’expérience utilisateur." },
        { title: "Déployer avec contrôle", text: "Encadrer les accès, le suivi, les coûts, les mises à jour et les modalités de validation humaine." }
      ],
      relatedOffers: ["intelligence-artificielle", "data-governance", "transformation-formation"],
      relatedUseCases: ["assistant-documentaire-operateurs", "agent-ia-non-conformites", "gouvernance-couts-llm"],
      faq: [
        { q: "L’IA générative donne-t-elle toujours des réponses exactes ?", a: "Non. Les réponses peuvent être incomplètes ou erronées. Les usages doivent prévoir des évaluations, des limites explicites et une vérification adaptée." },
        { q: "Qu’est-ce que le RAG ?", a: "La génération augmentée par la recherche consiste à fournir au modèle des éléments retrouvés dans des sources sélectionnées afin de contextualiser sa réponse." },
        { q: "Faut-il construire un agent ?", a: "Pas systématiquement. Un assistant de recherche ou un workflow déterministe peut être plus simple à contrôler pour de nombreux besoins." },
        { q: "Comment protéger les données ?", a: "Il faut examiner les flux, les droits d’accès, la conservation, les conditions des services utilisés et les politiques de l’organisation avant toute mise en œuvre." },
        { q: "Comment suivre les coûts ?", a: "En mesurant les volumes et usages, en fixant des limites et en comparant la qualité obtenue au coût total de chaque scénario." }
      ],
      sources: [
        { label: "NIST — Artificial Intelligence Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
        { label: "Documentation Azure OpenAI", url: "https://learn.microsoft.com/azure/ai-services/openai/" },
        { label: "Documentation Databricks Mosaic AI", url: "https://docs.databricks.com/en/generative-ai/" }
      ]
    }
  },
  {
    type: "technology",
    slug: "sap-datasphere",
    title: "SAP Datasphere",
    summary: "Intégrer, fédérer et modéliser les données SAP et non-SAP en conservant leur contexte métier, avec des espaces et des responsabilités clairement définis.",
    seoTitle: "Consultant SAP Datasphere : conseil et intégration",
    seoDescription: "Cadrage, architecture et modélisation SAP Datasphere : espaces, fédération ou réplication, modèles analytiques, sécurité et coexistence avec SAP BW.",
    data: {
      vendor: "SAP",
      heroTitle: "Donner aux données SAP un socle analytique qui garde leur sens",
      heroLede: "SAP Datasphere réunit intégration, fédération, modélisation analytique et catalogue. Sa valeur dépend surtout de deux choix : ce que l’on copie ou non, et qui porte les définitions métier.",
      overview: [
        "SAP Datasphere est le service cloud de SAP pour intégrer des données SAP et non-SAP, les modéliser et les mettre à disposition des outils d’analyse. Il fait partie des composants de SAP Business Data Cloud.",
        "Le travail s’organise en espaces, qui isolent les données, les modèles et les droits d’un domaine et peuvent partager des objets entre eux. Ce découpage engage l’organisation autant que la technique : il fixe qui publie, qui consomme et qui répond d’une définition.",
        "BDG intervient sur le cadrage, l’architecture, la modélisation et la reprise de l’existant, y compris lorsque la conclusion est de conserver SAP BW pour une partie du périmètre ou de confier certains traitements à une autre plateforme."
      ],
      capabilities: [
        { title: "Organisation des espaces", text: "Découper les espaces par domaine et par responsabilité, puis définir les règles de partage, les rôles et les conventions de nommage." },
        { title: "Fédération ou réplication", text: "Décider, source par source, entre l’accès à distance et la copie, selon la fraîcheur attendue, les volumes, la charge sur le système source et le coût." },
        { title: "Modèles analytiques", text: "Construire des modèles qui portent mesures, dimensions, hiérarchies, devises et variables, réutilisables dans SAP Analytics Cloud." },
        { title: "Sécurité des données", text: "Traduire les règles d’accès par ligne et par périmètre, et vérifier leur cohérence avec les autorisations du système source." },
        { title: "Reprise depuis SAP BW", text: "Trier les objets à reprendre, à refondre ou à retirer, et organiser la coexistence pendant la transition." },
        { title: "Exploitation", text: "Mettre en place la planification et la surveillance des flux, la gestion des versions entre environnements et le suivi des capacités consommées." }
      ],
      components: ["SAP Datasphere", "Espaces", "Data Builder", "Flux de réplication", "Flux de transformation", "Modèles analytiques", "Catalogue", "SAP Analytics Cloud", "SAP Business Data Cloud"],
      whenToUse: [
        "Lorsque la majorité des données analytiques vient de SAP et que leur contexte métier doit être conservé.",
        "Lorsque SAP Analytics Cloud est l’outil de restitution principal ou visé.",
        "Lorsqu’une sortie progressive de SAP BW est étudiée, domaine par domaine.",
        "À comparer avec une autre plateforme lorsque les données non-SAP, la science des données ou les traitements très volumineux dominent."
      ],
      approach: [
        { title: "Partir des décisions", text: "Choisir un domaine et quelques indicateurs prioritaires, avec leurs responsables, plutôt qu’un inventaire technique complet." },
        { title: "Vérifier les accès", text: "Contrôler les versions sources, les interfaces d’extraction disponibles, la connectivité et les droits d’utilisation prévus au contrat." },
        { title: "Construire un premier domaine", text: "Livrer un modèle de bout en bout, de la source au tableau de bord, avec réconciliation des chiffres par le métier." },
        { title: "Étendre avec des règles communes", text: "Généraliser les conventions d’espaces, de modélisation et de sécurité une fois éprouvées sur ce premier domaine." }
      ],
      relatedOffers: ["sap-enterprise-data", "business-intelligence", "data-governance"],
      relatedUseCases: ["migration-sap-bw-datasphere-databricks", "detection-anomalies-financieres", "controle-qualite-donnees"],
      faq: [
        { q: "SAP Datasphere remplace-t-il SAP BW ?", a: "Pas automatiquement. Il peut reprendre tout ou partie des usages d’un entrepôt BW, mais les règles de transformation, les historiques et les autorisations doivent être analysés. Une coexistence est souvent à prévoir pendant la transition." },
        { q: "Faut-il fédérer ou répliquer les données ?", a: "La fédération évite une copie mais dépend de la disponibilité et des performances de la source. La réplication stabilise les temps de réponse au prix d’un stockage et de flux à exploiter. Le choix se fait source par source." },
        { q: "Quelle différence entre SAP Datasphere et SAP Business Data Cloud ?", a: "SAP Datasphere est un service d’intégration et de modélisation des données. SAP Business Data Cloud est une offre plus large, dont Datasphere est l’un des composants aux côtés notamment de SAP Analytics Cloud." },
        { q: "Peut-on utiliser Power BI avec SAP Datasphere ?", a: "Oui, l’étude est possible, mais le mode de connexion, la reprise des mesures et l’application des droits doivent être vérifiés pour votre configuration. Certaines définitions peuvent devoir être recréées côté Power BI." },
        { q: "Combien de temps dure un projet SAP Datasphere ?", a: "Cela dépend du nombre de sources, de la complexité des règles et de la disponibilité des métiers pour valider les chiffres. Un premier domaine limité permet d’établir une estimation fondée sur votre contexte." }
      ],
      sources: [
        { label: "SAP Learning : les composants de SAP Business Data Cloud, dont Datasphere", url: "https://learning.sap.com/courses/positioning-sap-business-data-cloud-1/explaining-the-key-components-and-capabilities-of-sap-business-data-cloud" },
        { label: "SAP Learning : les flux de réplication dans SAP Datasphere", url: "https://learning.sap.com/courses/exploring-sap-datasphere-1/working-with-replication-flows_f38ca7cf-56b7-43a0-a8ae-62da2e0613b2" },
        { label: "Portail d’aide SAP", url: "https://help.sap.com/" }
      ]
    }
  },
  {
    type: "technology",
    slug: "sap-bw",
    title: "SAP BW",
    summary: "Évaluer, maintenir ou faire évoluer un entrepôt SAP BW ou BW/4HANA, en préservant les règles métier et en tenant compte des échéances de maintenance.",
    seoTitle: "Migration SAP BW et BW/4HANA : options et méthode",
    seoDescription: "SAP BW 7.5 : maintenance standard jusqu’à fin 2027. Comparez BW/4HANA, Datasphere, Business Data Cloud et Databricks selon votre existant.",
    data: {
      vendor: "SAP",
      heroTitle: "Décider de l’avenir de SAP BW avant que l’échéance ne décide pour vous",
      heroLede: "Un entrepôt SAP BW concentre souvent des années de règles de gestion. La question n’est pas seulement de savoir où aller, mais ce qui mérite d’être emporté.",
      overview: [
        "SAP a annoncé une maintenance de SAP BW 7.5 jusqu’à la fin de 2027, avec une maintenance étendue possible jusqu’en 2030. SAP BW/4HANA suit l’alignement de SAP S/4HANA, avec une maintenance annoncée jusqu’en 2040 au moins. Les conditions applicables à votre système se vérifient auprès de SAP et dans votre contrat.",
        "La fin de la maintenance standard n’arrête pas un système et n’impose pas une cible. Elle fixe un calendrier : inventaire, choix d’architecture, budget et migration demandent du temps, surtout lorsque les règles sont peu documentées.",
        "BDG aide à comparer les trajectoires sans parti pris de destination, puis à conduire la transition par domaines, avec une réconciliation des chiffres validée par les métiers."
      ],
      capabilities: [
        { title: "Audit de l’existant", text: "Recenser flux, objets, requêtes, chaînes de traitement et développements spécifiques, puis mesurer leur usage réel." },
        { title: "Tri du patrimoine", text: "Distinguer ce qui doit être conservé, simplifié, refondu ou arrêté, avec un responsable métier pour chaque domaine." },
        { title: "Comparaison des trajectoires", text: "Mettre en regard BW/4HANA, SAP Datasphere, SAP Business Data Cloud et une plateforme non-SAP selon le coût, le risque et les compétences." },
        { title: "Extraction et règles", text: "Documenter extracteurs, transformations et code ABAP afin que les règles de gestion survivent au changement d’outil." },
        { title: "Réconciliation", text: "Définir les jeux de comparaison, les tolérances et les validations avant toute bascule." },
        { title: "Continuité de service", text: "Maintenir la plateforme en place pendant la transition et planifier l’arrêt des composants devenus inutiles." }
      ],
      components: ["SAP BW", "SAP BW 7.5", "SAP BW/4HANA", "SAP HANA", "Requêtes BEx", "Extracteurs et ODP", "Chaînes de processus", "SAP Datasphere", "SAP Business Data Cloud"],
      whenToUse: [
        "Conserver et stabiliser BW lorsque la plateforme répond aux besoins et que le calendrier de maintenance le permet.",
        "Évoluer vers BW/4HANA lorsque le patrimoine est important, les compétences BW présentes et l’évolution fonctionnelle limitée.",
        "Reconstruire par domaines dans SAP Datasphere lorsque les modèles doivent être simplifiés et que l’écosystème SAP reste central.",
        "Étudier Databricks ou Microsoft Fabric lorsque les données non-SAP, l’IA ou l’ingénierie de données dominent les besoins futurs."
      ],
      approach: [
        { title: "Mesurer l’usage", text: "Identifier les requêtes et flux réellement consultés avant de discuter d’architecture : le périmètre à migrer en dépend." },
        { title: "Choisir par domaine", text: "Retenir une trajectoire pour chaque domaine, avec ses critères, ses dépendances et son responsable." },
        { title: "Prouver sur un pilote", text: "Reprendre un domaine complet, de l’extraction au rapport, pour mesurer l’effort réel et les écarts de chiffres." },
        { title: "Basculer puis arrêter", text: "Faire cohabiter les deux plateformes le temps des validations, puis retirer ce qui n’est plus utilisé." }
      ],
      relatedOffers: ["sap-enterprise-data", "data-platforms-engineering", "managed-services"],
      relatedUseCases: ["migration-sap-bw-datasphere-databricks", "migration-businessobjects-power-bi", "controle-qualite-donnees"],
      faq: [
        { q: "Quand s’arrête la maintenance de SAP BW 7.5 ?", a: "SAP indique une maintenance jusqu’à la fin de 2027, puis une maintenance étendue possible jusqu’en 2030. L’éligibilité et les conditions dépendent de votre contrat : faites-les confirmer par SAP." },
        { q: "Faut-il passer à SAP BW/4HANA avant d’aller dans le cloud ?", a: "Pas nécessairement. BW/4HANA est une option parmi d’autres. Une étape intermédiaire se justifie si elle réduit le risque ou le coût total, pas par principe." },
        { q: "Peut-on migrer SAP BW vers Databricks ?", a: "C’est possible à étudier, mais il s’agit surtout d’une refonte : les règles portées par BW sont à reconstruire et à réconcilier. Les droits d’extraction des données SAP doivent être vérifiés au préalable." },
        { q: "Que deviennent les requêtes BEx et les rapports existants ?", a: "Ils sont triés selon leur usage. Les rapports utiles sont reconstruits sur le nouveau modèle ; les autres sont archivés ou supprimés avec l’accord de leurs utilisateurs." },
        { q: "Par quoi commencer une migration SAP BW ?", a: "Par un inventaire des usages et des dépendances. Il révèle les objets inutilisés, les règles non documentées et les domaines à traiter en premier." }
      ],
      sources: [
        { label: "SAP : stratégie de maintenance de SAP NetWeaver, SAP BW et SAP BW/4HANA", url: "https://pages.community.sap.com/topics/abap/netweaver-maintenance-strategy" },
        { label: "Portail d’aide SAP", url: "https://help.sap.com/" }
      ]
    }
  },
  {
    type: "technology",
    slug: "sap-business-data-cloud",
    title: "SAP Business Data Cloud",
    summary: "Comprendre SAP Business Data Cloud (SAP BDC), évaluer sa place dans votre architecture et préparer un premier usage à partir de produits de données SAP.",
    seoTitle: "SAP Business Data Cloud (BDC) : conseil et intégration",
    seoDescription: "SAP BDC réunit Datasphere, SAP Analytics Cloud, SAP Databricks et SAP BW. Évaluez son intérêt, ses prérequis et son intégration à votre existant.",
    data: {
      vendor: "SAP",
      heroTitle: "SAP Business Data Cloud : juger l’offre sur vos usages",
      heroLede: "SAP BDC rassemble plusieurs services de données et d’analyse SAP dans une offre managée. Avant de s’engager, il faut savoir lesquels vous serviront et ce que vous possédez déjà.",
      overview: [
        "SAP Business Data Cloud est une offre SaaS entièrement gérée par SAP. Elle réunit SAP Datasphere, SAP Analytics Cloud, SAP HANA Cloud et SAP BW, avec SAP Databricks parmi ses composants et SAP Snowflake en extension.",
        "Son principe central est le produit de données : un jeu de données prêt à l’emploi, décrit, gouverné et porteur de son contexte métier. BDC Connect permet de partager ces produits avec d’autres plateformes, sans duplication, en s’appuyant sur des standards ouverts comme Delta Sharing.",
        "L’offre évolue vite. BDG aide à distinguer ce qui est disponible, ce qui est annoncé et ce qui répond à un besoin réel, puis à comparer cette voie avec les plateformes déjà en place."
      ],
      capabilities: [
        { title: "Étude d’opportunité", text: "Relier vos cas d’usage aux composants de l’offre et signaler ceux qui feraient double emploi avec vos plateformes." },
        { title: "Architecture cible", text: "Définir le rôle de Datasphere, SAP Analytics Cloud, Databricks et BW, ainsi que les frontières avec les plateformes non-SAP." },
        { title: "Produits de données", text: "Évaluer les produits fournis par SAP et concevoir ceux qui sont propres à votre entreprise, avec responsable et règles d’usage." },
        { title: "Partage avec Databricks", text: "Étudier l’échange de données entre SAP et une plateforme Databricks, et vérifier prérequis, sécurité et droits." },
        { title: "Trajectoire depuis SAP BW", text: "Examiner la place d’un entrepôt BW existant dans l’offre et les étapes d’une modernisation progressive." },
        { title: "Coûts et capacités", text: "Préparer les hypothèses de consommation et les questions contractuelles à poser à SAP avant l’engagement." }
      ],
      components: ["SAP Business Data Cloud", "SAP Datasphere", "SAP Analytics Cloud", "SAP Databricks", "SAP HANA Cloud", "SAP BW", "Produits de données", "BDC Connect", "SAP Snowflake"],
      whenToUse: [
        "Lorsque plusieurs services analytiques SAP sont déjà utilisés ou envisagés ensemble.",
        "Lorsque des équipes de science des données ont besoin de données SAP avec leur contexte métier.",
        "Lorsqu’une modernisation de SAP BW doit s’inscrire dans une architecture plus large.",
        "À différer lorsque le besoin se limite à quelques tableaux de bord ou qu’aucun usage prioritaire n’est identifié."
      ],
      approach: [
        { title: "Clarifier les usages", text: "Retenir deux ou trois décisions à améliorer et les données SAP et non-SAP qu’elles demandent." },
        { title: "Confronter à l’existant", text: "Recenser licences, plateformes et compétences, puis repérer les recouvrements et les manques." },
        { title: "Vérifier la disponibilité", text: "Contrôler avec SAP les fonctions, régions, versions sources et conditions commerciales nécessaires à votre scénario." },
        { title: "Tester à petite échelle", text: "Valider un produit de données et un usage complet avant de décider d’un déploiement plus large." }
      ],
      relatedOffers: ["sap-enterprise-data", "strategie-data-ia", "data-platforms-engineering"],
      relatedUseCases: ["migration-sap-bw-datasphere-databricks", "prevision-demande", "detection-anomalies-financieres"],
      faq: [
        { q: "Qu’est-ce que SAP Business Data Cloud (BDC) ?", a: "C’est une offre SaaS managée par SAP qui unifie et gouverne les données de l’entreprise. Elle réunit notamment SAP Datasphere, SAP Analytics Cloud, SAP HANA Cloud, SAP Databricks et SAP BW." },
        { q: "Quelle différence entre SAP Databricks et Databricks ?", a: "SAP Databricks est un composant de SAP Business Data Cloud. Une plateforme Databricks déjà en place est souscrite séparément ; BDC Connect vise à partager des données entre SAP et des plateformes tierces. Les fonctions exactes de chaque option sont à vérifier avant de choisir." },
        { q: "Qu’est-ce qu’un produit de données SAP ?", a: "Un jeu de données organisé et réutilisable, accompagné de ses métadonnées, de son contexte métier et de ses règles de gouvernance. Il évite que chaque projet réinterprète les tables sources." },
        { q: "SAP BDC est-il nécessaire pour utiliser l’IA sur des données SAP ?", a: "Non. D’autres architectures sont possibles. SAP BDC peut simplifier l’accès à des données SAP contextualisées, ce qui se compare aux solutions existantes, à leur coût et aux droits d’usage." },
        { q: "BDG est-il partenaire officiel de SAP ?", a: "Cette page ne revendique aucun partenariat officiel. SAP fait partie des environnements technologiques sur lesquels le cabinet intervient." }
      ],
      sources: [
        { label: "SAP Learning : composants de SAP Business Data Cloud", url: "https://learning.sap.com/courses/positioning-sap-business-data-cloud-1/explaining-the-key-components-and-capabilities-of-sap-business-data-cloud" },
        { label: "SAP Learning : capacités et bénéfices de SAP Business Data Cloud", url: "https://learning.sap.com/courses/positioning-sap-business-data-cloud-1/describing-the-key-capabilities-and-benefits-of-sap-business-data-cloud" },
        { label: "SAP Business Data Cloud", url: "https://www.sap.com/products/data-cloud.html" }
      ]
    }
  }
];
