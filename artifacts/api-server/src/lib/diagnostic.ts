/**
 * Deterministic maturity self-assessment.
 * 12 questions, one per dimension, answered 0..4.
 * Dimension score = answer x 25. Global score = round(sum of answers / 48 x 100).
 */
type Q = { id: string; dimension: string; text: string; options: string[]; offer: string; title: string; advice: string };

const q = (id: string, dimension: string, text: string, options: string[], offer: string, title: string, advice: string): Q =>
  ({ id, dimension, text, options, offer, title, advice });

export const QUESTIONS: Q[] = [
  q("strategy", "Stratégie", "Comment est définie votre stratégie Data & IA ?",
    ["Aucune stratégie formalisée", "Des initiatives isolées selon les équipes", "Une feuille de route existe, encore peu partagée", "Une feuille de route validée par la direction et suivie", "Une stratégie intégrée au plan d'entreprise et révisée régulièrement"],
    "strategie-data-ia", "Formaliser une feuille de route Data & IA", "Alignez les priorités Data & IA sur les objectifs métiers, avec un sponsor de direction et des jalons mesurables."),
  q("governance", "Gouvernance", "Comment les responsabilités sur les données sont-elles organisées ?",
    ["Personne n'est clairement responsable", "La DSI gère les incidents au cas par cas", "Des référents existent sur certains domaines", "Des Data Owners et Stewards sont nommés sur les domaines clés", "La gouvernance est outillée, pilotée et appliquée partout"],
    "data-governance", "Nommer des responsables de données", "Commencez par les domaines les plus critiques : Data Owners, définitions communes, catalogue et règles d'accès."),
  q("architecture", "Architecture", "Quel est l'état de votre plateforme de données ?",
    ["Données dispersées dans les applications et fichiers", "Un entrepôt historique couvrant peu de domaines", "Une plateforme centrale en cours de déploiement", "Une plateforme cloud ou hybride partagée par plusieurs métiers", "Une plateforme modulaire, automatisée et orientée produits de données"],
    "data-platforms-engineering", "Définir l'architecture cible", "Cartographiez les flux existants puis construisez une trajectoire de modernisation par lots, avec décommissionnement planifié."),
  q("quality", "Qualité des données", "Comment contrôlez-vous la qualité des données ?",
    ["Les erreurs sont découvertes par les utilisateurs", "Des corrections manuelles ponctuelles", "Des contrôles sur quelques flux critiques", "Des contrôles automatisés avec indicateurs suivis", "Une observabilité complète avec engagements de qualité"],
    "data-governance", "Automatiser les contrôles de qualité", "Définissez des règles sur les données critiques, mesurez-les à chaque chargement et assignez la correction à la source."),
  q("bi", "Business Intelligence", "Comment vos équipes accèdent-elles aux indicateurs ?",
    ["Extractions et tableurs manuels", "Rapports produits à la demande par l'IT", "Des tableaux de bord pour certaines fonctions", "Des modèles sémantiques partagés et du self-service encadré", "Des indicateurs fiables, gouvernés et utilisés au quotidien partout"],
    "business-intelligence", "Unifier les indicateurs", "Construisez un modèle sémantique commun pour les indicateurs de pilotage avant de multiplier les rapports."),
  q("ai", "Intelligence artificielle", "Où en êtes-vous dans l'usage de l'IA ?",
    ["Aucun cas d'usage", "Quelques expérimentations", "Un ou plusieurs pilotes évalués avec les métiers", "Des solutions en production sur certains processus", "Un portefeuille de solutions IA suivi et intégré aux opérations"],
    "intelligence-artificielle", "Prioriser des cas d'usage IA", "Sélectionnez peu de cas d'usage à valeur vérifiable, avec des données disponibles et un responsable métier."),
  q("security", "Sécurité", "Comment protégez-vous les données et les usages de l'IA ?",
    ["Pas de règles spécifiques", "Des accès gérés application par application", "Des données classifiées en partie et des accès revus", "Classification, moindre privilège et journalisation généralisés", "Sécurité intégrée dès la conception, auditée et testée"],
    "data-governance", "Renforcer la protection des données", "Classifiez les données sensibles, appliquez le moindre privilège et encadrez l'usage des outils d'IA générative."),
  q("skills", "Compétences", "Quel est le niveau de compétences Data & IA de vos équipes ?",
    ["Très peu de compétences internes", "Quelques experts isolés", "Une équipe Data constituée", "Une équipe solide et des métiers formés", "Des parcours de montée en compétences continus à tous les niveaux"],
    "transformation-formation", "Développer les compétences", "Construisez des parcours distincts pour dirigeants, métiers et équipes techniques, adossés à des cas réels."),
  q("organisation", "Organisation", "Comment l'organisation Data est-elle structurée ?",
    ["Aucune organisation dédiée", "La Data est une activité secondaire de l'IT", "Une équipe centrale traite les demandes", "Un modèle opératoire clair entre central et métiers", "Des équipes pluridisciplinaires responsables de produits de données"],
    "strategie-data-ia", "Clarifier le modèle opératoire", "Définissez les rôles, les instances et la répartition entre équipe centrale et domaines métiers."),
  q("industrialisation", "Industrialisation", "Comment les solutions sont-elles mises et maintenues en production ?",
    ["Manuellement, sans processus", "Des scripts et procédures propres à chaque projet", "Gestion de versions et déploiements partiellement automatisés", "CI/CD, tests et supervision sur la plupart des projets", "DataOps, MLOps et LLMOps généralisés"],
    "managed-services", "Industrialiser les livraisons", "Mettez en place gestion de versions, tests, déploiement automatisé et supervision avant de passer à l'échelle."),
  q("value", "Mesure de la valeur", "Comment mesurez-vous la valeur créée ?",
    ["Elle n'est pas mesurée", "Des estimations au lancement uniquement", "Des indicateurs sur certains projets", "Des business cases suivis après mise en production", "Un pilotage de portefeuille par la valeur et les coûts"],
    "strategie-data-ia", "Mesurer la valeur", "Fixez pour chaque initiative une situation de référence, des indicateurs et un responsable du suivi."),
  q("adoption", "Adoption", "Les solutions Data & IA sont-elles utilisées par les métiers ?",
    ["Très peu", "Par quelques utilisateurs avancés", "Par certaines équipes", "Largement, avec un accompagnement dédié", "Elles sont intégrées aux rituels et aux décisions"],
    "transformation-formation", "Ancrer les usages", "Impliquez les utilisateurs dès la conception et suivez l'usage réel des solutions livrées."),
];

const LEVELS = [
  { max: 20, label: "Initial", text: "Les fondations restent à poser. La priorité est de choisir quelques objectifs clairs et de sécuriser les données essentielles." },
  { max: 40, label: "En développement", text: "Des initiatives existent. Il s'agit maintenant de les coordonner autour d'une feuille de route et de responsabilités claires." },
  { max: 60, label: "Structuré", text: "Les bases sont en place. Le passage à l'échelle dépend de la qualité des données, de l'industrialisation et de l'adoption." },
  { max: 80, label: "Avancé", text: "Vous disposez d'un socle solide. Concentrez-vous sur la mesure de la valeur et l'intégration de l'IA aux processus." },
  { max: 100, label: "Optimisé", text: "La Data et l'IA sont intégrées à vos opérations. L'enjeu est l'amélioration continue, la maîtrise des coûts et des risques." },
];

export const METHOD =
  "Auto-évaluation indicative : 12 questions notées de 0 à 4, une par dimension. Score global = somme des réponses / 48 x 100, arrondi. Niveaux : 0-20 Initial, 21-40 En développement, 41-60 Structuré, 61-80 Avancé, 81-100 Optimisé.";

export const publicQuestions = () =>
  QUESTIONS.map(({ id, dimension, text, options }) => ({ id, dimension, text, options: options.map((label, value) => ({ value, label })) }));

export function score(id: string, answers: Record<string, number>) {
  for (const question of QUESTIONS) {
    const v = answers[question.id];
    if (!Number.isInteger(v) || v! < 0 || v! > 4) throw new RangeError(`Réponse manquante ou invalide : ${question.id}`);
  }
  const total = QUESTIONS.reduce((sum, x) => sum + answers[x.id]!, 0);
  const value = Math.round((total / (QUESTIONS.length * 4)) * 100);
  const level = LEVELS.find((l) => value <= l.max)!;
  // Weakest dimensions first; ties keep questionnaire order. Fully mature dimensions need no advice.
  const weakest = QUESTIONS.filter((x) => answers[x.id]! < 4).sort((a, b) => answers[a.id]! - answers[b.id]!).slice(0, 3);
  return {
    id,
    score: value,
    level: level.label,
    levelDescription: level.text,
    dimensions: QUESTIONS.map((x) => ({ dimension: x.dimension, score: answers[x.id]! * 25 })),
    recommendations: weakest.map((x) => ({ dimension: x.dimension, title: x.title, text: x.advice, offerSlug: x.offer })),
    recommendedOffers: [...new Set(weakest.map((x) => x.offer))],
    method: METHOD,
  };
}
