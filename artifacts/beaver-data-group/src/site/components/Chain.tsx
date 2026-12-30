import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface ChainNode { label: string; title: string; text: string; points: string[] }

/** Interactive architecture chain. Horizontal on wide screens, vertical on phones. */
export function Chain({ nodes, label, dark, enabled, id }: { nodes: ChainNode[]; label: string; dark?: boolean; enabled?: number[]; id: string }) {
  const [active, setActive] = useState(0);
  const isOn = (i: number) => !enabled || enabled.includes(i);
  const index = isOn(active) ? active : (enabled?.[0] ?? 0);
  const node = nodes[index];
  const cols = nodes.length;
  return (
    <div>
      <div role="group" aria-label={label} className="relative lg:grid lg:gap-0" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        <span aria-hidden className={cn('absolute bottom-6 left-[1.1rem] top-6 w-0.5 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[1.1rem] lg:h-0.5 lg:w-auto', dark ? 'bg-navy-3' : 'bg-line')} />
        {nodes.map((n, i) => {
          const on = isOn(i);
          const current = i === index;
          return (
            <button
              key={n.label} type="button" aria-pressed={current} aria-controls={`${id}-detail`} disabled={!on} onClick={() => setActive(i)}
              data-testid={`button-${id}-${i}`}
              className={cn('group relative flex w-full items-center gap-4 py-2.5 pr-4 text-left lg:flex-col lg:items-start lg:gap-5 lg:py-0', !on && 'opacity-35')}
            >
              <span aria-hidden className={cn('relative z-10 grid size-9 shrink-0 rotate-45 place-items-center border-2 transition-all duration-300 group-hover:border-electric',
                current ? 'scale-100 border-electric bg-electric' : cn('scale-[.72]', dark ? 'border-frost/60 bg-navy' : 'border-steel/60 bg-background'))}>
                <span className={cn('size-2 transition-colors', current ? 'bg-[#fdfeff]' : on ? 'bg-electric' : 'bg-transparent')} />
              </span>
              <span className={cn('font-display text-[1.02rem] font-semibold leading-snug tracking-tight transition-colors', current ? (dark ? 'text-mist' : 'text-electric-deep') : dark ? 'text-frost group-hover:text-mist' : 'text-ink group-hover:text-electric')}>{n.label}</span>
            </button>
          );
        })}
      </div>
      <div id={`${id}-detail`} aria-live="polite" className={cn('mt-10 border-l-[3px] border-electric pl-6 md:pl-10', dark ? 'text-mist' : 'text-ink')}>
        <div key={`${index}-${node.title}`} className="fade-swap grid gap-6 md:grid-cols-2 md:gap-14">
          <div>
            <h3 className="t-h3">{node.title}</h3>
            <p className={cn('mt-3 leading-relaxed', dark ? 'text-frost' : 'text-steel')}>{node.text}</p>
          </div>
          <ul className="space-y-2.5 md:pt-1">{node.points.map((p) => <li key={p} className="tick leading-relaxed">{p}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}

export const INDUSTRY_CHAIN: ChainNode[] = [
  { label: 'Machines et capteurs', title: 'Le signal, à la source', text: "Vibrations, températures, débits, images : la valeur d'un modèle dépend d'abord de la qualité et de l'horodatage de ce qui est mesuré.", points: ['Inventaire des points de mesure et de leur criticité', 'Capteurs IIoT ajoutés là où la mesure manque', 'Synchronisation des horloges'] },
  { label: 'PLC / SCADA', title: 'Le contrôle-commande reste souverain', text: "Les automates pilotent et protègent l'installation. Les données sont lues sans jamais interférer avec les boucles de sécurité.", points: ['Collecte par OPC-UA ou MQTT, en lecture', 'Zones et conduits entre réseaux OT et IT', 'Historisation des séries temporelles'] },
  { label: 'MES', title: 'Le contexte de production', text: "Un signal isolé dit peu. Rattaché à un ordre de fabrication, une nuance et une équipe, il devient exploitable.", points: ['Généalogie lots, bobines et pièces', "Modèle d'information aligné sur ISA-95", 'TRS, arrêts et non-conformités qualifiés'] },
  { label: 'Plateforme Data', title: 'Une base commune OT et IT', text: "Données de procédé, qualité, maintenance et ERP se rejoignent dans un modèle industriel unifié, gouverné et documenté.", points: ['Flux batch et temps réel', 'Contrôles de qualité à chaque étape', 'Produits de données réutilisables par site'] },
  { label: 'Intelligence artificielle', title: 'Des modèles suivis dans la durée', text: "Prédire une dérive, repérer un défaut, expliquer une perte matière : chaque modèle est évalué, versionné et surveillé.", points: ['Maintenance prédictive et inspection visuelle', 'Analyse des causes racines', 'Détection de dérive et réentraînement contrôlé'] },
  { label: 'Décisions opérationnelles', title: "L'opérateur décide", text: "La recommandation arrive au poste, avec son explication et son niveau de confiance. La décision reste humaine et tracée.", points: ['Alertes hiérarchisées et justifiées', 'Retour terrain intégré au modèle', 'Mesure des gains sur des indicateurs partagés'] },
];

export const INNOVATION_CHAIN: ChainNode[] = [
  { label: 'Sources de données', title: "Les systèmes de l'entreprise", text: "ERP, MES, CRM, GED, capteurs : l'agent part de vos données réelles, avec les droits de la personne qui l'interroge.", points: ['Connecteurs en lecture par défaut', 'Droits hérités des systèmes sources', 'Inventaire des données sensibles'] },
  { label: 'Plateforme Data', title: 'Des données fiables avant des réponses', text: 'Les données sont historisées, contrôlées et documentées. Un agent ne corrige pas une donnée fausse, il la propage.', points: ['Lakehouse gouverné', 'Contrôles de qualité automatisés', 'Lignage de bout en bout'] },
  { label: 'Couche sémantique', title: "Le vocabulaire de l'entreprise, formalisé", text: "Ontologies et Knowledge Graph relient les concepts métiers. Un même mot désigne la même chose pour tous les agents.", points: ['Ontologie métier versionnée', 'Graphe des entités et de leurs relations', 'Recherche augmentée : RAG et GraphRAG'] },
  { label: 'Agents spécialisés', title: 'Un rôle, des outils, des limites', text: "Chaque agent traite une tâche définie avec des outils autorisés. Un orchestrateur répartit le travail et consolide.", points: ['Périmètre et outils explicités', 'Orchestration multi-agents', 'Évaluation sur des jeux de tests métiers'] },
  { label: 'Règles et contrôles', title: 'Ce qui ne se négocie pas', text: "Seuils, politiques d'achat, obligations réglementaires : un moteur de règles déterministe vérifie chaque proposition.", points: ['Règles lisibles par les métiers', 'Blocage en cas de non-respect', 'Budgets de coût et de volume'] },
  { label: 'Validation humaine', title: 'Une personne responsable', text: "Les décisions à enjeu sont validées par une personne habilitée, qui dispose des preuves et peut refuser.", points: ['Niveaux de validation selon le risque', 'Sources et raisonnement consultables', 'Refus motivé, réutilisé pour progresser'] },
  { label: 'Actions métiers', title: "Un effet dans l'outil de travail", text: "Commande préparée, ordre de maintenance proposé, fiche corrigée : l'action est exécutée dans vos applications et journalisée.", points: ['Écriture par API contrôlée', "Journal d'audit complet", "Retour arrière prévu dès la conception"] },
];

const SAP_CHAIN: ChainNode[] = [
  { label: 'SAP ECC / S/4HANA', title: 'Les processus de gestion', text: "FI/CO, MM, SD, PP, PM, QM : la source de vérité transactionnelle. L'âge du système et ses développements spécifiques orientent toute la suite.", points: ['Cartographie des flux et des tables spécifiques', 'Trajectoire ECC vers S/4HANA', "Fenêtres d'extraction acceptables"] },
  { label: 'CDS / ODP / intégration', title: "Des mécanismes d'extraction compatibles", text: "Le mécanisme retenu dépend de la version SAP, de l'outil cible et des conditions d'utilisation de l'éditeur, à vérifier avant tout engagement.", points: ['Vues CDS et extracteurs existants', 'Delta et reprise sur incident', "Droits d'usage confirmés avec SAP"] },
  { label: 'Datasphere / Business Data Cloud', title: 'La sémantique SAP préservée', text: "Hiérarchies, devises, autorisations et définitions métiers sont conservées, puis exposées à d'autres plateformes.", points: ['Réemploi des modèles BW lorsque pertinent', 'SAP Data Products', 'Fédération ou réplication selon les volumes'] },
  { label: 'Databricks ou Fabric', title: 'Le croisement avec le reste du monde', text: "Données industrielles, web, externes et SAP se rejoignent pour l'ingénierie avancée et le machine learning.", points: ['Choix selon les compétences et le contrat cloud', 'Formats ouverts', 'Coûts de calcul suivis par usage'] },
  { label: 'Power BI / SAC / IA', title: "L'usage, là où il a lieu", text: "Reporting financier, analyse libre, prévision ou assistant : le bon outil pour chaque public, sur des définitions communes.", points: ['Réconciliation avec les états financiers', 'Sécurité par rôle', 'Modèles sémantiques partagés'] },
];

const SCENARIOS = [
  { name: 'Continuité SAP', nodes: [0, 1, 2, 4], fit: "Convient lorsque l'essentiel des données vient de SAP et que SAP Analytics Cloud est déjà en place.", watch: "À vérifier : le dimensionnement des capacités et l'ouverture aux données non-SAP." },
  { name: 'SAP et lakehouse', nodes: [0, 1, 2, 3, 4], fit: "Convient lorsque SAP doit alimenter des usages avancés, du machine learning ou des données industrielles.", watch: "À vérifier : le recouvrement des licences entre plateformes et la répartition claire des responsabilités." },
  { name: 'Lakehouse direct', nodes: [0, 1, 3, 4], fit: "Convient lorsqu'une plateforme Databricks ou Fabric est déjà le standard de l'entreprise.", watch: "À vérifier : la compatibilité contractuelle du mécanisme d'extraction et la reconstruction de la sémantique SAP." },
];

export function SapArchitecture() {
  const [s, setS] = useState(0);
  const scenario = SCENARIOS[s];
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Scénario d'architecture">
        {SCENARIOS.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={s === i} onClick={() => setS(i)} data-testid={`button-scenario-${i}`}
            className={cn('min-h-12 rounded-[3px] border px-5 font-semibold transition-colors', s === i ? 'border-electric bg-electric text-[#fdfeff]' : 'border-frost/40 text-frost hover:border-mist hover:text-mist')}>{x.name}</button>
        ))}
      </div>
      <div className="mb-12 mt-6 grid gap-x-14 gap-y-3 md:grid-cols-2" aria-live="polite">
        <p className="leading-relaxed">{scenario.fit}</p>
        <p className="leading-relaxed text-frost">{scenario.watch}</p>
      </div>
      <Chain id="sap" nodes={SAP_CHAIN} enabled={scenario.nodes} dark label="Architecture SAP illustrative" />
      <p className="mt-10 max-w-[75ch] text-sm leading-relaxed text-frost">Schéma illustratif. Aucun scénario n'est universel : le choix dépend de vos licences, de la connectivité entre systèmes et des besoins des métiers.</p>
    </div>
  );
}
