import type { SeedItem, PageData } from '../types';

export const pages: SeedItem<PageData>[] = [
  {
    type: "page",
    slug: "a-propos",
    title: "À propos de Beaver Data Group",
    summary: "Beaver Data Group est un cabinet de conseil et d’ingénierie Data & IA, fondé en 2024, présent en France et au Maroc.",
    seoTitle: "À propos de Beaver Data Group | Conseil Data & IA",
    seoDescription: "Découvrez Beaver Data Group, cabinet de conseil et d’ingénierie Data & IA fondé en 2024, présent en France et au Maroc.",
    data: {
      eyebrow: "Le cabinet",
      heroTitle: "De la stratégie à l’exécution, une même exigence Data & IA",
      heroLede: "Fondé en 2024 par Reda Boutaa, Beaver Data Group accompagne les organisations dans la stratégie Data, l’intelligence artificielle, les plateformes modernes et la transformation digitale.",
      sections: [
        { title: "Un cabinet de conseil et d’ingénierie", paragraphs: ["Beaver Data Group intervient sur l’ensemble de la chaîne de valeur : éclairer les choix stratégiques, concevoir les architectures, construire les solutions et accompagner leur exploitation. L’objectif est de relier les décisions technologiques aux besoins des métiers.", "Notre champ d’intervention couvre la stratégie Data & IA, l’ingénierie des plateformes, la Business Intelligence, la gouvernance, l’intelligence artificielle et les environnements industriels."] },
        { title: "Une approche orientée mise en œuvre", paragraphs: ["Une feuille de route n’a de valeur que si elle peut être traduite en décisions, responsabilités et étapes réalisables. Nous cherchons à rendre explicites les dépendances, les prérequis, les risques et les résultats attendus avant d’engager les travaux.", "Les choix d’architecture tiennent compte de l’existant, des compétences, des exigences de sécurité et des modes d’exploitation. Les solutions ne sont pas présentées comme universelles : elles se construisent à partir du contexte de chaque organisation."] },
        { title: "Présence France et Maroc", paragraphs: ["Notre présence opérationnelle en France et au Maroc permet d’organiser une collaboration adaptée entre conseil, architecture, ingénierie et accompagnement opérationnel. Le dispositif est défini selon le périmètre et les besoins du client, sans présumer d’un modèle unique."] },
        { title: "Nos principes", items: [{ title: "Clarté", text: "Rendre les arbitrages, les responsabilités et les limites compréhensibles." }, { title: "Rigueur", text: "Traiter la qualité, la sécurité, la gouvernance et l’exploitation comme des composantes de la solution." }, { title: "Impact opérationnel", text: "Relier les travaux Data et IA à des processus, des décisions et des usages concrets." }] }
      ],
      relatedOffers: ["strategie-data-ia", "data-platforms-engineering", "intelligence-artificielle"],
      ctaLabel: "Parlons de votre projet"
    }
  },
  {
    type: "page",
    slug: "notre-fondateur",
    title: "Notre fondateur — Reda Boutaa",
    summary: "Reda Boutaa a fondé Beaver Data Group en 2024. Son parcours couvre la transformation Data, l’IA, les architectures d’entreprise et l’industrie.",
    seoTitle: "Reda Boutaa, fondateur de Beaver Data Group",
    seoDescription: "Le parcours de Reda Boutaa, fondateur de Beaver Data Group : stratégie Data & IA, architectures d’entreprise et industrie.",
    data: {
      eyebrow: "Fondateur",
      heroTitle: "Reda Boutaa, une expérience de transformation Data & IA",
      heroLede: "Fondateur et CEO de Beaver Data Group, Reda Boutaa met au service du cabinet un parcours de direction et de transformation dans la Data, l’intelligence artificielle et les organisations internationales.",
      sections: [
        { title: "Un parcours professionnel au service de la transformation", paragraphs: ["Avant de fonder Beaver Data Group en 2024, Reda Boutaa a exercé des responsabilités dans des environnements de conseil et d’entreprise, notamment chez Aperam, SAS Institute, Business & Decision et Amendis Consulting.", "Chez Aperam, son parcours a notamment inclus la direction mondiale de la Data. Ces expériences antérieures décrivent le parcours professionnel de Reda Boutaa ; les organisations citées ne sont pas présentées comme des clients de Beaver Data Group."] },
        { title: "Des sujets de direction aux architectures", paragraphs: ["Son expertise couvre la stratégie Data & IA, l’accompagnement des directions, la transformation d’organisations internationales et l’architecture d’entreprise. Elle comprend également la modernisation des systèmes décisionnels, le Data Engineering, la gouvernance des données, le cloud et les architectures Lakehouse.", "Son champ de travail inclut les enjeux industriels et la convergence OT/IT, l’IA générative et agentique, les Knowledge Graphs, les ontologies et l’optimisation des coûts technologiques."] },
        { title: "Une expérience à distinguer de l’activité de BDG", paragraphs: ["Les responsabilités et réalisations évoquées sur cette page relèvent du parcours professionnel personnel du fondateur. Elles ne constituent pas des références commerciales, des résultats de mission ni des indicateurs de performance de Beaver Data Group.", "Les personnes et équipes accompagnées ou managées dans ses fonctions antérieures ne sont pas les salariés de Beaver Data Group. Les indicateurs de carrière affichés sur le site sont présentés séparément et se rapportent exclusivement à son parcours professionnel."] },
        { title: "Une conviction de travail", paragraphs: ["La transformation Data et IA demande à la fois une compréhension des enjeux de direction, une architecture cohérente et une capacité d’exécution. Cette articulation guide l’approche de Beaver Data Group, de la définition des priorités à l’industrialisation des solutions."] }
      ],
      relatedOffers: ["strategie-data-ia", "sap-enterprise-data", "industrie-4-0"],
      ctaLabel: "Échanger avec Beaver Data Group"
    }
  },
  {
    type: "page",
    slug: "france-maroc",
    title: "Présence opérationnelle en France et au Maroc",
    summary: "Un modèle de collaboration France-Maroc associant conseil stratégique, architecture senior, ingénierie et accompagnement opérationnel.",
    seoTitle: "Beaver Data Group en France et au Maroc",
    seoDescription: "Découvrez le modèle de collaboration de Beaver Data Group entre la France et le Maroc pour les projets Data & IA.",
    data: {
      eyebrow: "Présence opérationnelle",
      heroTitle: "Une expertise internationale, une proximité opérationnelle",
      heroLede: "Beaver Data Group est présent en France et au Maroc. Cette organisation permet de composer des dispositifs de conseil, d’architecture et d’ingénierie adaptés aux enjeux des projets.",
      sections: [
        { title: "Deux ancrages, un cadre de travail commun", paragraphs: ["La présence en France et au Maroc s’inscrit dans une logique de collaboration entre les parties prenantes, et non dans une promesse de dispositif standard. Les responsabilités, les interactions et les modalités d’intervention sont définies en fonction du périmètre du projet.", "Le marché prioritaire du cabinet est la France. Des interventions peuvent également concerner la Belgique, le Luxembourg, la Suisse et le Maroc selon les besoins et les conditions de chaque mission."] },
        { title: "Associer les compétences au bon moment", items: [{ title: "Conseil stratégique", text: "Clarifier les priorités, les cas d’usage et la trajectoire de transformation avec les décideurs." }, { title: "Architecture senior", text: "Éclairer les options techniques et définir un cadre cohérent avec l’existant et les exigences." }, { title: "Ingénierie", text: "Concevoir et construire les composants Data et IA nécessaires aux usages retenus." }, { title: "Accompagnement opérationnel", text: "Préparer l’adoption, les responsabilités et les pratiques de fonctionnement des solutions." }] },
        { title: "Une collaboration adaptée au contexte", paragraphs: ["La composition d’une équipe, le lieu d’intervention et les modalités de coordination sont déterminés avec le client. Nous veillons à expliciter les interfaces, les contraintes de sécurité et les attentes de disponibilité avant le démarrage.", "Cette approche vise à concilier proximité avec les décideurs et capacité d’ingénierie, tout en maintenant une responsabilité claire sur les livrables et leur qualité."] }
      ],
      relatedOffers: ["managed-services", "data-platforms-engineering", "transformation-formation"],
      ctaLabel: "Étudier votre dispositif"
    }
  },
  {
    type: "page",
    slug: "partenaires",
    title: "Notre écosystème technologique",
    summary: "Les technologies que nous mobilisons sont choisies selon les besoins, l’architecture et les contraintes propres à chaque organisation.",
    seoTitle: "Notre écosystème technologique | Beaver Data Group",
    seoDescription: "Microsoft, Databricks, SAP et autres technologies : découvrez un écosystème mobilisé selon les besoins de chaque projet.",
    data: {
      eyebrow: "Technologies",
      heroTitle: "Notre écosystème technologique",
      heroLede: "Nous travaillons avec les plateformes et outils pertinents pour les enjeux de chaque projet. La présence d’une technologie dans cet écosystème ne signifie pas l’existence d’un partenariat officiel ou d’une certification.",
      sections: [
        { title: "Des choix guidés par l’architecture", paragraphs: ["Les environnements Data et IA combinent souvent plusieurs produits, systèmes historiques et services cloud. Le choix d’une solution doit tenir compte des usages, des contraintes d’intégration, des compétences disponibles, de la gouvernance et du coût d’exploitation.", "Notre démarche consiste à comparer les options pertinentes, à expliciter leurs compromis et à retenir une architecture proportionnée au besoin."] },
        { title: "Domaines technologiques", items: [{ title: "Microsoft", text: "Azure, Microsoft Fabric, Power BI, Azure Data Factory, Azure SQL, Microsoft Purview, Azure OpenAI et Azure DevOps." }, { title: "Databricks", text: "Azure Databricks, Lakehouse, Delta Lake, Unity Catalog, Databricks SQL, Mosaic AI et MLflow." }, { title: "SAP", text: "SAP ECC, SAP S/4HANA, SAP BW, SAP Datasphere, SAP Business Data Cloud, SAP Analytics Cloud et SAP BTP." }, { title: "Autres technologies", text: "Selon les besoins, l’écosystème peut aussi inclure AWS, Google Cloud, Snowflake, SAS, Oracle, Apache Spark, Kafka, Python, dbt, Kubernetes et Terraform." }] },
        { title: "Aucune affiliation implicite", paragraphs: ["Les marques et produits sont cités à titre de technologies de l’écosystème. Beaver Data Group ne revendique ici aucun statut de partenaire officiel, partenariat commercial ou certification. Tout statut éventuel devra être documenté avant d’être présenté comme tel."] }
      ],
      ctaLabel: "Parler de votre architecture"
    }
  },
  {
    type: "page",
    slug: "carrieres",
    title: "Carrières",
    summary: "Rejoignez les réflexions et les projets Data & IA de Beaver Data Group en adressant une candidature spontanée.",
    seoTitle: "Carrières et candidatures | Beaver Data Group",
    seoDescription: "Vous souhaitez contribuer aux projets Data & IA de Beaver Data Group ? Envoyez une candidature spontanée via le formulaire de contact.",
    data: {
      eyebrow: "Nous rejoindre",
      heroTitle: "Construire des solutions Data & IA utiles, avec exigence",
      heroLede: "Beaver Data Group intervient à la croisée du conseil, de l’architecture et de l’ingénierie. Nous sommes ouverts aux candidatures spontanées de professionnels souhaitant contribuer à ces sujets.",
      sections: [
        { title: "Des compétences au croisement des métiers et de la technologie", paragraphs: ["Les projets du cabinet abordent la stratégie Data, les plateformes, l’analytique, la gouvernance, l’IA et les usages industriels. Ils demandent de savoir comprendre un contexte, formuler des choix techniques et les traduire en réalisations maintenables.", "Nous accordons de l’importance à la qualité d’analyse, à la communication avec les métiers et à la capacité à travailler de manière structurée dans des environnements en évolution."] },
        { title: "Candidature spontanée", paragraphs: ["Aucune offre d’emploi n’est publiée sur cette page. Pour nous présenter votre parcours et vos domaines d’expertise, adressez une candidature spontanée en utilisant le formulaire de contact.", "Merci de limiter les informations transmises à ce qui est utile à l’examen de votre candidature et de ne pas inclure de données sensibles ou confidentielles."] },
        { title: "Échanger avec l’équipe", paragraphs: ["Indiquez les types de missions qui vous intéressent, votre expérience et vos disponibilités générales. Les candidatures sont examinées au regard des besoins et des opportunités, sans garantie de réponse positive ni de poste ouvert."] }
      ],
      ctaLabel: "Envoyer une candidature via /contact"
    }
  },
  {
    type: "page",
    slug: "mentions-legales",
    title: "Mentions légales",
    summary: "Informations légales relatives à l’édition, à la publication et à l’hébergement du site Beaver Data Group.",
    seoTitle: "Mentions légales | Beaver Data Group",
    seoDescription: "Consultez les informations légales relatives à l’éditeur, au directeur de publication et à l’hébergement du site.",
    data: {
      eyebrow: "Informations juridiques",
      heroTitle: "Mentions légales",
      heroLede: "Les informations d’identification de l’éditeur et de publication sont administrées dans les paramètres du site.",
      sections: [
        { title: "Éditeur du site", paragraphs: ["Le site est édité par l’entité identifiée dans les informations légales affichées sur cette page. Sa dénomination, sa forme juridique, son capital social, son numéro d’immatriculation, son numéro de TVA et son siège social sont renseignés par l’éditeur dans les paramètres administratifs du site."] },
        { title: "Direction de la publication", paragraphs: ["Le directeur ou la directrice de publication ainsi que les coordonnées de publication figurent dans les informations légales communiquées par l’éditeur."] },
        { title: "Hébergement", paragraphs: ["Les coordonnées de l’hébergeur du site sont indiquées dans les informations légales administrées par l’éditeur."] },
        { title: "Propriété intellectuelle", paragraphs: ["Les contenus éditoriaux, éléments graphiques et signes distinctifs publiés sur ce site sont protégés par les règles applicables de propriété intellectuelle, sous réserve des droits de tiers. Toute reproduction ou réutilisation substantielle doit faire l’objet d’une autorisation préalable lorsqu’elle est requise.", "Les noms et marques de tiers cités le sont à des fins descriptives. Leur mention ne signifie pas l’existence d’une affiliation ou d’un partenariat officiel."] },
        { title: "Responsabilité et liens externes", paragraphs: ["Les informations du site sont fournies à titre général et ne constituent pas un conseil adapté à une situation particulière. L’éditeur s’efforce de maintenir des contenus pertinents, sans garantir l’absence d’erreur ou la disponibilité permanente du site.", "Les liens vers des sites tiers sont proposés pour faciliter l’accès à des ressources externes. L’éditeur n’est pas responsable du contenu ni des pratiques de ces sites."] },
        { title: "Contact", paragraphs: ["Pour toute question concernant le site ou ses mentions légales, utilisez le formulaire de contact."] }
      ]
    }
  },
  {
    type: "page",
    slug: "politique-confidentialite",
    title: "Politique de confidentialité",
    summary: "Comment les données des formulaires de contact et de diagnostic sont utilisées, conservées et protégées.",
    seoTitle: "Politique de confidentialité | Beaver Data Group",
    seoDescription: "Découvrez les données collectées via les formulaires, leurs finalités, durées de conservation et vos droits.",
    data: {
      eyebrow: "Données personnelles",
      heroTitle: "Politique de confidentialité",
      heroLede: "Cette politique explique les traitements de données personnelles associés à la consultation du site et à l’utilisation des formulaires de contact et de diagnostic Data & IA.",
      sections: [
        { title: "Responsable et périmètre", paragraphs: ["Le responsable du traitement est l’entité éditrice identifiée dans les informations légales du site. Cette politique concerne notamment les informations transmises par les formulaires de contact et de diagnostic, ainsi que les données techniques strictement nécessaires au fonctionnement du site.", "Les informations saisies dans un formulaire peuvent comprendre des coordonnées professionnelles, le contenu d’une demande et des réponses relatives au diagnostic. Ne transmettez pas de données sensibles, de secrets d’authentification ou d’informations confidentielles qui ne sont pas nécessaires à votre demande."] },
        { title: "Finalités et bases légales", items: [{ title: "Répondre aux demandes", text: "Les données du formulaire de contact sont utilisées pour traiter et suivre la demande, sur la base des démarches précontractuelles sollicitées ou de l’intérêt légitime à répondre aux échanges professionnels." }, { title: "Réaliser un diagnostic", text: "Les réponses au diagnostic servent à produire le résultat demandé et, lorsque nécessaire, à permettre le suivi de la demande ; le traitement repose sur l’exécution de la demande de l’utilisateur et, pour le suivi, sur l’intérêt légitime." }, { title: "Communications commerciales facultatives", text: "Une prospection électronique n’est effectuée que si la personne a donné un consentement distinct lorsqu’il est requis. Le consentement est facultatif et peut être retiré à tout moment." }, { title: "Sécurité et administration", text: "Les données techniques nécessaires à la sécurité et au fonctionnement du site peuvent être traitées sur la base de l’intérêt légitime, dans les limites requises." }] },
        { title: "Destinataires et services utilisés", paragraphs: ["Les données sont accessibles aux personnes habilitées à traiter les demandes et aux prestataires techniques nécessaires au fonctionnement du site, dans la mesure de leurs missions. Le site et sa base de données sont hébergés sur un serveur privé virtuel fourni par Hostinger. Aucun service tiers d’authentification, de mesure d’audience ou de publicité n’est utilisé.", "Les données ne sont pas vendues. Toute transmission à un destinataire ou transfert hors de l’Espace économique européen, lorsqu’il est applicable, doit être encadré conformément aux exigences de protection des données."] },
        { title: "Durée de conservation", paragraphs: ["Les demandes de contact et de diagnostic sont conservées pendant 36 mois au maximum à compter du dernier échange pertinent, sauf obligation légale ou nécessité de traiter un litige. Cette durée est configurable par l’administration du site. Les données conservées à des fins de prospection, lorsqu’un consentement valide a été recueilli, sont limitées à la durée applicable au regard de la relation et des règles en vigueur.", "Les données nécessaires à la sécurité ou à l’administration peuvent suivre des durées distinctes, proportionnées à leur finalité et aux obligations applicables."] },
        { title: "Vos droits", paragraphs: ["Selon les conditions prévues par la réglementation, vous pouvez demander l’accès à vos données, leur rectification, leur effacement, la limitation du traitement, vous opposer à certains traitements ou demander la portabilité des données concernées. Vous pouvez retirer votre consentement à la prospection à tout moment, sans remettre en cause les traitements antérieurs fondés sur celui-ci.", "Pour exercer vos droits, adressez votre demande au contact de publication indiqué dans les informations légales ou utilisez le formulaire de contact en précisant l’objet de votre demande. Un justificatif d’identité ne sera demandé qu’en cas de doute raisonnable sur l’identité du demandeur. Vous pouvez également adresser une réclamation à la CNIL (www.cnil.fr)."] },
        { title: "Sécurité et mise à jour", paragraphs: ["Des mesures techniques et organisationnelles adaptées sont mises en œuvre pour limiter les accès non autorisés et protéger les informations. Aucun mode de transmission ou de stockage ne peut toutefois être présenté comme garantissant une sécurité absolue.", "Cette politique peut être mise à jour pour refléter l’évolution du site, des traitements ou des obligations applicables. La version publiée sur cette page est celle en vigueur."] }
      ]
    }
  },
  {
    type: "page",
    slug: "gestion-cookies",
    title: "Gestion des cookies",
    summary: "Le site n’utilise pas de traceurs publicitaires ou analytiques ; il recourt uniquement aux éléments nécessaires décrits ici.",
    seoTitle: "Gestion des cookies | Beaver Data Group",
    seoDescription: "Informations sur les cookies essentiels à l’administration et le stockage de session des paramètres de campagne.",
    data: {
      eyebrow: "Confidentialité",
      heroTitle: "Gestion des cookies et traceurs",
      heroLede: "Le site ne dépose pas de traceurs publicitaires ni de cookies d’analyse d’audience. Les seuls mécanismes décrits ci-dessous répondent à des besoins fonctionnels limités.",
      sections: [
        { title: "Cookies strictement nécessaires", paragraphs: ["L’espace d’administration peut utiliser des cookies essentiels à l’authentification et à la sécurité de la session. Ils ne concernent que les personnes habilitées qui s’y connectent et ne sont pas utilisés pour suivre les visiteurs à des fins publicitaires ou analytiques.", "Ces cookies étant nécessaires au fonctionnement du service demandé par l’administrateur, ils ne sont pas soumis au consentement préalable dans les conditions prévues par la réglementation applicable."] },
        { title: "Paramètres de campagne en stockage de session", paragraphs: ["Le site peut conserver temporairement dans le stockage de session du navigateur certains paramètres de campagne afin de les rattacher à une demande envoyée par formulaire. Ces informations restent dans la session du navigateur et servent uniquement à contextualiser la soumission ; elles ne constituent pas un dispositif de mesure d’audience.", "Le stockage de session est supprimé à la fin de la session du navigateur, sous réserve du fonctionnement propre de celui-ci."] },
        { title: "Aucun traceur publicitaire ou analytique", paragraphs: ["Le site ne met pas en place de cookies publicitaires ni de traceurs d’analyse d’audience. Si ces pratiques évoluent, l’information et, le cas échéant, le recueil du consentement seront adaptés avant leur mise en œuvre."] },
        { title: "Paramétrage du navigateur", paragraphs: ["Les réglages du navigateur permettent de consulter ou supprimer les cookies et de limiter leur dépôt. Le blocage des cookies essentiels peut empêcher l’accès à l’espace d’administration, sans affecter l’accès public aux contenus du site."] }
      ]
    }
  }
];

export const innovation: SeedItem<PageData>[] = [
  {
    type: "innovation",
    slug: "agents-ia",
    title: "Agents IA et orchestration multi-agents",
    summary: "Étudier des agents spécialisés capables d’assister des processus d’entreprise, avec outils, règles, supervision humaine et traçabilité.",
    seoTitle: "Agents IA en entreprise : conception et supervision",
    seoDescription: "Explorez les architectures d’agents IA, l’orchestration multi-agents et les mécanismes de contrôle humain.",
    data: {
      eyebrow: "Beaver Data Group Innovation",
      heroTitle: "Des agents IA reliés aux données et aux règles de l’entreprise",
      heroLede: "Les agents peuvent enchaîner des étapes et utiliser des outils pour contribuer à des tâches définies. Leur autonomie doit rester proportionnée au risque, au contexte et aux contrôles disponibles.",
      sections: [
        { title: "De l’assistant à l’agent", paragraphs: ["Un assistant répond à une demande ; un agent peut également planifier une séquence, appeler des outils autorisés et vérifier certaines conditions. Cette capacité ne signifie ni autonomie générale ni fiabilité garantie.", "L’intérêt se mesure sur un processus délimité : données accessibles, actions permises, critères de réussite, cas d’escalade et responsabilité de validation doivent être définis avant l’expérimentation."] },
        { title: "Orchestrer sans perdre le contrôle", items: [{ title: "Agents spécialisés", text: "Répartir des tâches identifiables entre composants spécialisés, avec des entrées et sorties explicites." }, { title: "Règles et contrôles", text: "Encadrer les outils et actions par des règles déterministes, des permissions et des validations." }, { title: "Supervision humaine", text: "Prévoir une revue ou une approbation humaine lorsque l’action, l’incertitude ou le risque le justifie." }, { title: "Traçabilité", text: "Conserver les informations nécessaires pour comprendre les étapes et examiner les décisions." }] },
        { title: "Démonstrateur en mode simulation", paragraphs: ["Un démonstrateur d’analyse des anomalies industrielles peut illustrer un flux allant d’un signal fictif à une hypothèse documentée, puis à une recommandation soumise à validation. Il s’agit d’une simulation sur données fictives, et non d’un résultat de production ni d’une connexion à un système industriel.", "Les agents ne doivent pas commander directement des équipements critiques. Toute intégration réelle exige une analyse distincte de sécurité, des responsabilités et des frontières entre aide à la décision et contrôle industriel."] },
        { title: "Chemin d’expérimentation", bullets: ["Sélectionner une tâche répétable et décrire ses critères de qualité.", "Définir les données et outils accessibles, ainsi que les actions interdites.", "Tester les scénarios habituels, les erreurs et les cas d’escalade.", "Évaluer la charge de supervision et le coût total avant toute décision d’industrialisation."] }
      ],
      relatedOffers: ["intelligence-artificielle", "industrie-4-0", "data-governance"],
      ctaLabel: "Évaluer un cas d’usage agentique"
    }
  },
  {
    type: "innovation",
    slug: "knowledge-graphs",
    title: "Knowledge Graphs et ontologies d’entreprise",
    summary: "Relier les entités, concepts et règles métier afin de rendre les connaissances d’entreprise plus explicites et exploitables.",
    seoTitle: "Knowledge Graphs et ontologies d’entreprise | BDG",
    seoDescription: "Reliez données et concepts métier avec des Knowledge Graphs et ontologies adaptés aux usages d’entreprise.",
    data: {
      eyebrow: "Beaver Data Group Innovation",
      heroTitle: "Donner du contexte aux données grâce aux connaissances métier",
      heroLede: "Un Knowledge Graph représente des entités et leurs relations. Une ontologie explicite les concepts et règles d’un domaine ; ensemble, ils peuvent améliorer la recherche et l’interprétation des données.",
      sections: [
        { title: "Au-delà de la recherche par mots-clés", paragraphs: ["Dans une organisation, une même notion peut porter plusieurs noms et dépendre d’un contexte métier. Un graphe de connaissances rend explicites les liens entre objets, processus et documents, à condition que son périmètre et ses règles soient maîtrisés.", "Cette couche sémantique peut compléter les bases relationnelles, les catalogues et les moteurs de recherche. Elle ne remplace pas automatiquement les systèmes sources ni les responsabilités de gouvernance."] },
        { title: "Concevoir un modèle sémantique utile", items: [{ title: "Délimiter le domaine", text: "Choisir les questions métier à servir et les concepts réellement nécessaires." }, { title: "Définir les concepts", text: "Établir des définitions, relations et règles compréhensibles par les parties prenantes." }, { title: "Relier aux sources", text: "Documenter les correspondances, la provenance et les limites des données intégrées." }, { title: "Faire évoluer avec gouvernance", text: "Attribuer les responsabilités de validation et gérer les changements de sens ou de structure." }] },
        { title: "GraphRAG et recherche augmentée", paragraphs: ["Dans certaines architectures, un Knowledge Graph peut compléter la recherche documentaire en apportant des relations explicites entre entités. Le choix entre RAG, GraphRAG ou une recherche plus simple dépend de la nature des questions, de la qualité des données et du besoin de traçabilité.", "La présence d’un graphe ne garantit pas à elle seule des réponses exactes : les sources, les liens, la fraîcheur des données et les résultats doivent être évalués."] },
        { title: "Applications possibles", bullets: ["Naviguer entre équipements, incidents, pièces et documentation dans un contexte industriel.", "Rapprocher des entités métier et leurs définitions à travers plusieurs systèmes.", "Contextualiser une recherche documentaire ou une analyse assistée par IA.", "Rendre explicites les dépendances nécessaires à l’analyse d’un processus."] }
      ],
      relatedOffers: ["data-governance", "intelligence-artificielle", "data-platforms-engineering"],
      ctaLabel: "Étudier une couche sémantique"
    }
  },
  {
    type: "innovation",
    slug: "decision-intelligence",
    title: "Decision Intelligence",
    summary: "Relier données, analyses, règles et responsabilités aux décisions opérationnelles que l’organisation cherche à améliorer.",
    seoTitle: "Decision Intelligence : relier données et décisions",
    seoDescription: "Structurez une approche de Decision Intelligence reliant indicateurs, règles, scénarios et décisions métier.",
    data: {
      eyebrow: "Beaver Data Group Innovation",
      heroTitle: "Concevoir la chaîne qui relie données et décisions",
      heroLede: "La Decision Intelligence examine comment les données, les modèles, les règles et les personnes contribuent à une décision. Son point de départ est la décision à éclairer, pas la technologie à déployer.",
      sections: [
        { title: "Partir d’une décision réelle", paragraphs: ["Une organisation peut disposer de nombreux indicateurs sans savoir clairement quelle décision ils doivent éclairer, qui en est responsable et quelle action en découle. La démarche consiste à expliciter ce lien et à identifier les informations qui sont réellement utiles.", "Il faut distinguer l’aide à la décision de l’automatisation d’une décision. Le niveau d’automatisation dépend du risque, des règles applicables, de la qualité des données et de la capacité à superviser le résultat."] },
        { title: "Une chaîne de décision explicite", items: [{ title: "Contexte", text: "Décrire la situation, les objectifs, les contraintes et les acteurs impliqués." }, { title: "Éléments probants", text: "Identifier les données, leur fraîcheur, leur qualité et les hypothèses nécessaires." }, { title: "Règles et analyses", text: "Combiner indicateurs, scénarios et règles métier sans masquer l’incertitude." }, { title: "Décision et action", text: "Clarifier le décideur, les actions possibles et les conditions de revue." }] },
        { title: "Évaluer la valeur et les risques", paragraphs: ["Les critères d’évaluation doivent refléter la qualité de la décision et ses conséquences : délai, cohérence, capacité de contestation, conformité aux règles ou effets sur l’activité. Un indicateur de modèle ne suffit pas à mesurer à lui seul la valeur d’un processus décisionnel.", "La traçabilité des données et des règles, la supervision humaine et l’analyse des cas limites font partie de la conception lorsque les enjeux le demandent."] },
        { title: "Démonstrateur en mode simulation", paragraphs: ["Un exemple de simulation peut présenter une décision fictive de priorisation d’intervention à partir de signaux, de règles et d’un niveau de confiance. Les données sont fictives ; la démonstration illustre un raisonnement possible et ne constitue ni une recommandation opérationnelle ni un résultat client."] }
      ],
      relatedOffers: ["strategie-data-ia", "business-intelligence", "intelligence-artificielle"],
      ctaLabel: "Clarifier une décision métier"
    }
  }
];
