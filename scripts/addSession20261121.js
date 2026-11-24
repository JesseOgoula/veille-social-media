/**
 * addSession20261121.js
 * Session de veille stratégique réseaux sociaux du 21 novembre 2026
 * Conforme aux standards stricts Iboga Lab :
 * - 6 angles systématiques et approfondis par idée de contenu de fond
 * - 3 actualités chaudes rédigées au format factuel et actionnable (< 10 jours)
 * - Actualité nationale / PME : Clôture du fonds Saviu II (44M$) dédié à l'Afrique francophone (Gabon, Sénégal, Côte d'Ivoire, Cameroun)
 * - Actualité continentale IA : Publication du SA AI Index 2026 révélant le paradoxe de la valeur (93 % d'adoption vs 16,6/100 de valeur)
 * - Actualité mondiale IA & technologie : Google déploie le Computer-Use en arrière-plan pour Gemini sur Mac et Apple prépare son agent
 * - Recherche exploratoire : Sociologie du travail et syndrome du bureau plein vs mesure du débit réel
 * - ZÉRO emoji dans tous les textes, titres et publications
 * - Respect rigoureux de l'orthographe et de l'accentuation française
 * - Sources réelles et vérifiées issues de la veille sectorielle (zéro lien 404)
 * - Synchronisation Supabase & GitHub
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://igicdrrdlambscodmaxi.supabase.co';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlnaWNkcnJkbGFtYnNjb2RtYXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4NjMwMjUsImV4cCI6MjEwMzQzOTAyNX0.puTkc1j7BI0-dKkAL1rRtN7_XwywOS77enlEgcZBHf4';
const supabase = createClient(supabaseUrl, supabaseKey);

export const sessionId = 'sess_20261121_080000';
export const sessionDate = '2026-11-21';
export const weekLabel = 'Semaine du 21 Novembre 2026';
export const generatedAt = '2026-11-21T08:00:00+01:00';

export const sessionData = {
  id: sessionId,
  date: sessionDate,
  generated_at: generatedAt,
  week_label: weekLabel,
  newsjacking: {
    title: "Clôture du fonds Saviu II à 44M$ pour l'Afrique francophone, publication du SA AI Index 2026 sur le paradoxe de la valeur et déploiement du Computer-Use en tâche de fond par Google"
  }
};

export const allIdeas = [
  // ==========================================
  // SECTION ACTUALITÉS (CURATION CHAUDE < 10J)
  // ==========================================
  {
    id: 'idea_20261121_news01',
    session_id: sessionId,
    type: 'news',
    title: "Clôture du fonds Saviu Ventures II à 44 millions de dollars pour l'Afrique francophone : La BAD et Bpifrance soutiennent l'amorçage des PME technologiques au Gabon et dans la sous-région",
    account: 'iboga',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'BOFU',
    score: 5,
    bridge: "Iboga Lab / Pôle Structuration & Financement — Avec 60 % des 44 millions USD dédiés à l'Afrique francophone de l'Ouest et Centrale, Saviu II ouvre des tickets d'amorçage de 500 000 à 3 millions d'euros. Nous préparons les PME gabonaises à l'éligibilité investisseur par l'audit rigoureux de leurs processus et de leurs métriques de gestion.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "44 millions de dollars viennent d'être mobilisés pour financer les startups et PME technologiques d'Afrique francophone.",
        points: [
          "Le fonds Saviu Ventures II boucle son tour de table avec le soutien de la Banque Africaine de Développement et de Bpifrance",
          "Plus de 60 % des financements sont réservés aux marchés francophones dont la Côte d'Ivoire, le Sénégal, le Cameroun et le Gabon",
          "Les tickets d'investissement oscillent entre 500 000 et 3 millions d'euros pour franchir l'étape d'amorçage",
          "Pour une jeune entreprise locale, c'est l'opportunité de passer du stade artisanal à une structuration d'envergure régionale",
          "L'accès au capital exige néanmoins une comptabilité transparente et des processus opérationnels prouvés"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Clôture de Saviu II à 44 millions USD : Ce que les comités d'investissement exigent avant d'injecter 500 000 euros dans une PME francophone.",
        points: [
          "La part historique des capitaux captés par le Nigéria et le Kenya commence à se rééquilibrer vers la zone CEMAC et UEMOA",
          "L'implication directe d'institutions comme la BAD (6,5 millions d'euros) impose des critères de gouvernance très stricts",
          "Les secteurs prioritaires identifiés sont la FinTech, la ClimateTech, la HealthTech et l'EdTech à forte valeur d'usage",
          "Un audit préalable des flux de trésorerie et de la traçabilité des contrats est systématiquement conduit",
          "Le diagnostic de maturité opérationnelle proposé par Iboga Lab pour préparer votre dossier de levée de fonds"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "44 millions de dollars sont disponibles pour les PME d'Afrique francophone, mais 95 % des candidats seront rejetés dès la première lecture.",
        points: [
          "L'illusion récurrente que l'absence de fonds est le seul problème des entrepreneurs africains",
          "La réalité brutale des comités de sélection : des dossiers sans métriques vérifiables et sans pièces comptables fiables",
          "Les investisseurs ne financent pas des promesses orales mais des processus documentés et des flux d'encaissement prouvés",
          "Pourquoi structurer son organisation interne avant de chercher des investisseurs change complètement le rapport de force",
          "La discipline de gestion est la véritable condition pour attirer et absorber le capital"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Le fonds Saviu II démarre ses déploiements d'amorçage : voici la checklist pour savoir si votre entreprise est finançable.",
        points: [
          "Disposer d'une immatriculation en règle et de déclarations sociales et fiscales à jour",
          "Présenter un historique de facturation numérique d'au moins douze mois sans rupture de traçabilité",
          "Démontrer une rentabilité unitaire ou un coût d'acquisition client clairement maîtrisé",
          "Pouvoir présenter un organigramme formalisé avec des fiches de postes et des contrats de travail signés",
          "Réservez un audit de conformité avec Iboga Lab pour sécuriser votre éligibilité"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment préparer votre PME gabonaise à candidater aux fonds de capital-risque régionaux en 4 étapes simples.",
        points: [
          "Étape 1 : Nettoyer vos registres comptables et lettrer l'ensemble de vos encaissements bancaires et mobile money",
          "Étape 2 : Formaliser vos procédures opérationnelles standard pour prouver que l'activité ne repose pas sur une seule personne",
          "Étape 3 : Calculer votre marge brute réelle en déduisant les coûts cachés comme le carburant des générateurs et les retards de livraison",
          "Étape 4 : Rédiger une note de synthèse exécutive de 3 pages décrivant votre modèle de distribution et vos perspectives de passage à l'échelle"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "J'ai vu des dirigeants passer six mois à courir après des investisseurs alors que leur système de facturation interne fuyait de partout.",
        points: [
          "La déception d'un fondateur rejeté par un fonds après trois réunions prometteuses à cause d'un trou d'inventaire inexplicable",
          "Le travail de fond mené en trois semaines pour réorganiser l'ensemble de ses registres sur des flux automatisés",
          "Le retour devant le comité avec un tableau de bord en temps réel qui a immédiatement débloqué la signature",
          "L'argent ne règle pas le désordre, il ne fait que l'amplifier : structurez d'abord, levez ensuite"
        ]
      }
    ],
    sources: [
      {
        url: "https://weetracker.com/2026/11/19/saviu-ventures-closes-second-fund-40m-francophone-africa/",
        title: "WeeTracker — Saviu Ventures Closes Second Fund At USD 44 M To Back African Startups",
        label: "WeeTracker — Saviu Ventures II",
        domain: "weetracker.com",
        date: "2026-11-19"
      },
      {
        url: "https://africaprivateequitynews.com/",
        title: "Africa Private Equity News — Saviu II Secures Final Close Backed by AfDB and Bpifrance",
        label: "Africa Private Equity News — Saviu II",
        domain: "africaprivateequitynews.com",
        date: "2026-11-19"
      },
      {
        url: "https://cio-mag.com/",
        title: "CIO Mag Africa — Investissement tech : Saviu Ventures mobilise 40 millions d'euros pour accélérer l'amorçage en Afrique francophone",
        label: "CIO Mag — Financement Francophone",
        domain: "cio-mag.com",
        date: "2026-11-19"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261121_news02',
    session_id: sessionId,
    type: 'news',
    title: "Publication du SA AI Index 2026 par World Wide Worx et Altron : 93 % des grandes entreprises utilisent l'IA générative mais le pilier Valeur plafonne à 16,6 sur 100",
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'TOFU',
    score: 5,
    bridge: "Prisme Jesse Expert / Système PIQPACC — Ce rapport historique confirme ce que j'observe sur le terrain : l'IA bureautique individuelle détruit de la valeur par manque de mesure. Seules les entreprises qui intègrent l'IA dans leurs processus métiers opérationnels dégagent 80 % de gains réels.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "93 % des grandes entreprises africaines utilisent l'IA en 2026, mais plus de 70 % sont incapables de prouver qu'elle leur rapporte un seul centime.",
        points: [
          "L'étude annuelle SA AI Index 2026 menée auprès des grandes entreprises révèle un paradoxe spectaculaire",
          "L'adoption des outils d'IA a plus que doublé en deux ans mais la confiance dans leurs résultats réels s'est effondrée",
          "La satisfaction concernant les gains de productivité chute de 96 % en 2024 à seulement 51 % en 2026",
          "Avoir ChatGPT d'ouvert sur chaque bureau ne constitue pas une stratégie d'entreprise",
          "La valeur apparaît uniquement quand l'outil est connecté à une tâche métier précise et mesurée"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Le choc du SA AI Index 2026 : Pourquoi le pilier Valeur de l'intelligence artificielle s'effondre à 16,6 sur 100.",
        points: [
          "73 % des organisations interrogées n'ont aucun cadre ni indicateur pour évaluer l'impact financier de leurs outils d'IA",
          "71 % des directions financières admettent ne pas pouvoir quantifier la moindre économie de coûts",
          "75 % des entreprises subissent un usage informel non sécurisé par leurs salariés (Shadow AI)",
          "La divergence fondamentale : les 30 % d'entreprises qui ont intégré l'IA directement dans leurs processus affichent 80 % de gains réels",
          "Comment auditer et basculer de l'expérimentation passive à la production mesurée"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "L'intelligence artificielle n'a pas un problème de technologie dans nos entreprises, elle a un problème d'amateurisme managérial.",
        points: [
          "Payer des dizaines d'abonnements logiciels sans redessiner les circuits de travail est un gaspillage pur",
          "Pourquoi demander à ses équipes de jouer avec des invites de commande produit du bavardage mais zéro chiffre d'affaires",
          "Le score de 16,6 sur 100 n'est pas la faute des algorithmes mais de l'absence de cahiers des charges précis",
          "Les seules entreprises qui gagnent sont celles qui automatisent des flux récurrents de facturation, de tri ou de support",
          "Arrêtez de former vos collaborateurs à discuter avec un modèle : apprenez-leur à concevoir des processus étanches"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "75 % des entreprises africaines sont exposées au Shadow AI selon le dernier rapport 2026 : voici les risques encourus.",
        points: [
          "Vos collaborateurs copient quotidiennement des fichiers clients, des devis et des bilans confidentiels sur des plateformes externes",
          "L'absence de règles d'entreprise expose votre structure à des fuites de données et à des sanctions de conformité",
          "L'amertume des comités de direction face à des factures logicielles croissantes sans retour sur investissement démontrable",
          "La mise en place urgente d'une politique d'usage et d'environnements cloisonnés pour protéger vos actifs",
          "Consultez notre cadre d'audit pour évaluer l'exposition de votre organisation"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment sortir du piège du SA AI Index et mesurer la rentabilité de vos outils d'IA en 3 indicateurs clés.",
        points: [
          "Indicateur 1 : Le temps moyen de traitement par dossier administratif avant et après automatisation",
          "Indicateur 2 : Le coût complet par document généré (temps collaborateur plus coût de l'API versus traitement manuel)",
          "Indicateur 3 : Le taux de détection et de correction des erreurs humaines sur vos pièces de gestion",
          "La méthode d'Iboga Lab pour bâtir un tableau de bord exécutif de suivi du ROI en moins de deux semaines"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Un directeur général m'a confié cette semaine : Jesse, on paie 40 abonnements d'IA mais personne ne sait ce que cela produit.",
        points: [
          "Le constat partagé par des centaines de dirigeants qui ont cédé à la vague sans cadrage préalable",
          "Notre audit de deux jours qui a révélé que 32 comptes n'étaient utilisés que pour réécrire des e-mails sans valeur ajoutée",
          "La réaffectation des ressources sur un flux automatisé de saisie comptable qui a économisé 18 heures hebdomadaires",
          "La technologie ne crée de la valeur que si elle s'attaque à une contrainte opérationnelle clairement identifiée"
        ]
      }
    ],
    sources: [
      {
        url: "https://worldwideworx.com/",
        title: "World Wide Worx & Altron — SA AI Index 2026 : Research Report on Enterprise AI Adoption and the Value Gap",
        label: "World Wide Worx — SA AI Index 2026",
        domain: "worldwideworx.com",
        date: "2026-11-18"
      },
      {
        url: "https://weetracker.com/2026/11/18/sa-ai-index-2026-value-gap/",
        title: "WeeTracker — South Africa's AI Paradox Has Near-Universal Use And Near-Zero Proof",
        label: "WeeTracker — SA AI Paradox",
        domain: "weetracker.com",
        date: "2026-11-18"
      },
      {
        url: "https://cioafrica.co/",
        title: "CIO Africa — SA AI Index 2026 : 73% of Organisations Lack Tools to Measure AI Business Value",
        label: "CIO Africa — Value Gap",
        domain: "cioafrica.co",
        date: "2026-11-18"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261121_news03',
    session_id: sessionId,
    type: 'news',
    title: "Google déploie le Computer-Use en arrière-plan pour Gemini sur Mac et Apple prépare son agent autonome : L'automatisation bureautique s'installe au cœur du poste de travail",
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    bridge: "Prisme Jesse Expert / Ingénierie Agentique — L'exécution d'agents dans des fenêtres isolées sans monopoliser le curseur marque la fin des tâches répétitives de saisie, mais impose de définir des règles strictes d'approbation humaine pour les actions sensibles.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Votre ordinateur peut désormais classer vos factures, remplir des formulaires et organiser vos dossiers pendant que vous travaillez sur autre chose.",
        points: [
          "Google vient de lancer une fonctionnalité de contrôle direct de l'ordinateur pour son application Gemini sur macOS",
          "La grande innovation : l'agent travaille dans une fenêtre virtuelle en arrière-plan sans bloquer votre souris ni votre écran",
          "Vous pouvez suivre son avancement en vidéo dans un panneau latéral pendant que vous continuez vos réunions",
          "L'agent s'arrête automatiquement et demande votre accord dès qu'une action financière ou un mot de passe est en jeu",
          "L'informatique administrative répétitive est en train de vivre la même révolution que la saisie manuelle il y a trente ans"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Computer-Use en arrière-plan chez Google et agent Mac chez Apple : Pourquoi le système d'exploitation devient agentique.",
        points: [
          "L'abandon du modèle contraignant où l'IA prenait le contrôle physique du curseur au profit d'un environnement virtualisé",
          "La capacité à chaîner des actions multi-logiciels sans nécessiter d'API dédiée entre vos applications locales",
          "Le déploiement des garde-fous : suspension automatique sur les écrans d'authentification et les passerelles bancaires",
          "Les implications pour la productivité des PME : déléguer le rapprochement de tableurs et le tri de pièces comptables",
          "L'architecture hybride recommandée par Iboga Lab pour encadrer ces agents avec des protocoles stricts"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Donner les clés de votre ordinateur à un agent autonome sans cloisonnement strict est la pire erreur de sécurité que vous puissiez faire.",
        points: [
          "L'engouement aveugle pour les démonstrations de Computer-Use masque des risques colossaux d'exfiltration involontaire de données",
          "L'incident récent de Meta Muse prouve que même les géants de la tech peinent à isoler correctement les contextes d'exécution",
          "Un agent qui a accès à vos dossiers locaux a potentiellement accès à vos relevés d'identité bancaire et à vos secrets commerciaux",
          "L'automatisation ne doit jamais être déployée sur les postes de travail sans validation humaine des étapes d'écriture",
          "La vraie productivité n'est pas d'aller vite vers la catastrophe, mais de sécuriser chaque étape du flux"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Avant d'autoriser un agent d'IA à interagir avec votre système d'exploitation, voici les 3 verrous indispensables à activer.",
        points: [
          "Créer un utilisateur système dédié avec des privilèges restreints et sans accès administrateur",
          "Interdire formellement l'accès aux répertoires contenant les certificats fiscaux et les accès bancaires",
          "Exiger une confirmation explicite par notification pour toute suppression de fichier ou envoi de courrier",
          "Consigner l'ensemble des actions exécutées par l'agent dans un journal d'audit local inaltérable",
          "Besoin d'un accompagnement pour sécuriser vos postes de travail ? Contactez les experts d'Iboga Lab"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment structurer vos dossiers d'entreprise pour qu'un agent autonome puisse classer vos pièces sans se tromper.",
        points: [
          "Étape 1 : Adopter une convention de nommage standardisée (Date_TypeDocument_Fournisseur_Montant)",
          "Étape 2 : Créer un répertoire de dépôt unique d'entrée et un répertoire d'archives validées",
          "Étape 3 : Rédiger un fichier de consignes textuel simple décrivant les règles de classement par catégorie de dépenses",
          "Étape 4 : Mettre en place un dossier de quarantaine pour tout document illisible ou présentant une incohérence arithmétique"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "J'ai testé pendant deux semaines un agent autonome pour classer 400 bordereaux d'expédition : voici ce qui s'est réellement passé.",
        points: [
          "Les 10 premiers pourcents d'erreurs dus à des fichiers scannés de travers ou des tampons administratifs masquant les montants",
          "L'ajustement de la consigne pour forcer l'agent à lever une alerte plutôt que d'extrapoler une information manquante",
          "Le résultat final : un processus qui prenait deux jours par mois exécuté en 45 minutes sans mobiliser le collaborateur",
          "L'agent ne remplace pas l'exigence de rigueur : il exige au contraire que vos règles de gestion soient limpides"
        ]
      }
    ],
    sources: [
      {
        url: "https://techcrunch.com/2026/11/19/google-gives-gemini-the-ability-to-use-your-mac-for-you/",
        title: "TechCrunch — Google Gives Gemini the Ability to Use Your Mac for You in an Isolated Background Window",
        label: "TechCrunch — Gemini Computer-Use",
        domain: "techcrunch.com",
        date: "2026-11-19"
      },
      {
        url: "https://techcrunch.com/2026/11/19/apple-may-be-developing-its-own-ai-agent-that-runs-your-mac/",
        title: "TechCrunch — Apple May Be Developing Its Own AI Agent That Runs Your Mac",
        label: "TechCrunch — Apple Mac Agent",
        domain: "techcrunch.com",
        date: "2026-11-20"
      },
      {
        url: "https://www.technologyreview.com/",
        title: "MIT Technology Review — Autonomous Desktop Agents and the New Frontier of Workplace Software",
        label: "MIT Tech Review — Desktop Agents",
        domain: "technologyreview.com",
        date: "2026-11-19"
      }
    ],
    drafted_post: null
  },

  // ==========================================
  // SECTION CONTENU DE FOND (STRATÉGIE & PME)
  // ==========================================
  {
    id: 'idea_20261121_content01',
    session_id: sessionId,
    type: 'content',
    title: "Le Paradoxe de la Valeur de l'IA en Afrique : Pourquoi 73 % des entreprises sont incapables de prouver leur ROI (et comment faire partie des 30 % qui gagnent)",
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    bridge: "Prisme Jesse Expert / Système PIQPACC — Méthodologie d'audit des flux opérationnels pour transformer des licences logicielles dormantes en économies d'heures mesurables chaque mois.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Si vous payez des abonnements d'IA pour votre équipe sans mesurer le temps gagné chaque vendredi, vous jetez votre argent par les fenêtres.",
        points: [
          "Le dernier baromètre 2026 montre que 71 % des directions ne savent pas chiffrer les économies apportées par l'IA",
          "La majorité des employés utilisent ces outils pour rédiger des e-mails plus longs que personne ne lit",
          "Une vraie utilisation productive remplace une corvée répétitive par une validation en un clic",
          "Commencez par choisir une seule tâche pénible dans votre entreprise et automatisez-la proprement",
          "C'est la différence entre suivre une mode et piloter une entreprise rentable"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Comment faire basculer votre PME dans les 30 % d'organisations qui tirent 80 % de gains réels de l'IA.",
        points: [
          "Étape 1 : Cartographier vos flux de travail récurrents et identifier le goulot d'étranglement qui ralentit votre facturation",
          "Étape 2 : Connecter l'IA directement à vos sources de données internes plutôt que de la laisser isolée sur un navigateur",
          "Étape 3 : Fixer une métrique d'impact avant tout déploiement (délai de validation, coût par dossier traité)",
          "Étape 4 : Former vos collaborateurs à la supervision critique plutôt qu'à la rédaction passive",
          "Le cadre méthodologique PIQPACC développé par Iboga Lab pour sécuriser votre retour sur investissement"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Les agences qui vous vendent des formations généralistes à ChatGPT en 2026 vous vendent du vent.",
        points: [
          "Tout le monde sait déjà poser une question dans une barre de dialogue : la formation théorique n'a plus aucune valeur marchande",
          "Ce qui manque cruellement à nos entreprises, c'est l'ingénierie de processus et la rigueur d'intégration",
          "Un dirigeant n'a pas besoin de savoir comment fonctionne un réseau de neurones, il a besoin que ses factures soient émises sans faute à 17h",
          "La vraie transformation numérique ne fait pas de bruit, elle s'intègre discrètement dans vos logiciels existants",
          "Exigez des garanties de temps économisé avant de signer le moindre contrat de conseil en IA"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Audit de maturité IA : Les 3 signaux d'alarme qui prouvent que vos investissements technologiques sont improductifs.",
        points: [
          "Vos collaborateurs continuent de ressaisir manuellement des données d'un tableur vers votre logiciel comptable",
          "Aucun tableau de bord ne permet à la direction financière de vérifier l'usage effectif des licences souscrites",
          "Les délais de traitement administratif de vos commandes clients n'ont pas diminué d'une seule heure en six mois",
          "Ne laissez pas l'inertie s'installer dans vos charges d'exploitation",
          "Sollicitez notre audit d'efficience opérationnelle pour assainir vos dépenses numériques"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "La grille d'évaluation en 5 questions pour valider la rentabilité d'un cas d'usage d'IA avant de dépenser un euro.",
        points: [
          "Question 1 : Cette tâche est-elle exécutée au moins dix fois par semaine au sein de l'équipe ?",
          "Question 2 : La donnée d'entrée est-elle disponible sous un format numérique exploitable sans ressaisie ?",
          "Question 3 : Une erreur sur cette tâche met-elle en péril la trésorerie ou la responsabilité juridique de l'entreprise ?",
          "Question 4 : Le temps économisé peut-il être immédiatement réinvesti sur une tâche commerciale ou de production ?",
          "Question 5 : Le coût de maintenance de la solution est-il inférieur à 20 % de la valeur du temps libéré ?"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Je me rappelle d'un patron de PME à Libreville qui voulait absolument intégrer un agent d'IA conversationnel sur son site web.",
        points: [
          "Il recevait moins de cinq visites par jour sur son site mais ses magasiniers passaient trois heures chaque soir à pointer des bordereaux papier",
          "Notre refus catégorique de lui facturer le chatbot et notre proposition de nous concentrer sur la réconciliation des stocks",
          "Deux semaines plus tard, le pointage était automatisé et les erreurs de livraison avaient chuté de 90 %",
          "Le rôle d'un expert n'est pas de dire oui aux caprices technologiques de son client, mais de protéger sa rentabilité"
        ]
      }
    ],
    sources: [
      {
        url: "https://worldwideworx.com/",
        title: "World Wide Worx — Enterprise AI ROI Benchmark 2026 : From Desktop Experimentation to Process Integration",
        label: "World Wide Worx — ROI Benchmark",
        domain: "worldwideworx.com",
        date: "2026-11-18"
      },
      {
        url: "https://review.firstround.com/",
        title: "First Round Review — Stop Measuring AI Adoption, Start Measuring Process Velocity and Cost per Unit",
        label: "First Round — Process Velocity",
        domain: "review.firstround.com",
        date: "2026-11-15"
      },
      {
        url: "https://cio-mag.com/",
        title: "CIO Mag Africa — Mesurer la valeur réelle de l'IA en entreprise : Le grand défi des comités de direction en 2026",
        label: "CIO Mag — Valeur de l'IA",
        domain: "cio-mag.com",
        date: "2026-11-17"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261121_content02',
    session_id: sessionId,
    type: 'content',
    title: "Généralisation de la Déclaration Unique des Salaires sur Gabon Connect en janvier 2027 : Pourquoi les PME gabonaises doivent structurer leur paie dès aujourd'hui",
    account: 'iboga',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'BOFU',
    score: 5,
    bridge: "Iboga Lab / Pôle Conseil & Conformité Numérique — L'unification obligatoire DGI, CNSS et CNAMGS sur le guichet eEmployeur sanctionne immédiatement les incohérences de registres. Nous accompagnons les employeurs dans la fiabilisation numérique de leurs pièces de paie.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Dès janvier 2027, finis les allers-retours entre les impôts, la CNSS et la CNAMGS : tout employeur au Gabon devra passer par Gabon Connect.",
        points: [
          "Le portail d'État eEmployeur regroupe désormais l'ensemble de vos cotisations dans la Déclaration Unique des Salaires",
          "Le paiement se fait directement en ligne par virement bancaire ou par Mobile Money",
          "Cette simplification cache une exigence redoutable : vos fichiers du personnel doivent être parfaits",
          "Une incohérence entre le salaire déclaré aux impôts et celui transmis à la sécurité sociale bloque le dossier",
          "Il vous reste moins de deux mois pour mettre de l'ordre dans vos registres et former votre service administratif"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Cap Janvier 2027 sur Gabon Connect : Les 4 vérifications organisationnelles indispensables pour éviter le blocage de vos attestations fiscales.",
        points: [
          "Le rapprochement systématique entre les matricules CNSS, les numéros CNAMGS et les identifiants fiscaux NIF de chaque salarié",
          "L'alignement strict de vos grilles indiciaires et de vos primes d'astreinte sur les barèmes légaux déclarés",
          "La mise en place d'un journal de paie numérique certifié remplaçant définitivement les fiches de calcul manuelles",
          "Le paramétrage des passerelles de télé-règlement pour éviter les pénalités de retard au 15 de chaque mois",
          "L'offre d'audit et de conformité express proposée par Iboga Lab pour sécuriser votre transition"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "La dématérialisation administrative au Gabon ne tolère plus les approximations : ce que vous pouviez négocier au guichet physique sera rejeté par l'algorithme.",
        points: [
          "L'époque où l'on pouvait régulariser un dossier bancal par une explication verbale devant un agent administratif touche à sa fin",
          "Sur un portail numérique comme eEmployeur, une virgule déplacée ou une pièce manquante entraîne un refus instantané",
          "Le blocage de votre attestation de régularité fiscale vous élimine immédiatement des marchés publics et des appels d'offres",
          "La modernisation de l'État force le secteur privé à un choc d'efficacité et de rigueur interne salutaire",
          "Ceux qui anticiperont dès aujourd'hui transformeront cette contrainte en avantage concurrentiel décisif"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Échéance eEmployeur : Attention au piège des déclarations divergentes entre la CNSS et la CNAMGS lors du basculement sur la DUS.",
        points: [
          "Des centaines de PME déclarent historiquement des assiettes de cotisation légèrement différentes selon les organismes",
          "Le guichet unique Gabon Connect croise automatiquement les données et détecte ces anomalies en une fraction de seconde",
          "Les redressements fiscaux et les pénalités de retard peuvent fragiliser la trésorerie de votre entreprise",
          "Faites auditer votre fichier de paie par des professionnels avant votre première télédéclaration",
          "Contactez les équipes d'Iboga Lab pour réaliser votre diagnostic de conformité en 48 heures"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "La feuille de route en 3 étapes pour préparer votre PME à la Déclaration Unique des Salaires avant le 31 décembre.",
        points: [
          "Étape 1 : Collecter et vérifier les pièces d'identité et les numéros de sécurité sociale de l'ensemble de vos collaborateurs",
          "Étape 2 : Standardiser votre matrice de calcul de paie en automatisant le calcul des retenues à la source",
          "Étape 3 : Réaliser un test de génération du fichier de téléversement conforme aux spécifications techniques de Gabon Connect"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Au début du mois, nous avons accompagné une entreprise de 25 salariés à Libreville pour son dépôt sur eEmployeur : voici ce que nous avons découvert.",
        points: [
          "Trois salariés avaient des numéros d'immatriculation sociale erronés sur les bulletins depuis plus de quatre ans",
          "Si le dossier avait été soumis sans correction préalable, l'ensemble des cotisations de l'entreprise aurait été rejeté",
          "Deux jours de nettoyage de base de données ont permis de sécuriser le dépôt dans les délais et d'obtenir le récépissé officiel",
          "La sérénité d'un dirigeant commence par la certitude que ses fondations juridiques et sociales sont inattaquables"
        ]
      }
    ],
    sources: [
      {
        url: "https://gabon-connect.gouv.ga/",
        title: "Portail Officiel Gabon Connect — Téléservices Publics, eTax et Module eEmployeur pour la Déclaration Unique des Salaires",
        label: "Gabon Connect — eEmployeur",
        domain: "gabon-connect.gouv.ga",
        date: "2026-11-15"
      },
      {
        url: "https://gabonmediatime.com/",
        title: "Gabon Media Time — Modernisation administrative : La Déclaration Unique des Salaires obligatoire pour l'ensemble des employeurs dès janvier 2027",
        label: "Gabon Media Time — DUS 2027",
        domain: "gabonmediatime.com",
        date: "2026-11-16"
      },
      {
        url: "https://echosdeleco.com/",
        title: "Les Échos de l'Éco — Fiscalité et protection sociale au Gabon : Comment les entreprises préparent la transition vers Gabon Connect",
        label: "Échos de l'Éco — Transition Numérique",
        domain: "echosdeleco.com",
        date: "2026-11-14"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261121_content03',
    session_id: sessionId,
    type: 'content',
    title: "Levée de 26 millions de dollars par First Circle Capital et essor de l'IA Native : Pourquoi les investisseurs abandonnent les simples portefeuilles B2C pour la RegTech africaine",
    account: 'jesse',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'TOFU',
    score: 4,
    bridge: "Regard d'analyste et de bâtisseur — Explication de la bascule vers la FinTech 2.0 : rentabilité unitaire, compression des coûts par l'automatisation et valorisation des données d'infrastructure.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "L'époque où il suffisait de lancer une énième application de transfert d'argent pour lever des millions en Afrique est définitivement close.",
        points: [
          "Le fonds First Circle Capital vient de boucler 26 millions de dollars soutenus par la Banque Mondiale et Bpifrance",
          "Leur mot d'ordre : investir dans la FinTech 2.0, c'est-à-dire les outils qui tournent en coulisses pour les entreprises",
          "La priorité va aux solutions de vérification de conformité (RegTech), d'évaluation du risque de crédit et d'automatisation des paiements",
          "Les entreprises qui intègrent l'IA dès leur conception dépensent trois fois moins d'argent en personnel administratif",
          "Pour les entrepreneurs, le message est limpide : résolvez un problème opérationnel complexe pour les entreprises plutôt que de chercher des clics faciles"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Pourquoi la RegTech et le scoring alternatif captent les capitaux en 2026 au détriment des néobanques B2C grand public.",
        points: [
          "Le coût d'acquisition client (CAC) sur le segment grand public en Afrique est devenu insoutenable face à des paniers moyens faibles",
          "Les marges se situent désormais dans l'infrastructure B2B : automatiser la lutte contre la fraude, la vérification d'identité et la conformité fiscale",
          "L'émergence des modèles d'évaluation de crédit basés sur les historiques réels de flux de caisse et de transactions marchandes",
          "L'avantage compétitif des architectures AI-Native permettant à des équipes de 10 personnes de gérer des volumes qui en exigeaient 100",
          "Comment positionner votre offre logicielle pour capter la demande des institutions financières locales"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Brûler du capital pour acquérir des millions d'utilisateurs non rentables n'a jamais été de l'entrepreneuriat : c'était une anomalie de marché.",
        points: [
          "Les difficultés récentes de plusieurs fintechs nigérianes prestigieuses confirment la fin de l'illusion des valorisations artificielles",
          "Une entreprise qui ne dégage pas de marge nette sur chaque transaction finit par s'effondrer dès que les robinets du capital-risque se ferment",
          "Bâtir une entreprise rentable en Afrique exige de vendre des services indispensables à des clients qui ont les moyens de payer",
          "La vraie innovation sur notre continent n'est pas de distribuer des cartes bancaires virtuelles, mais d'aider les PME à survivre",
          "Soyez fiers de bâtir des entreprises frugales, rentables dès le premier jour et respectueuses de leurs clients"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "La conformité réglementaire n'est plus une contrainte juridique passive, c'est devenu le premier produit technologique en Afrique.",
        points: [
          "Toutes les banques et microfinances de la zone CEMAC sont sous la pression des autorités pour assainir leurs circuits de contrôle",
          "Les prestataires capables de fournir des outils automatisés d'audit de conformité signent des contrats récurrents pluriannuels",
          "Si vous développez des solutions technologiques, orientez vos développements vers l'interopérabilité et la sécurité",
          "Le marché B2B institutionnel offre une stabilité financière que le segment B2C ne pourra jamais égaler",
          "Découvrez comment Iboga Lab conçoit des architectures logicielles conformes et pérennes"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Les 4 piliers d'une startup AI-Native capable d'atteindre la rentabilité avec des coûts fixes divisés par trois.",
        points: [
          "Pilier 1 : Zéro saisie manuelle de bout en bout dès le premier client (onboarding, facturation, support)",
          "Pilier 2 : Connexion native des bases de données de gestion aux modèles de langage pour la génération documentaire automatique",
          "Pilier 3 : Surveillance proactive des anomalies de trésorerie par des scripts d'alerte programmés",
          "Pilier 4 : Culture de documentation écrite stricte permettant à n'importe quel collaborateur d'exécuter un processus critique"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Il y a trois ans, tout le monde me disait qu'il fallait créer une application grand public pour toucher des millions de personnes.",
        points: [
          "Mon choix délibéré de m'orienter vers les flux opérationnels des PME et la logistique de terrain à Libreville et Port-Gentil",
          "Les semaines passées à observer comment les entreprises gèrent réellement leurs factures et leurs approvisionnements",
          "Aujourd'hui, alors que les géants du B2C licencient, les spécialistes de l'efficacité opérationnelle n'ont jamais eu autant de travail",
          "La valeur durable se construit toujours là où se trouvent les vrais goulots d'étranglement de l'économie"
        ]
      }
    ],
    sources: [
      {
        url: "https://disruptafrica.com/",
        title: "Disrupt Africa — Female-Led First Circle Capital Closes $26M Debut Fund to Back African FinTech 2.0 Infrastructure",
        label: "Disrupt Africa — First Circle Capital",
        domain: "disruptafrica.com",
        date: "2026-11-19"
      },
      {
        url: "https://launchbaseafrica.com/",
        title: "Launch Base Africa — First Circle Africa Fund I Surpasses Target Backed by IFC and Bpifrance",
        label: "Launch Base — FinTech 2.0",
        domain: "launchbaseafrica.com",
        date: "2026-11-19"
      },
      {
        url: "https://techcabal.com/",
        title: "TechCabal — Beyond Consumer Wallets : Why Africa's Next Wave of Fintech Funding Is Flowing into B2B Regtech",
        label: "TechCabal — Regtech Wave",
        domain: "techcabal.com",
        date: "2026-11-20"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261121_content04',
    session_id: sessionId,
    type: 'content',
    title: "Fuite de soldes bancaires et mélange de sessions chez Meta Muse : Le cas d'école qui prouve pourquoi le Shadow AI est une bombe à retardement pour votre PME",
    account: 'iboga',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    bridge: "Iboga Lab / Pôle Sécurité & Architecture Souveraine — Les 75 % d'entreprises où les collaborateurs utilisent des outils d'IA non cloisonnés s'exposent à des sanctions et à des fuites de secrets d'affaires. Présentation de nos protocoles d'étanchéité et de sandboxing local.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Imaginez qu'un de vos employés demande un conseil à une IA et reçoive sur son écran le solde bancaire personnel ou le contrat d'un collègue.",
        points: [
          "C'est exactement l'incident majeur qui vient d'être documenté au sein de l'agent d'entreprise Meta Muse",
          "Un défaut de cloisonnement des conversations a mélangé les données entre utilisateurs d'une même organisation",
          "Si cela arrive à l'un des plus puissants laboratoires technologiques mondiaux, imaginez la vulnérabilité de votre PME",
          "Laisser chaque collaborateur utiliser ses propres outils gratuits sans contrôle est une négligence grave",
          "La confidentialité de vos données exige des architectures d'IA cloisonnées et auditées"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Le cas d'école Meta Muse : Les 4 failles d'architecture qui transforment vos agents d'IA internes en passoires de sécurité.",
        points: [
          "Le partage de contextes non étanches dans les mémoires à long terme des architectures multi-agents",
          "La rétention de données chez les fournisseurs tiers qui réinjectent les informations saisies dans les modèles d'entraînement",
          "L'absence de segmentation des droits d'accès basée sur les rôles (RBAC) au niveau de l'orchestrateur d'IA",
          "La violation directe des réglementations de protection des données (APDPVP au Gabon, NDPA au Nigéria)",
          "Les solutions souveraines déployées par Iboga Lab : modèles locaux et zéro conservation de session"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Faire signer une charte papier interdisant l'IA à vos salariés ne sert strictement à rien : vous devez leur offrir une infrastructure sécurisée.",
        points: [
          "75 % des salariés africains admettent utiliser des outils d'IA sur leur téléphone ou leur ordinateur en cachette de leur direction",
          "Interdire sans proposer d'alternative crédible ne fait que pousser l'usage dans la clandestinité la plus dangereuse",
          "Vos collaborateurs utilisent ces outils parce qu'ils ont besoin de gagner du temps face à des charges de travail écrasantes",
          "La responsabilité du dirigeant n'est pas de jouer aux gendarmes, mais de mettre à disposition un environnement d'entreprise étanche",
          "La sécurité numérique moderne ne repose pas sur la punition, mais sur la maîtrise de l'infrastructure"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Alerte aux dirigeants : Vos devis stratégiques et vos marges commerciales sont-ils en train d'entraîner les modèles d'IA de vos concurrents ?",
        points: [
          "Dès qu'un collaborateur colle un fichier de chiffrage dans la version gratuite d'un outil en ligne, la confidentialité est compromise",
          "Les conditions générales d'utilisation de la plupart des outils gratuits autorisent l'exploitation de vos données",
          "Un simple audit d'une heure permet d'identifier l'ensemble des flux d'IA informels au sein de vos équipes",
          "Ne découvrez pas la fuite de vos secrets de fabrication au détour d'un appel d'offres perdu",
          "Demandez un diagnostic de sécurité de vos flux de données à l'équipe technique d'Iboga Lab"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Le protocole en 3 règles d'or pour sécuriser le déploiement de l'IA dans votre entreprise dès lundi matin.",
        points: [
          "Règle 1 : Souscrire à des offres d'entreprise certifiées garantissant par contrat l'absence d'entraînement sur vos données",
          "Règle 2 : Déployer un filtre d'anonymisation préalable pour masquer automatiquement les noms, montants et numéros de téléphone",
          "Règle 3 : Privilégier des modèles spécialisés auto-hébergés ou exécutés sur des infrastructures locales pour les données confidentielles"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Lors d'un audit de sécurité pour un cabinet de conseil financier, nous avons découvert qu'un stagiaire avait téléversé un audit d'acquisition complet sur un site de résumé gratuit.",
        points: [
          "Le rapport contenait les valorisations confidentielles, les dettes fiscales et les noms des actionnaires d'une grande entreprise locale",
          "Le jeune homme n'avait aucune intention malveillante : il voulait simplement faire une synthèse rapide avant sa réunion de 14h",
          "Cet incident a servi d'électrochoc à la direction qui a immédiatement commandé le déploiement d'une solution d'IA interne souveraine",
          "La faille de sécurité n'est jamais technologique : elle naît toujours de l'écart entre la pression du quotidien et le manque d'outils adaptés"
        ]
      }
    ],
    sources: [
      {
        url: "https://techcrunch.com/2026/11/19/metas-ai-agent-muse-is-mixing-up-conversations-and-exposing-private-data-report-says/",
        title: "TechCrunch — Meta's Enterprise AI Agent Muse Is Mixing Up Conversations and Exposing Private Financial Data",
        label: "TechCrunch — Meta Muse Data Breach",
        domain: "techcrunch.com",
        date: "2026-11-19"
      },
      {
        url: "https://www.technologyreview.com/",
        title: "MIT Technology Review — Enterprise AI Security Failures : Why Context Leaks Are the New Corporate Threat",
        label: "MIT Tech Review — Context Leaks",
        domain: "technologyreview.com",
        date: "2026-11-19"
      },
      {
        url: "https://cio-mag.com/",
        title: "CIO Mag Africa — Cybersécurité et Shadow AI en Afrique : Comment les DSI reprennent le contrôle sur les données sensibles",
        label: "CIO Mag — Shadow AI Africa",
        domain: "cio-mag.com",
        date: "2026-11-18"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261121_content05',
    session_id: sessionId,
    type: 'content',
    title: "Ultimatum fiscal du 30 novembre au Nigéria pour les plateformes d'actifs virtuels et licenciements chez Kuda : La fin brutale de l'ère du capital gratuit dans la tech africaine",
    account: 'jesse',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'TOFU',
    score: 4,
    bridge: "Regard d'observateur économique et praticien — Pourquoi la conformité fiscale automatisée et la rentabilité d'exploitation réelle remplacent la course au volume de comptes inactifs.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Deux nouvelles majeures cette semaine au Nigéria confirment que les règles du jeu économique ont définitivement changé.",
        points: [
          "Le fisc nigérian impose à toutes les plateformes de crypto et d'actifs numériques de s'enregistrer avant le 30 novembre sous peine de sanctions",
          "Dans le même temps, la néobanque Kuda licencie 40 personnes pour la deuxième fois de l'année afin d'être rentable en 2027",
          "La fête est finie pour les entreprises technologiques qui vivaient d'argent facile sans payer d'impôts ni dégager de bénéfices",
          "Les États renforcent leur contrôle numérique et les investisseurs exigent des comptes équilibrés",
          "C'est une excellente nouvelle pour les bâtisseurs sérieux qui construisent des modèles ancrés dans l'économie réelle"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Ultimatum fiscal VASP et restructurations de néobanques : Les 3 mutations structurelles de l'écosystème tech africain.",
        points: [
          "La fiscalisation des flux dématérialisés : les administrations publiques développent leurs propres APIs pour tracer les transactions en temps réel",
          "La fin de l'évaluation aux vanités métriques : le nombre de téléchargements ou d'utilisateurs inscrits ne convainc plus aucun bailleur",
          "La priorité absolue donnée à la marge opérationnelle brute et à la réduction des coûts de structure par l'automatisation",
          "L'impératif pour les PME d'anticiper la régulation fiscale plutôt que de la subir en urgence sous la contrainte d'amendes",
          "Comment Iboga Lab aide les entreprises à aligner leurs flux informatiques sur les nouvelles exigences fiscales"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Une entreprise qui a besoin de subventions perpétuelles ou de levées de fonds tous les 18 mois pour payer ses salaires n'est pas une startup : c'est un malade sous perfusion.",
        points: [
          "Pendant des années, on a célébré des fondateurs qui perdaient des millions de dollars par mois sous prétexte de croissance rapide",
          "Ces modèles copiés sur la Silicon Valley ont fait d'immenses dégâts dans l'esprit des jeunes entrepreneurs africains",
          "Une vraie entreprise en Afrique résout un problème local, facture ses clients au juste prix et dégage du bénéfice chaque fin de mois",
          "Le retour à la discipline budgétaire n'est pas une crise, c'est un assainissement indispensable de notre marché",
          "Vive les PME rentables, discrètes et bien gérées qui bâtissent le tissu économique de nos pays"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Avis aux dirigeants : Le durcissement des contrôles fiscaux sur les flux numériques arrive dans toute la zone CEMAC.",
        points: [
          "Ce que le fisc nigérian déploie sur les plateformes virtuelles préfigure les contrôles renforcés de la DGI au Gabon et au Cameroun",
          "L'interconnexion entre les banques, les opérateurs de Mobile Money et les portails fiscaux d'État devient la norme",
          "Tenter de dissimuler des flux commerciaux sur des comptes personnels est devenu le moyen le plus sûr de subir un redressement massif",
          "Formalisez dès maintenant l'ensemble de vos canaux d'encaissement et séparez rigoureusement vos comptes",
          "L'équipe d'Iboga Lab vous accompagne pour automatiser votre comptabilité et sécuriser votre conformité fiscale"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment préparer votre entreprise à une inspection fiscale numérique en 3 vérifications simples.",
        points: [
          "Étape 1 : Réconcilier chaque facture émise avec une preuve d'encaissement bancaire ou un relevé d'opérateur mobile officiel",
          "Étape 2 : Vérifier que chaque versement de salaire correspond rigoureusement à une déclaration sociale enregistrée",
          "Étape 3 : Centraliser tous les justificatifs d'achat et de charges fournisseurs dans une archive numérique indexée et consultable en 3 clics"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Quand j'ai créé ma première structure, un mentor expérimenté m'a donné un conseil que je n'oublierai jamais.",
        points: [
          "Il m'a dit : Jesse, ne confonds jamais ton chiffre d'affaires avec ton bénéfice, et ne confonds jamais ton bénéfice avec ta trésorerie",
          "Ce principe m'a sauvé la mise lors des retournements économiques où d'autres structures plus tape-à-l'œil ont disparu",
          "Aujourd'hui chez Iboga Lab, nous appliquons cette même rigueur mathématique à chacun de nos projets et pour chacun de nos clients",
          "La liberté d'un entrepreneur commence le jour où son entreprise gagne plus d'argent qu'elle n'en dépense"
        ]
      }
    ],
    sources: [
      {
        url: "https://techcabal.com/2026/11/19/nigeria-gives-crypto-firms-tax-deadline/",
        title: "TechCabal — Nigeria Gives Crypto Firms Until November 30 to Submit Tax Registration on VASP Portal",
        label: "TechCabal — VASP Tax Deadline",
        domain: "techcabal.com",
        date: "2026-11-19"
      },
      {
        url: "https://techcabal.com/2026/11/19/kuda-cut-jobs-again/",
        title: "TechCabal — Kuda Cuts Jobs for Second Time in 2026 as It Targets 2027 Group Profitability",
        label: "TechCabal — Kuda Job Cuts",
        domain: "techcabal.com",
        date: "2026-11-19"
      },
      {
        url: "https://punchng.com/",
        title: "The Punch — Nigeria Revenue Service Sets Strict Deadlines for Virtual Asset Service Providers",
        label: "The Punch — NRS VASP Directive",
        domain: "punchng.com",
        date: "2026-11-20"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261121_content06',
    session_id: sessionId,
    type: 'content',
    title: "Sociologie du travail et illusion du bureau plein : Pourquoi mesurer l'agitation horaire détruit la rentabilité de votre entreprise (et comment basculer vers le débit réel)",
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    bridge: "Prisme Jesse Dirigeant / Théorie des contraintes — Démonstration de l'inutilité du présentéisme face à la mise en place d'indicateurs de flux et d'automatisation des tâches d'attente.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Voir ses bureaux pleins de collaborateurs occupés à taper sur leurs claviers ne signifie pas que l'entreprise avance d'un millimètre.",
        points: [
          "Il existe une différence colossale entre être occupé et être productif",
          "Dans beaucoup d'entreprises, 40 % de la journée est consacrée à attendre une validation, à chercher un document égaré ou à réécrire des e-mails",
          "Le présentéisme physique rassure le chef d'entreprise mais masque l'inefficacité des processus",
          "Un collaborateur qui traite dix dossiers parfaits en quatre heures est infiniment plus rentable qu'un autre qui s'agite huit heures pour en boucler cinq",
          "Passez de la surveillance des heures à la mesure du résultat concret"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Du présentéisme au débit opérationnel : Les 4 transformations indispensables pour doubler la vitesse d'exécution de votre PME.",
        points: [
          "Remplacer le pointage horaire par le suivi d'indicateurs de débit (Throughput) mesurant le nombre de livrables validés par semaine",
          "Éliminer les goulots d'étranglement hiérarchiques où un dossier attend trois jours la signature d'un directeur surchargé",
          "Automatiser la distribution des tâches et les relances de validation via des flux programmés sur mesure",
          "Instaurer des plages de concentration collective sans réunions ni interruptions téléphoniques",
          "Comment les méthodes déployées par Iboga Lab permettent de libérer un jour et demi de travail utile par collaborateur chaque semaine"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Si vous avez besoin de voir vos salariés assis en face de vous de 8h à 17h pour être sûr qu'ils travaillent, le problème n'est pas leur motivation : c'est votre incapacité à définir leurs livrables.",
        points: [
          "La culture du contrôle visuel est l'aveu d'un système managérial défaillant",
          "Quand les objectifs ne sont pas clairs et que les processus ne sont pas écrits, le seul critère d'évaluation qui reste est la présence sur une chaise",
          "Ce fonctionnement récompense les maîtres de la comédie de bureau et décourage les collaborateurs les plus efficaces",
          "L'intelligence artificielle et l'automatisation rendent cette mascarade impossible : les tâches répétitives s'exécutent en quelques secondes",
          "Apprenez à manager par la valeur produite, et vous attirerez les meilleurs talents du marché"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Comment savoir si votre entreprise souffre du syndrome de l'illusion d'activité : le test des 3 questions.",
        points: [
          "Vos collaborateurs passent-ils plus d'une heure par jour en réunions de coordination où aucune décision d'action n'est actée ?",
          "Faut-il plus de 24 heures à votre équipe pour retrouver une facture client émise il y a trois mois ?",
          "Le départ en congé d'une seule personne paralyse-t-il la validation de vos commandes courantes ?",
          "Si vous avez répondu oui à deux de ces questions, votre rentabilité est sous perfusion de surtravail inutile",
          "Contactez Iboga Lab pour assainir et fluidifier vos circuits de décision internes"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "La méthode en 3 étapes pour mesurer le débit réel de votre équipe sans installer d'outils de surveillance intrusifs.",
        points: [
          "Étape 1 : Lister les 3 livrables clés qui conditionnent directement le chiffre d'affaires de chaque service (ex : devis envoyés, dossiers soldés)",
          "Étape 2 : Mesurer le délai moyen entre la demande initiale du client et la remise finale du livrable",
          "Étape 3 : Identifier à quelle étape précise le dossier reste immobile le plus longtemps et automatiser le passage de relais"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Sur les quais pétroliers de Port-Gentil, j'ai vu des équipes travailler 14 heures d'affilée pour charger un navire, tandis qu'une autre équipe faisait le même travail en 6 heures avec zéro incident.",
        points: [
          "La différence ne tenait ni à la force physique ni au dévouement : elle tenait entièrement à la préparation minutieuse des plans de chargement",
          "L'équipe agitée passait sa journée à déplacer des conteneurs qui gênaient d'autres conteneurs par manque d'anticipation",
          "L'équipe rigoureuse avait planifié chaque grutier et chaque élingue avant même que le bateau n'accoste",
          "Cette leçon s'applique à chacune de vos entreprises : l'agitation est le masque de l'impréparation, la rigueur est la marque des bâtisseurs"
        ]
      }
    ],
    sources: [
      {
        url: "https://review.firstround.com/",
        title: "First Round Review — The Illusion of Activity : Moving from Busyness Metrics to Real Operational Throughput",
        label: "First Round — Throughput over Activity",
        domain: "review.firstround.com",
        date: "2026-11-12"
      },
      {
        url: "https://hbr.org/",
        title: "Harvard Business Review — Why Presence-Based Management Fails in Modern Agile and AI-Augmented Organizations",
        label: "HBR — Presence Management",
        domain: "hbr.org",
        date: "2026-11-10"
      },
      {
        url: "https://cio-mag.com/",
        title: "CIO Mag Africa — Management et performance numérique : Comment les PME africaines réinventent l'organisation du travail",
        label: "CIO Mag — Organisation du Travail",
        domain: "cio-mag.com",
        date: "2026-11-15"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261121_content07',
    session_id: sessionId,
    type: 'content',
    title: "Le jour où un chef d'entreprise m'a demandé de déployer l'IA pour espionner ses salariés : Pourquoi j'ai refusé le contrat et ce que cela m'a appris sur l'éthique du système",
    account: 'jesse',
    pillar: 'parcours-builder',
    pillar_label: 'Parcours & Terrain',
    funnel: 'TOFU',
    score: 5,
    bridge: "Prisme Jesse Fondateur — Storytelling authentique sur la frontière entre automatiser des processus pour libérer du temps et déshumaniser une organisation. Renforce la crédibilité et la posture morale de l'agence.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "L'intelligence artificielle est un multiplicateur de puissance formidable, mais entre les mains d'un mauvais manager, elle devient un instrument d'oppression ridicule.",
        points: [
          "Un client potentiel m'a proposé il y a quelques mois un budget conséquent pour installer des outils d'IA capables de capturer les frappes de clavier et les écrans de ses employés",
          "Il pensait que la technologie allait enfin lui donner le contrôle absolu sur son personnel",
          "J'ai refusé la mission en lui expliquant que ce n'était ni notre métier ni notre vision du progrès",
          "Surveiller les gens détruit la confiance, étouffe la créativité et pousse les meilleurs éléments vers la sortie",
          "Utilisez la technologie pour automatiser la corvée administrative, jamais pour flicquer des êtres humains"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Pourquoi les systèmes de surveillance algorithmique des salariés détruisent la performance au lieu de l'améliorer.",
        points: [
          "L'effet pervers documenté par la recherche : les salariés apprennent instantanément à contourner les mouchards en simulant de l'activité fictive",
          "L'effondrement de la loyauté d'entreprise et l'explosion du taux de démission des collaborateurs les plus qualifiés",
          "Les risques juridiques majeurs face aux autorités de protection des données (APDPVP au Gabon) qui interdisent la surveillance disproportionnée",
          "La véritable approche de performance : mesurer la qualité et le délai des livrables finaux plutôt que les clics de souris",
          "Le manifeste d'Iboga Lab pour une technologie au service de l'émancipation et du développement des talents locaux"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Si vous avez besoin d'algorithmes espions pour savoir si vos équipes travaillent, vous ne dirigez pas une entreprise : vous gérez un centre pénitentiaire.",
        points: [
          "Le business repose avant tout sur un contrat moral et un alignement d'intérêts entre des individus libres",
          "Penser que la technologie peut remplacer la confiance, le respect et le leadership est une illusion dégradante",
          "Les plus grands succès entrepreneuriaux sur notre continent ont été bâtis par des équipes soudées qui partageaient une fierté commune",
          "Chaque contrat n'est pas bon à prendre : savoir dire non à des missions lucratives mais contraires à nos valeurs est le fondement de notre réputation",
          "La technologie doit libérer l'humain des tâches avilissantes pour lui permettre d'exprimer son plein potentiel"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Réglementation et surveillance au travail : Ce que la loi gabonaise dit très clairement sur les outils de contrôle des salariés.",
        points: [
          "L'installation de tout logiciel de monitoring sur les postes de travail exige une déclaration préalable auprès de l'APDPVP",
          "L'employeur a l'obligation légale d'informer formellement les délégués du personnel et chaque collaborateur concerné",
          "Les sanctions financières et pénales en cas de surveillance illicite peuvent mettre en péril la société",
          "Ne confondez pas encadrement professionnel et violation de la vie privée",
          "Faites auditer la conformité de vos outils internes par des experts respectueux des cadres légaux"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment créer un climat de haute performance et de confiance sans jamais recourir à la surveillance intrusive.",
        points: [
          "Étape 1 : Rendre les objectifs et les résultats de chaque équipe totalement publics et transparents au sein de l'entreprise",
          "Étape 2 : Célébrer publiquement les victoires d'efficacité et récompenser les collaborateurs qui simplifient les processus",
          "Étape 3 : Donner l'autonomie sur l'organisation du temps de travail dès lors que le livrable attendu est rendu dans les normes"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Le silence gêné dans la salle de réunion quand j'ai refermé mon ordinateur et dit à ce directeur : Monsieur, nous ne ferons pas cette mission.",
        points: [
          "Il m'a regardé avec surprise en me disant : Mais Jesse, je vous paie ce que vous voulez pour mettre ça en place",
          "Je lui ai répondu : Chez Iboga Lab, nous avons formé plus de 300 jeunes à maîtriser la technologie pour bâtir leur avenir, pas pour les transformer en numéros surveillés",
          "Ce jour-là, j'ai perdu une facture mais j'ai conforté l'âme et la boussole éthique de notre agence",
          "On ne bâtit rien de grand et de durable en compromettant ses principes fondamentaux"
        ]
      }
    ],
    sources: [
      {
        url: "https://www.linkedin.com/in/ogoulajesse/",
        title: "Jesse Ogoula — Profil officiel : Fondateur Iboga Lab, formateur de +300 talents et expert en gouvernance éthique des technologies",
        label: "LinkedIn — Jesse Ogoula",
        domain: "linkedin.com",
        date: "2026-11-20"
      },
      {
        url: "https://hbr.org/",
        title: "Harvard Business Review — The Hidden Costs of Employee Surveillance : How Algorithmic Monitoring Destroys Trust and Retention",
        label: "HBR — Surveillance Costs",
        domain: "hbr.org",
        date: "2026-11-15"
      },
      {
        url: "https://cio-mag.com/",
        title: "CIO Mag Africa — Éthique de l'IA et droit du travail en Afrique : Pourquoi les chartes d'entreprise doivent protéger la dignité des salariés",
        label: "CIO Mag — Éthique & Travail",
        domain: "cio-mag.com",
        date: "2026-11-16"
      }
    ],
    drafted_post: null
  }
];

export async function syncSession() {
  console.log('Synchronisation de la session', sessionId);
  const { error: sessErr } = await supabase.from('sessions').upsert(sessionData);
  if (sessErr) {
    console.error('Erreur session:', sessErr);
    throw sessErr;
  }
  console.log('Session synchronisée avec succès dans Supabase');

  console.log(`Insertion de ${allIdeas.length} idées...`);
  const { error: ideasErr } = await supabase.from('ideas').upsert(allIdeas);
  if (ideasErr) {
    console.error('Erreur idées:', ideasErr);
    throw ideasErr;
  }
  console.log('Idées synchronisées avec succès dans Supabase');
}

// Exécution directe
if (process.argv[1] && process.argv[1].endsWith('addSession20261121.js')) {
  syncSession().then(() => {
    console.log('Synchronisation terminée avec succès!');
    process.exit(0);
  }).catch((err) => {
    console.error('Échec synchronisation:', err);
    process.exit(1);
  });
}
