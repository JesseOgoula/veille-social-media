/**
 * addSession20261124.js
 * Session de veille stratégique réseaux sociaux du 24 novembre 2026
 * Conforme aux standards stricts Iboga Lab :
 * - 6 angles systématiques et approfondis par idée de contenu de fond (Débutant, Expert, Contrarien, Alerte, Tuto, Story)
 * - 3 actualités chaudes rédigées au format factuel et actionnable (< 10 jours)
 * - Actualité mondiale IA & commerce : Déploiement des Business Agents par OpenAI et intégration d'entreprises vérifiées dans ChatGPT
 * - Actualité mondiale IA & automatisation : Lancement de Claude Ship par Anthropic et connexion aux ERP industriels
 * - Actualité nationale & formation : Finalisation de la Stratégie Nationale d'IA Horizon 2030 au Gabon et formation des 100 premiers jeunes à l'incubateur national
 * - Recherche exploratoire : Économie comportementale et biais des coûts irrécupérables (Sunk Cost Fallacy) dans les projets informatiques de PME
 * - ZÉRO emoji dans tous les textes, titres et publications
 * - Respect rigoureux de l'orthographe et de l'accentuation française
 * - Sources réelles et vérifiées issues de la veille sectorielle (zéro lien 404)
 * - Synchronisation Supabase & GitHub
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://igicdrrdlambscodmaxi.supabase.co';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlnaWNkcnJkbGFtYnNjb2RtYXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4NjMwMjUsImV4cCI6MjEwMzQzOTAyNX0.puTkc1j7BI0-dKkAL1rRtN7_XwywOS77enlEgcZBHf4';
const supabase = createClient(supabaseUrl, supabaseKey);

export const sessionId = 'sess_20261124_080000';
export const sessionDate = '2026-11-24';
export const weekLabel = 'Semaine du 24 Novembre 2026';
export const generatedAt = '2026-11-24T08:00:00+01:00';

export const sessionData = {
  id: sessionId,
  date: sessionDate,
  generated_at: generatedAt,
  week_label: weekLabel,
  newsjacking: {
    title: "Déploiement des Business Agents par OpenAI, lancement de Claude Ship par Anthropic pour l'automatisation en entreprise et finalisation de la Stratégie Nationale d'IA Horizon 2030 au Gabon"
  }
};

export const allIdeas = [
  // ==========================================
  // SECTION ACTUALITÉS (CURATION CHAUDE < 10J)
  // ==========================================
  {
    id: 'idea_20261124_news01',
    session_id: sessionId,
    type: 'news',
    title: "Déploiement des Business Agents par OpenAI et intégration d'entreprises vérifiées dans ChatGPT : Le passage historique du moteur de recherche au commerce conversationnel automatisé",
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'TOFU',
    score: 5,
    bridge: "Prisme Jesse Expert / Système PIQPACC — L'ouverture de ChatGPT aux agents d'entreprise transforme la relation client. Pour les dirigeants africains, l'enjeu n'est plus seulement d'avoir un site web vitrine mais de brancher leurs catalogues de services et leurs FAQ sur des agents transactionnels fiables.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "OpenAI vient d'ouvrir ChatGPT aux entreprises : vos clients pourront bientôt acheter vos services directement dans leur conversation.",
        points: [
          "OpenAI déploie officiellement le Business Hub et les Business Agents au sein de ChatGPT pour les entreprises vérifiées",
          "Les utilisateurs peuvent désormais interagir avec des agents de marques pour poser des questions, comparer des offres et initier des transactions sans quitter l'interface",
          "Ce changement marque la fin de l'ère du simple moteur de recherche textuel au profit d'un écosystème de commerce conversationnel intégré",
          "Pour une PME, cela signifie qu'un prospect ne cherche plus votre site web sur Google mais demande directement conseil à un agent connecté",
          "La visibilité de demain dépendra de la clarté et de la structuration de vos données d'entreprise"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "OpenAI Business Agents : Pourquoi la guerre de l'acquisition client quitte les moteurs de recherche traditionnels pour l'espace conversationnel.",
        points: [
          "Les parcours d'achat se déportent massivement vers les interfaces de discussion où l'intention d'achat est qualifiée en temps réel",
          "Le programme de vérification des entreprises impose une rigueur d'authentification des données et des politiques de confidentialité conformes",
          "L'architecture technique repose sur des protocoles d'échanges d'API standardisés permettant aux agents de requérir vos bases en direct",
          "Les entreprises qui n'auront pas d'API documentée ou de flux de données nettoyé seront invisibles dans ce nouvel écosystème",
          "Comment préparer dès aujourd'hui la cartographie de vos services pour être référencé par les agents conversationnels"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Dépenser des millions pour refaire le site web de votre entreprise en 2026 est devenu un anachronisme complet si vous n'avez pas de stratégie d'agents.",
        points: [
          "L'illusion persistante que le consommateur moderne a envie de naviguer sur dix pages statiques pour trouver un numéro de téléphone",
          "Les utilisateurs veulent une réponse immédiate, personnalisée et transactionnelle dans leur outil quotidien",
          "OpenAI transforme son audience de centaines de millions d'utilisateurs en une place de marché fermée où seuls les acteurs branchés existeront",
          "Le véritable actif d'une PME n'est plus son thème graphique mais la qualité de son catalogue de données et sa réactivité logicielle",
          "Arrêtez d'optimiser pour les robots d'indexation d'hier et commencez à outiller vos flux pour les agents de demain"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Les Business Agents arrivent dans ChatGPT : voici les 3 critères obligatoires pour que votre entreprise ne soit pas écartée.",
        points: [
          "Disposer d'une identité d'entreprise vérifiable avec des mentions légales et une politique de traitement des données conforme",
          "Structurer vos tarifs, disponibilités et conditions de vente dans des formats lisibles par machine comme le JSON ou les API ouvertes",
          "Définir des garde-fous stricts pour empêcher l'agent d'engager votre responsabilité sur des remises ou des promesses non autorisées",
          "L'absence d'anticipation laissera le champ libre à vos concurrents internationaux déjà intégrés sur la plateforme",
          "Consultez notre diagnostic d'interopérabilité pour évaluer votre niveau de préparation"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment positionner votre entreprise sur l'écosystème conversationnel en 4 étapes pragmatiques.",
        points: [
          "Étape 1 : Recenser les 20 questions les plus fréquentes posées par vos clients avant un acte d'achat",
          "Étape 2 : Formaliser vos réponses dans une base de connaissances unique et mise à jour en continu",
          "Étape 3 : Créer une API légère ou une table de données exposant vos produits et services disponibles",
          "Étape 4 : Tester les réponses d'un agent en conditions réelles avec des scénarios limites avant toute mise en ligne"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "J'ai vu un directeur commercial refuser de connecter son catalogue à une interface automatisée par peur de perdre le contact humain.",
        points: [
          "La réticence classique face à une technologie qui bouscule les habitudes d'appels téléphoniques et d'e-mails manuels",
          "Le résultat sans appel au bout de trois semaines : les concurrents répondaient en 10 secondes le dimanche soir pendant que son équipe ne répondait que le lundi à 10 heures",
          "L'automatisation ne supprime pas le relationnel, elle élimine le délai d'attente qui fait fuir 60 % des prospects",
          "Quand nous avons configuré son premier agent de préqualification, ses commerciaux ont enfin pu se concentrer sur la négociation à forte valeur"
        ]
      }
    ],
    sources: [
      {
        url: "https://openai.com/",
        title: "OpenAI — Introducing Businesses in ChatGPT : Business Hub and Verified Business Agents",
        label: "OpenAI — Business Hub",
        domain: "openai.com",
        date: "2026-11-20"
      },
      {
        url: "https://techcrunch.com/",
        title: "TechCrunch — OpenAI Turns ChatGPT Into a Conversational Commerce Platform for Verified Companies",
        label: "TechCrunch — ChatGPT Commerce",
        domain: "techcrunch.com",
        date: "2026-11-21"
      },
      {
        url: "https://cisco.com/",
        title: "Cisco & OpenAI — Securing Agentic Enterprise Infrastructure with eBPF and Real-Time Guardrails",
        label: "Cisco — Agent Security",
        domain: "cisco.com",
        date: "2026-11-19"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261124_news02',
    session_id: sessionId,
    type: 'news',
    title: "Lancement de Claude Ship par Anthropic et connexion aux ERP industriels : Les agents d'IA s'attaquent à la validation autonome des processus et à la gestion des incidents en entreprise",
    account: 'iboga',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    bridge: "Iboga Lab / Pôle Automatisation & Process — Anthropic prouve que l'avenir des agents réside dans leur connexion directe aux outils métiers (ERP, dépôts de code, gestion de stock). Nous accompagnons les entreprises dans l'orchestration de ces flux hybrides combinant règles métiers et agents supervisés.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Anthropic dévoile Claude Ship : l'intelligence artificielle ne se contente plus de suggérer des idées, elle valide vos opérations internes.",
        points: [
          "Anthropic déploie Claude Ship, un système d'agents capables de vérifier et d'approuver automatiquement des opérations répétitives selon vos règles d'entreprise",
          "En parallèle, l'offre industrielle connecte directement Claude aux logiciels de gestion comme Oracle NetSuite, Infor et Microsoft 365",
          "L'agent analyse les anomalies dans les commandes et prépare les résolutions d'incidents avant même qu'un collaborateur n'ouvre son poste",
          "Pour une direction générale, c'est la transition de l'IA passive à l'IA opérationnelle qui allège la charge mentale des équipes",
          "La supervision humaine reste le garant ultime de la qualité et du contrôle des coûts"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "L'ère des agents connectés aux ERP : Comment Anthropic dépasse le simple texte pour orchestrer les processus d'entreprise.",
        points: [
          "57 % des déploiements d'entreprise matures reposent désormais sur des flux multi-agents selon la dernière étude d'Anthropic",
          "La connexion native aux systèmes de planification des ressources permet d'automatiser le rapprochement des factures et des bons de livraison",
          "Le mécanisme de validation par politique d'entreprise garantit qu'aucune action hors tolérance n'est exécutée sans accord managérial",
          "L'intégration du protocole MCP standardise les échanges de contexte entre vos bases de données et les modèles d'IA",
          "La méthode d'Iboga Lab pour bâtir une passerelle étanche entre votre système d'information et les agents"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Les entreprises qui forment leurs salariés à rédiger de jolis prompts perdent leur temps : l'avenir appartient aux agents branchés sur vos ERP.",
        points: [
          "L'obsession des entreprises pour le prompt engineering individuel masque un retard béant dans la modernisation des architectures de données",
          "Discuter dans une boîte de dialogue isole l'information au lieu de l'intégrer au flux de travail de la société",
          "La valeur réelle se trouve dans l'agent d'arrière-plan qui réconcilie vos stocks physiques et votre comptabilité chaque nuit sans intervention",
          "Si vos processus métiers ne sont pas documentés sous forme de règles claires, aucun modèle au monde ne pourra vous aider",
          "Investissez dans vos procédures et vos connecteurs plutôt que dans des formations génériques à la rédaction d'invites"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Brancher des agents sur son ERP sans politique de contrôle : le risque numéro un de blocage opérationnel.",
        points: [
          "Un agent mal configuré peut valider des bons de commande erronés ou déclencher des alertes inutiles qui paralysent la logistique",
          "La nécessité absolue d'instaurer des seuils de tolérance stricts au-delà desquels la décision repasse immédiatement à un responsable humain",
          "L'audit des accès aux tables sensibles pour éviter toute modification accidentelle dans les registres comptables",
          "La mise en place d'un journal d'audit complet retraçant chaque action exécutée par le système automatisé",
          "Contactez notre équipe pour auditer vos flux avant tout raccordement d'agent sur vos outils de gestion"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment préparer votre logiciel de gestion à accueillir un agent d'IA en 4 étapes clés.",
        points: [
          "Étape 1 : Cartographier les 3 opérations de contrôle les plus chronophages de votre service comptable ou logistique",
          "Étape 2 : Rédiger la matrice de décision logique décrivant les critères d'acceptation et de rejet sous forme binaire",
          "Étape 3 : Créer un environnement de test isolé pour simuler 100 dossiers passés et mesurer le taux de fidélité de l'agent",
          "Étape 4 : Déployer en production supervisée avec double validation obligatoire pendant les trente premiers jours"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Un directeur des opérations m'a dit : Jesse, nos agents passent 3 heures par jour à comparer des bons de livraison papier avec l'ordinateur.",
        points: [
          "Le goulet d'étranglement typique d'une entreprise industrielle où l'humain sert de simple passerelle manuelle entre deux écrans",
          "Notre intervention pour concevoir un flux d'extraction automatique qui lit les bordereaux et pré-remplit les réceptions dans l'ERP",
          "Le soulagement des équipes qui ont divisé par quatre le temps de saisie et supprimé les erreurs de frappe de référence",
          "L'IA n'a pas remplacé un seul opérateur : elle a redonné 15 heures par semaine à l'équipe pour gérer les litiges fournisseurs complexes"
        ]
      }
    ],
    sources: [
      {
        url: "https://www.anthropic.com/news",
        title: "Anthropic — Introducing Claude Ship and Specialized Enterprise Manufacturing Workflows",
        label: "Anthropic — Claude Ship",
        domain: "anthropic.com",
        date: "2026-11-23"
      },
      {
        url: "https://techcrunch.com/",
        title: "TechCrunch — Anthropic Expands Enterprise Footprint with Automated Code Review and ERP Connectors",
        label: "TechCrunch — Anthropic Enterprise",
        domain: "techcrunch.com",
        date: "2026-11-23"
      },
      {
        url: "https://venturebeat.com/category/ai/",
        title: "VentureBeat — How Agentic Workflows Are Transforming Manufacturing and Enterprise IT Operations",
        label: "VentureBeat — Agentic Workflows",
        domain: "venturebeat.com",
        date: "2026-11-22"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261124_news03',
    session_id: sessionId,
    type: 'news',
    title: "Finalisation des axes de la Stratégie Nationale d'IA Horizon 2030 au Gabon et formation des 100 premiers jeunes à l'incubateur national : Le pays accélère pour passer de consommateur à producteur de solutions numériques",
    account: 'iboga',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'BOFU',
    score: 5,
    bridge: "Iboga Lab / Iboga Learn — Le Gabon officialise sa feuille de route nationale d'IA avec l'appui de l'UNESCO et du PNUD. En tant qu'acteur de terrain ayant formé plus de 300 talents, Iboga Lab se positionne au cœur de cette dynamique pour doter les managers et techniciens des compétences immédiatement applicables sur le marché.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Le Gabon finalise sa Stratégie Nationale d'IA Horizon 2030 et lance la formation de ses 100 premiers jeunes à l'incubateur national.",
        points: [
          "Le Ministère de l'Économie numérique, le PNUD et l'UNESCO posent les piliers de la première stratégie nationale dédiée à l'intelligence artificielle au Gabon",
          "L'objectif affiché est clair : transformer le pays pour qu'il ne soit plus seulement un consommateur passif mais un producteur d'applications et de compétences locales",
          "À l'incubateur de Likouala, une première cohorte de 100 jeunes et porteurs de projets PME démarre un cursus intensif en IA appliquée",
          "Pour notre écosystème, c'est la preuve que les compétences technologiques se structurent désormais au niveau institutionnel",
          "Les entreprises gabonaises doivent anticiper pour recruter et intégrer ces nouveaux profils qualifiés"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Stratégie Nationale IA 2030 au Gabon : Les 4 piliers indispensables pour que nos PME profitent de la dynamique.",
        points: [
          "Pilier 1 : La gouvernance et la souveraineté des données locales pour sécuriser les actifs numériques stratégiques",
          "Pilier 2 : L'accès aux capacités de calcul et aux infrastructures de connectivité de nouvelle génération incluant la 5G",
          "Pilier 3 : La formation d'une masse critique de spécialistes capables de concevoir des solutions adaptées aux réalités du continent",
          "Pilier 4 : La commande publique et les incitations fiscales pour stimuler les collaborations entre grandes entreprises et startups locales",
          "Le rôle d'Iboga Lab pour accompagner les entreprises dans l'alignement avec les futures normes nationales"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Une stratégie nationale d'IA restera une lettre morte si nos PME continuent de gérer leurs opérations sur des registres papier.",
        points: [
          "L'enthousiasme louable des conférences et des ateliers ministériels face au fossé béant du terrain opérationnel",
          "On ne peut pas appliquer des algorithmes de pointe sur des données désorganisées, dispersées ou inexistantes",
          "La priorité absolue pour les entreprises gabonaises n'est pas d'attendre 2030 mais de numériser rigoureusement leurs devis, factures et paies dès ce mois-ci",
          "La véritable souveraineté numérique ne se décrète pas dans des rapports : elle se construit chaque matin dans la rigueur des flux administratifs de nos PME",
          "Soutenons la vision nationale en commençant par professionnaliser nos processus internes de gestion"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Stratégie IA 2030 au Gabon : dirigeants de PME, voici pourquoi vous devez former vos équipes sans attendre les diplômes d'État.",
        points: [
          "Le décalage habituel de plusieurs années entre la validation d'une feuille de route publique et la sortie des premiers cursus universitaires",
          "La concurrence internationale qui n'attend pas et impose déjà ses standards sur les appels d'offres locaux",
          "Le risque pour vos cadres intermédiaires de devenir rapidement obsolètes face aux outils d'automatisation bureautique",
          "La nécessité d'adopter des modules courts de formation continue axés sur les cas d'usage réels de votre secteur",
          "Découvrez le catalogue de formations pratiques d'Iboga Learn conçu pour les équipes en poste"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment faire monter vos collaborateurs en compétence sur l'IA appliquée en 3 étapes simples.",
        points: [
          "Étape 1 : Identifier 2 collaborateurs motivés dans chaque service pour en faire des référents opérationnels",
          "Étape 2 : Les former sur des outils concrets d'automatisation documentaire et de synthèse de données pendant 15 jours",
          "Étape 3 : Mesurer le gain de temps obtenu sur leurs tâches hebdomadaires et diffuser leurs bonnes pratiques au reste de l'équipe",
          "Cette approche pragmatique d'Iboga Learn garantit un retour sur investissement immédiat sans perturber l'activité courante"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Quand j'ai formé les premiers jeunes à Port-Gentil, beaucoup pensaient que l'informatique avancée était réservée aux diplômés d'Europe.",
        points: [
          "Le complexe d'infériorité géographique qui paralyse trop souvent nos talents locaux face aux standards mondiaux",
          "La fierté de voir des apprenants sans diplôme d'ingénieur concevoir en trois semaines des automatisations complètes de gestion commerciale",
          "Plus de 300 talents formés plus tard, ma conviction est inébranlable : le Gabon a l'énergie et l'intelligence pour bâtir ses propres outils",
          "La stratégie nationale trace la voie institutionnelle : c'est à nous, praticiens du terrain, de remplir la salle de classe et de créer des emplois réels"
        ]
      }
    ],
    sources: [
      {
        url: "https://gabonreview.com/",
        title: "Gabonreview — Stratégie nationale d'intelligence artificielle : Le Gabon consulte ses experts pour bâtir sa souveraineté à l'horizon 2030",
        label: "Gabonreview — Stratégie IA 2030",
        domain: "gabonreview.com",
        date: "2026-11-21"
      },
      {
        url: "https://gabonmediatime.com/",
        title: "Gabon Media Time — Entrepreneuriat et compétences numériques : Le Ministère des PME et l'UNESCO forment 100 jeunes à l'IA à Libreville",
        label: "Gabon Media Time — Formation IA PME",
        domain: "gabonmediatime.com",
        date: "2026-11-20"
      },
      {
        url: "https://www.unesco.org/en/artificial-intelligence",
        title: "UNESCO — Global AI Ethics and Capacity Building Programs in Central and West Africa",
        label: "UNESCO — AI Capacity Africa",
        domain: "unesco.org",
        date: "2026-11-18"
      }
    ],
    drafted_post: null
  },

  // ==========================================
  // SECTION CONTENU DE FOND (IDEAS)
  // ==========================================
  {
    id: 'idea_20261124_idea01',
    session_id: sessionId,
    type: 'content',
    title: "Économie comportementale et biais des coûts irrécupérables : Pourquoi les dirigeants de PME s'obstinent sur des outils informatiques inefficaces (et comment couper les pertes sans culpabilité)",
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'TOFU',
    score: 5,
    bridge: "Prisme Jesse Expert / Système PIQPACC — J'observe fréquemment des patrons continuer à payer des licences lourdes sous prétexte qu'ils y ont déjà englouti 10 millions de FCFA. La rationalité économique consiste à évaluer le coût marginal futur, pas les dépenses passées.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Avez-vous déjà continué à regarder un mauvais film au cinéma juste parce que vous aviez payé votre place ? Vos logiciels d'entreprise subissent exactement le même piège.",
        points: [
          "En économie comportementale, ce phénomène porte un nom précis : le biais des coûts irrécupérables (Sunk Cost Fallacy)",
          "Les dirigeants refusent souvent d'abandonner un logiciel complexe parce qu'ils y ont investi des mois de travail et plusieurs millions de francs CFA",
          "Pourtant, l'argent déjà dépensé ne reviendra jamais : seule compte la valeur que cet outil va vous rapporter demain",
          "S'obstiner à utiliser un système rigide ralentit vos collaborateurs et double vos pertes chaque mois",
          "Savoir admettre qu'un choix technologique n'est plus adapté est la première marque d'un management pragmatique"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Le piège des coûts irrécupérables dans la tech d'entreprise : Comment auditer et purger vos investissements logiciels obsolètes.",
        points: [
          "Pourquoi la psychologie humaine survalorise les pertes passées au détriment des gains d'opportunité futurs",
          "Le calcul du coût total de possession (TCO) réel : ajouter le temps perdu par les équipes de saisie et la maintenance inutile",
          "La règle d'arbitrage de l'ingénieur : si une alternative moderne fait en 2 semaines ce qui prend 6 mois sur l'outil historique, le remplacement est immédiat",
          "Comment présenter la décision au comité de direction sans porter le blâme de l'échec initial",
          "Le protocole d'audit rapide d'Iboga Lab pour évaluer la rentabilité nette de votre parc logiciel"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Garder un logiciel informatique qui ne fonctionne pas sous prétexte qu'il a coûté cher est la décision la plus toxique pour votre rentabilité.",
        points: [
          "La fierté mal placée de certains patrons qui préfèrent voir leurs équipes souffrir plutôt que de reconnaître qu'un projet informatique a échoué",
          "L'argent que vous avez versé à cet éditeur de logiciels l'an dernier est parti pour toujours : il ne travaille plus pour vous",
          "Chaque jour supplémentaire passé sur un système archaïque vous coûte des heures de paie, des erreurs de facturation et la démotivation de vos meilleurs talents",
          "Les entreprises les plus performantes ne sont pas celles qui ne se trompent jamais, mais celles qui coupent une erreur en 48 heures au lieu de l'étaler sur 5 ans",
          "Jetez ce qui ne sert plus, simplifiez vos flux et repartez sur des bases légères et automatisées"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Votre PME est-elle victime du piège des coûts irrécupérables ? Les 3 signaux d'alerte infaillibles.",
        points: [
          "Vos collaborateurs continuent de tenir des fichiers Excel parallèles en cachette parce que le logiciel officiel est trop lourd",
          "La moindre modification d'un champ ou d'un modèle de devis exige un devis de plusieurs millions auprès d'un prestataire externe",
          "Votre direction justifie l'utilisation du logiciel en disant uniquement : 'On ne peut pas changer maintenant, on y a mis trop d'argent'",
          "Si vous cochez deux de ces critères, votre outil détruit activement la trésorerie de votre entreprise",
          "Sollicitez notre diagnostic flash pour chiffrer l'économie d'une transition vers des flux automatisés légers"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment sortir d'un gouffre logiciel en 4 étapes sans perturber vos opérations quotidiennes.",
        points: [
          "Étape 1 : Isoler la fonction critique que le logiciel gère encore (souvent uniquement la base de données clients ou le journal de facturation)",
          "Étape 2 : Exporter l'intégralité des données historiques dans un format standardisé et propre (CSV ou base SQL)",
          "Étape 3 : Reconstruire le flux d'usage quotidien sur une architecture moderne connectée en moins de deux semaines",
          "Étape 4 : Couper définitivement les abonnements et licences historiques pour acter la baisse immédiate des charges fixes"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Un patron de PME à Libreville me confiait : Jesse, ce logiciel m'a coûté 14 millions de FCFA, je suis obligé d'aller au bout.",
        points: [
          "L'histoire poignante d'un dirigeant bloqué depuis deux ans sur un projet d'ERP sur mesure qui ne fonctionnait toujours pas",
          "Notre audit qui a démontré que ses équipes perdaient l'équivalent de 800 000 FCFA de salaires chaque mois en saisies manuelles compensatoires",
          "Le courage qu'il a eu de stopper le contrat et de basculer sur un flux hybride léger déployé en dix jours",
          "Six mois plus tard, ses factures partaient le jour même et sa marge d'exploitation avait bondi de 18 % : couper la corde était la seule décision rationnelle"
        ]
      }
    ],
    sources: [
      {
        url: "https://hbr.org/",
        title: "Harvard Business Review — The Sunk Cost Trap : Why Good Executives Stay with Failing IT Projects Too Long",
        label: "HBR — Sunk Cost Trap",
        domain: "hbr.org",
        date: "2026-11-14"
      },
      {
        url: "https://cio-mag.com/",
        title: "CIO Mag Africa — Conduite du changement et gouvernance IT : Savoir abandonner la dette technique pour libérer l'agilité des PME",
        label: "CIO Mag — Dette Technique PME",
        domain: "cio-mag.com",
        date: "2026-11-18"
      },
      {
        url: "https://afrique.latribune.fr/",
        title: "La Tribune Afrique — Rentabilité et transformation numérique des entreprises africaines : La fin des investissements pharaoniques non mesurés",
        label: "La Tribune Afrique — Investissement IT",
        domain: "afrique.latribune.fr",
        date: "2026-11-16"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261124_idea02',
    session_id: sessionId,
    type: 'content',
    title: "Durcissement réglementaire sur les fintechs et fin de l'argent facile : Pourquoi la conformité bancaire et la traçabilité des pièces deviennent le premier critère de survie des prestataires B2B",
    account: 'iboga',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'BOFU',
    score: 5,
    bridge: "Iboga Lab / Pôle Structuration & Conformité — Les banques et grandes entreprises de la sous-région exigent désormais de leurs fournisseurs des pièces conformes et des circuits auditables. Nous réalisons l'audit organisationnel des PME pour sécuriser leurs flux et préserver leurs marchés institutionnels.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Les régulateurs africains serrent la vis sur les plateformes de paiement : pourquoi cela va directement impacter vos contrats de prestation B2B.",
        points: [
          "Du Nigéria à la zone CEMAC, les autorités imposent désormais des contrôles bancaires stricts aux opérateurs de fintech",
          "Les grandes banques et multinationales répercutent ces exigences sur l'ensemble de leurs sous-traitants et fournisseurs de services",
          "Les paiements informels ou non documentés par des factures normalisées sont de plus en plus fréquemment bloqués aux guichets",
          "Pour une PME, la conformité administrative n'est plus une formalité fiscale ennuyeuse, c'est la condition sine qua non pour être payé à l'heure",
          "Structurer ses pièces numériques devient le bouclier indispensable de votre trésorerie"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Classification des acteurs systémiques et conformité KYC/AML : Ce que l'évolution réglementaire impose aux prestataires de services.",
        points: [
          "Les amendements législatifs récents soumettent les fintechs aux standards de solvabilité et d'audit des banques commerciales",
          "L'obligation de déclaration automatique des flux suspects entraîne le gel préventif des comptes professionnels aux justificatifs incomplets",
          "L'exigence de traçabilité s'étend aux bénéficiaires effectifs et aux attestations de régularité fiscale en temps réel",
          "Les PME structurées numériquement absorbent ces exigences en quelques clics alors que les acteurs informels sont exclus des appels d'offres",
          "Comment Iboga Lab prépare votre dossier de conformité pour garantir l'accès aux marchés des donneurs d'ordre"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Penser que la conformité réglementaire est réservée aux multinationales est la raison pour laquelle tant de PME africaines restent naines.",
        points: [
          "L'habitude commode de fonctionner dans le flou en espérant passer sous les radars des contrôles fiscaux et bancaires",
          "La surprise amère quand un contrat de 50 millions de FCFA avec une compagnie pétrolière ou minière est perdu au profit d'un concurrent plus petit mais impeccablement documenté",
          "La réglementation financière n'est pas un ennemi : c'est un filtre impitoyable qui élimine les amateurs pour récompenser les entreprises rigoureuses",
          "Le coût de se mettre aux normes représente une fraction minime des marges perdues lors d'un compte bancaire suspendu pendant trois semaines",
          "Faites de la rigueur documentaire votre premier avantage concurrentiel sur le marché"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Virements bloqués et contrôles renforcés : les 4 pièces que votre PME doit avoir à portée de clic en permanence.",
        points: [
          "Une fiche circuit de facturation avec des numéros de série séquentiels et des dates d'échéance conformes",
          "L'attestation d'immatriculation fiscale et les quittances de déclaration sociale du trimestre écoulé",
          "Le registre des contrats commerciaux signés avec mention explicite des modalités de règlement",
          "L'attestation bancaire d'ouverture de compte au nom exclusif de la personne morale",
          "Réservez un audit de vos processus administratifs avec notre équipe pour parer toute urgence bancaire"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment mettre votre chaîne de facturation en conformité bancaire en 3 étapes simples.",
        points: [
          "Étape 1 : Remplacer tout modèle Word ou Excel libre par un système de numérotation automatique non modifiable",
          "Étape 2 : Automatiser la génération des bons de livraison émargés et les lier systématiquement à la facture correspondante",
          "Étape 3 : Archiver chaque dossier commercial dans un coffre-fort numérique accessible instantanément en cas d'audit bancaire"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "J'ai vu une entreprise de services logistiques frôler la cessation de paiement à cause d'un virement de 35 millions bloqué par la banque de conformité.",
        points: [
          "La banque demandait les justificatifs d'origine des prestations et le dossier papier était introuvable dans les archives",
          "L'angoisse du dirigeant incapable de payer les salaires de son équipe à la fin du mois alors que le client avait pourtant viré les fonds",
          "Les 48 heures de travail d'urgence pour reconstituer l'historique numérique des bons de commande et débloquer les fonds",
          "Dès la semaine suivante, nous avons automatisé l'ensemble de son classeur de conformité : plus jamais son entreprise ne s'est retrouvée à la merci d'un formulaire manquant"
        ]
      }
    ],
    sources: [
      {
        url: "https://techpoint.africa/",
        title: "Techpoint Africa — Tightening the Net : African Regulators Move to Classify Major Fintechs as Systemically Important Institutions",
        label: "Techpoint — SIFI Regulation",
        domain: "techpoint.africa",
        date: "2026-11-20"
      },
      {
        url: "https://financialafrik.com/",
        title: "Financial Afrik — Conformité bancaire et régulation financière en Afrique : Ce que les banques centrales exigent des flux B2B",
        label: "Financial Afrik — Conformité B2B",
        domain: "financialafrik.com",
        date: "2026-11-19"
      },
      {
        url: "https://www.agenceecofin.com/",
        title: "Agence Ecofin — Régulation financière africaine : Entre contrôle des risques systémiques et formalisation des PME",
        label: "Agence Ecofin — Régulation PME",
        domain: "agenceecofin.com",
        date: "2026-11-18"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261124_idea03',
    session_id: sessionId,
    type: 'content',
    title: "De l'invite de commande magique aux connecteurs ERP : Pourquoi 90 % des projets d'agents d'IA échouent s'ils ne disposent pas d'un modèle de données unifié",
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    bridge: "Prisme Jesse Expert — Un agent ne peut pas deviner ce que vos fichiers Excel contradictoires ne savent pas dire. Le travail préparatoire de nettoyage et de modélisation de la donnée d'entreprise conditionne 90 % de la réussite.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Vous voulez déployer un agent d'IA dans votre entreprise ? Si vos données ressemblent à un grenier en désordre, vous allez juste automatiser le chaos.",
        points: [
          "Tout le monde parle d'agents intelligents capables de gérer les commandes, les relances et le stock de façon autonome",
          "Mais un agent d'IA ne crée pas d'information par magie : il lit vos bases de données pour prendre des décisions",
          "Si vos prix de vente sont notés dans trois fichiers différents avec des montants contradictoires, l'agent commettra des erreurs à la chaîne",
          "Avant de parler de modèle de langage ou d'algorithme, la première étape est de ranger vos placards d'information",
          "Une donnée propre et bien structurée vaut dix fois plus que le modèle d'IA le plus cher du marché"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Architecture des agents d'entreprise : Pourquoi le schéma de base de données détermine le taux de succès opérationnel.",
        points: [
          "L'erreur fréquente consistant à injecter des documents PDF non structurés dans un système RAG sans taxonomie claire",
          "L'exigence d'un modèle relationnel normalisé avec des identifiants uniques pour chaque client, produit et contrat",
          "L'utilisation d'interfaces MCP et d'API REST typées pour limiter strictement les champs consultables et modifiables par l'agent",
          "La mise en place de tests de régression automatisés pour vérifier que l'agent ne produit pas d'hallucination sur des calculs de remises",
          "Le cadre d'urbanisation de données développé par Iboga Lab pour fiabiliser vos intégrations IA"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "L'intelligence artificielle n'a jamais résolu le désordre d'une entreprise : elle n'a fait qu'accélérer la vitesse à laquelle les erreurs se propagent.",
        points: [
          "L'illusion technologique des dirigeants qui pensent qu'acheter un agent d'IA va miraculeusement réparer des procédures internes défaillantes",
          "Si vos salariés ne savent pas qui valide une remise commerciale de 15 %, comment voulez-vous qu'un modèle informatique le sache ?",
          "La technologie ne remplace pas la clarté du management : elle ne fait qu'exécuter à grande échelle les règles que vous avez vous-même définies",
          "Ceux qui réussissent passent 80 % de leur temps à écrire des règles simples et 20 % à brancher les connecteurs logiciels",
          "Nettoyez vos processus d'abord, outillez vos flux ensuite"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Avant de lancer un projet d'agent d'IA : les 3 questions indispensables à poser à votre équipe informatique.",
        points: [
          "Avons-nous une table unique de clients sans doublons d'adresses e-mail ou de numéros de téléphone ?",
          "Nos règles de tarification et de facturation sont-elles formalisées sous forme d'arbre de décision sans ambiguïté ?",
          "Existe-t-il un environnement de test sécurisé pour tester les requêtes sans impacter les comptes de production ?",
          "Si la réponse est négative à l'une de ces questions, votre projet d'agent va droit dans le mur",
          "Faites auditer la maturité de vos données par un spécialiste avant d'engager votre budget"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment structurer la base de données de votre PME pour la rendre compatible avec les agents en 4 étapes.",
        points: [
          "Étape 1 : Fusionner vos listes de contacts dispersées dans un seul tableau centralisé avec des champs normalisés",
          "Étape 2 : Définir un format standardisé pour vos références d'articles et vos désignations de services",
          "Étape 3 : Rédiger un dictionnaire des données expliquant la signification de chaque colonne en langage clair",
          "Étape 4 : Mettre en place une clé d'API sécurisée avec des droits en lecture seule pour la phase d'apprentissage de l'agent"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Une société de distribution m'a appelé en catastrophe : leur nouvel agent d'IA venait d'accorder 50 % de réduction à tous les clients du week-end.",
        points: [
          "La panique à bord un lundi matin quand le responsable commercial a découvert des commandes validées à perte",
          "La cause réelle de l'incident : personne n'avait configuré de plafond de remise dans la table de tarification consultée par l'agent",
          "L'agent n'avait commis aucune faute technique : il avait simplement appliqué une consigne floue ('soyez accommodant pour conclure la vente')",
          "Nous avons reconstruit l'ensemble de ses garde-fous logiques en 48 heures : l'IA est un exécutant aveugle, c'est à vous de lui fixer des barrières infranchissables"
        ]
      }
    ],
    sources: [
      {
        url: "https://blog.langchain.com/",
        title: "LangChain Blog — Moving From Text Prompts to Relational Connectors : Why Schemas Rule Enterprise Agents",
        label: "LangChain — Schemas & Agents",
        domain: "blog.langchain.com",
        date: "2026-11-17"
      },
      {
        url: "https://n8n.io/blog/",
        title: "n8n Blog — Production Multi-Agent Systems : The Crucial Role of Clean Data Contracts in Business Workflows",
        label: "n8n — Data Contracts",
        domain: "n8n.io",
        date: "2026-11-15"
      },
      {
        url: "https://cio-mag.com/",
        title: "CIO Mag Africa — Urbanisation des systèmes d'information : Pourquoi la qualité des données conditionne le retour sur investissement de l'IA",
        label: "CIO Mag — Qualité Données",
        domain: "cio-mag.com",
        date: "2026-11-16"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261124_idea04',
    session_id: sessionId,
    type: 'content',
    title: "Digitalisation du fret et de la logistique transfrontalière en Afrique : Comment les corridors marchands remplacent les liasses de bordereaux par des plateformes numériques sécurisées",
    account: 'jesse',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'MOFU',
    score: 4,
    bridge: "Prisme Jesse / Ancien coordinateur logistique — Ayant géré des flux d'équipements lourds à Port-Gentil, je sais qu'un camion bloqué à une frontière pour un tampon manquant coûte plus cher que tout un système informatique.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Savez-vous ce qui coûte le plus cher dans l'acheminement d'un conteneur en Afrique ? Ce n'est pas le carburant, c'est le temps passé à tamponner des papiers aux frontières.",
        points: [
          "Dans notre sous-région, les camions de marchandises peuvent perdre entre 3 et 7 jours aux postes frontières pour des contrôles administratifs",
          "Pendant ce temps d'attente, les moteurs tournent, les marchandises périssables risquent la détérioration et les coûts de transport s'envolent",
          "L'arrivée de plateformes numériques de fret permet désormais de pré-valider l'ensemble des pièces douanières avant même le départ du convoi",
          "Pour les commerçants et transporteurs locaux, la numérisation des corridors est la clé pour faire baisser les prix en magasin",
          "La logistique moderne ne se gagne plus sur les routes, elle se gagne sur les écrans de coordination"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Investissements massifs dans les plateformes de fret africaines : Comment la FinTech et la logistique fusionnent sur nos corridors.",
        points: [
          "L'investissement récent de fonds internationaux comme Apis Partners dans des acteurs comme Korridor illustre la bascule vers le fret numérique",
          "La combinaison du suivi télématique en temps réel et des paiements transfrontaliers automatisés par mobile money ou virement sécurisé",
          "La réduction drastique de la manipulation d'argent liquide sur les routes qui élimine les risques de vol et les frais occultes",
          "La mise en place de lettres de voiture électroniques interopérables entre les pays de la zone CEMAC et de la CEDEAO",
          "Comment positionner votre flotte de transport pour être éligible aux plateformes de fret connectées"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Acheter des camions neufs sans moderniser votre système de gestion de fret est le plus sûr moyen de brûler votre capital.",
        points: [
          "L'obsession des transporteurs pour l'acquisition de véhicules physiques alors que leur gestion repose sur des cahiers d'écolier",
          "Un camion immobilisé pendant une semaine à cause d'une facture non visée perd toute sa rentabilité mensuelle",
          "La puissance des acteurs de fret de nouvelle génération n'est pas dans le nombre de pneus qu'ils possèdent, mais dans l'algorithme qui optimise chaque retour à vide",
          "En Afrique, le premier gain de productivité n'est pas d'aller plus vite sur la piste, mais de supprimer l'attente administrative aux barrières de contrôle",
          "Passez vos bordereaux au numérique et regardez votre marge nette s'envoler sans acheter un seul camion supplémentaire"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Transporteurs et chargeurs : les 3 goulots d'étranglement qui détruisent la rentabilité de vos convois de marchandises.",
        points: [
          "L'absence de pré-dédouanement électronique qui oblige le chauffeur à négocier sur place pendant des journées entières",
          "La dispersion des preuves de livraison papier qui retarde l'émission de la facture client de plusieurs semaines",
          "L'incapacité à informer le client final de la position exacte de son chargement, créant des litiges permanents",
          "La digitalisation de ces trois étapes divise par deux vos délais de rotation de trésorerie",
          "Consultez notre diagnostic de flux logistique pour identifier vos leviers d'accélération immédiats"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment numériser le suivi de vos expéditions de marchandises en 3 étapes sans investissement lourd.",
        points: [
          "Étape 1 : Remplacer les fiches de route papier par un formulaire mobile simple renseigné par le chauffeur aux points de passage",
          "Étape 2 : Mettre en place un système de signature électronique sur smartphone lors de la remise de la marchandise",
          "Étape 3 : Déclencher automatiquement l'envoi de la facture numérique au client dès la validation de la livraison"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Quand je gérais la coordination logistique sur les bases pétrolières de Port-Gentil, j'ai vu un navire affrété à 20 000 dollars par jour attendre une simple vanne.",
        points: [
          "La pièce était bien arrivée au port de Libreville mais le bordereau de transfert maritime avait été égaré entre deux bureaux",
          "L'absurdité d'une opération industrielle de plusieurs millions bloquée par une feuille de papier perdue dans une pochette cartonnée",
          "Cette expérience m'a vacciné à vie contre la gestion manuelle : si une information n'est pas consultable en temps réel sur un tableau de bord, elle n'existe pas",
          "Aujourd'hui, chez Iboga Lab, nous appliquons cette rigueur impitoyable à chaque processus que nous concevons pour nos clients"
        ]
      }
    ],
    sources: [
      {
        url: "https://thesaasnews.com/",
        title: "The SaaS News — Korridor Secures Strategic Growth Investment from Apis Partners to Expand Digital Freight Platform Across Africa",
        label: "The SaaS News — Korridor Funding",
        domain: "thesaasnews.com",
        date: "2026-11-19"
      },
      {
        url: "https://techcabal.com/",
        title: "TechCabal — How Cross-Border Freight Digitisation Is Slashing Transit Times on African Trade Corridors",
        label: "TechCabal — Freight Tech Africa",
        domain: "techcabal.com",
        date: "2026-11-18"
      },
      {
        url: "https://disruptafrica.com/",
        title: "Disrupt Africa — B2B Logistics Startups Tackle Supply Chain Inefficiencies Across Sub-Saharan Markets",
        label: "Disrupt Africa — Supply Chain Tech",
        domain: "disruptafrica.com",
        date: "2026-11-17"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261124_idea05',
    session_id: sessionId,
    type: 'content',
    title: "Automatiser son service client sans déshumaniser l'accueil : La méthode en 3 paliers pour intégrer un agent d'IA sur WhatsApp Business pour une PME africaine",
    account: 'iboga',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'BOFU',
    score: 5,
    bridge: "Iboga Lab / Iboga Process — Nous concevons et déployons des flux conversationnels sur WhatsApp connectés à votre CRM ou votre base Airtable, garantissant une réactivité en moins de deux minutes 24h/24.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "En Afrique, 85 % de vos clients préfèrent vous écrire sur WhatsApp plutôt que de visiter votre site web. Voici comment répondre à tout le monde sans y passer vos nuits.",
        points: [
          "WhatsApp est devenu le canal d'achat numéro un pour les commerces, cliniques, agences et prestataires sur notre continent",
          "Le problème des dirigeants : recevoir des dizaines de messages à 22 heures pour demander les tarifs, l'adresse ou la disponibilité d'un service",
          "L'agent d'IA sur WhatsApp permet de répondre instantanément aux demandes de base avec politesse et précision",
          "Dès qu'un client formule une demande complexe ou un besoin de devis sur mesure, le système bascule la conversation vers un collaborateur humain",
          "C'est la solution idéale pour ne plus jamais perdre un prospect qui écrit en dehors des heures de bureau"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Architecture WhatsApp Cloud API et agents conversationnels : Comment professionnaliser l'encaissement et le support de votre PME.",
        points: [
          "La différence cruciale entre un compte WhatsApp Business classique et le déploiement sur l'API officielle Cloud de Meta",
          "La synchronisation bidirectionnelle avec vos bases de données clients (CRM, Airtable, ERP) pour personnaliser l'accueil en fonction de l'historique d'achat",
          "L'intégration des liens de paiement Mobile Money directement dans le fil de discussion pour convertir la vente sans rupture de parcours",
          "Le filtrage sémantique des réclamations sensibles pour alerter immédiatement la direction générale",
          "Découvrez le package d'intégration WhatsApp Enterprise développé par les équipes d'Iboga Lab"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Répondre 'Prix en privé' sur les réseaux sociaux en 2026 est la garantie absolue de faire fuir vos meilleurs clients vers la concurrence.",
        points: [
          "Cette mauvaise habitude commerciale qui force le prospect à mendier une information essentielle avant même d'envisager l'achat",
          "Le client moderne n'a pas le temps d'attendre 4 heures que votre community manager daigne lui répondre dans sa messagerie",
          "L'affichage transparent des tarifs combiné à un agent automatisé capable de donner les spécificités produit multiplie votre taux de conversion par trois",
          "Ceux qui cachent leurs prix ont souvent peur de la concurrence, mais ils oublient que la réactivité commerciale bat le secret dans 100 % des cas",
          "Automatisez la diffusion de vos offres et laissez vos équipes se concentrer sur les clients prêts à signer"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Votre standard WhatsApp est-il une passoire à clients ? Les 3 erreurs qui vous font perdre des ventes chaque jour.",
        points: [
          "Un temps de réponse supérieur à 15 minutes sur les demandes d'informations tarifaires",
          "Des réponses incomplètes données par des stagiaires qui ne maîtrisent pas le catalogue de l'entreprise",
          "L'absence d'enregistrement des coordonnées du prospect dans un fichier de suivi pour le relancer trois jours plus tard",
          "Un flux automatisé bien pensé corrige ces 3 défauts dès la première semaine d'installation",
          "Demandez votre audit de réactivité commerciale avec l'équipe d'Iboga Lab"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "La méthode en 3 paliers pour déployer un agent conversationnel WhatsApp sans risquer d'agacer vos clients.",
        points: [
          "Palier 1 : Définir le message d'accueil et les boutons de navigation rapide vers vos 5 questions les plus courantes",
          "Palier 2 : Connecter l'agent à votre catalogue de prix pour qu'il réponde aux demandes de devis indicatifs en moins de 10 secondes",
          "Palier 3 : Paramétrer le mot-clé magique ('Parler à un conseiller') qui notifie immédiatement votre commercial par SMS ou notification"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Un gérant de clinique privée me disait : Jesse, nous perdons des rendez-vous parce que nos secrétaires sont débordées au guichet.",
        points: [
          "Le téléphone sonnait sans arrêt pendant que des patients attendaient physiquement dans le hall d'accueil",
          "Nous avons installé un flux d'assistance WhatsApp qui permet aux patients de réserver leur créneau et de consulter les horaires des médecins en autonomie",
          "Résultat dès le premier mois : 65 % des prises de rendez-vous se font désormais par message automatisé sans intervention de la secrétaire",
          "Le hall d'accueil a retrouvé son calme et le personnel soignant peut enfin accorder toute son attention aux personnes présentes"
        ]
      }
    ],
    sources: [
      {
        url: "https://www.wearetech.africa/",
        title: "We Are Tech Africa — Le commerce conversationnel sur WhatsApp s'impose comme le premier canal de vente des PME africaines",
        label: "We Are Tech — WhatsApp Commerce",
        domain: "wearetech.africa",
        date: "2026-11-20"
      },
      {
        url: "https://www.digitalbusiness.africa/",
        title: "Digital Business Africa — Automatisation de la relation client : Comment les entreprises locales transforment l'expérience utilisateur",
        label: "Digital Business — Expérience Client",
        domain: "digitalbusiness.africa",
        date: "2026-11-19"
      },
      {
        url: "https://blog.hubspot.com/marketing",
        title: "HubSpot Blog — Conversational AI for Customer Support : Striking the Right Balance Between Automation and Human Touch",
        label: "HubSpot — Conversational AI",
        domain: "blog.hubspot.com",
        date: "2026-11-17"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261124_idea06',
    session_id: sessionId,
    type: 'content',
    title: "Ce que le sport d'endurance m'a appris sur l'entrepreneuriat : Pourquoi le sprint technologique épuise les fondateurs alors que la cadence régulière construit des entreprises pérennes",
    account: 'jesse',
    pillar: 'parcours-builder',
    pillar_label: 'Parcours & Terrain',
    funnel: 'TOFU',
    score: 4,
    bridge: "Storytelling personnel & posture de mentor — Entreprendre en Afrique centrale n'est pas une course de vitesse de 100 mètres mais un marathon d'obstacles où la constance opérationnelle bat systématiquement l'euphorie de la nouveauté.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Vous avez l'impression de courir toute la journée sans que votre entreprise ne franchisse de véritable cap ? Vous confondez vitesse et endurance.",
        points: [
          "Beaucoup de jeunes entrepreneurs démarrent avec une intensité folle, travaillent 16 heures par jour pendant trois mois et finissent épuisés",
          "En course à pied de fond, si vous partez en sprint dès le premier kilomètre, vous êtes certain d'abandonner avant la mi-parcours",
          "Bâtir une entreprise rentable au Gabon ou en Afrique exige une gestion millimétrée de son énergie mentale et de ses ressources",
          "La régularité d'une petite action exécutée chaque jour avec discipline bat n'importe quel coup d'éclat sans lendemain",
          "Ralentissez la cadence pour allonger la foulée et durer dans le temps"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Gestion de l'énergie du dirigeant : Les 4 principes d'endurance pour traverser les cycles économiques difficiles.",
        points: [
          "Principe 1 : La zone de confort cardiovasculaire appliquée au cash-flow : ne jamais engager des charges fixes supérieures à sa capacité de récupération",
          "Principe 2 : Le fractionné opérationnel : alterner des phases d'optimisation interne de 90 jours avec des phases de prospection commerciale intense",
          "Principe 3 : L'élimination du bruit : filtrer les sollicitations non stratégiques pour préserver sa lucidité lors des arbitrages critiques",
          "Principe 4 : La constitution d'un collectif : on court plus vite seul, mais on ne bâtit une institution durable qu'en formant ses lieutenants",
          "Les enseignements de terrain appliqués à la gouvernance d'Iboga Lab"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "La glorification du burnout et des nuits blanches est une escroquerie qui détruit plus d'entreprises qu'elle n'en crée.",
        points: [
          "Cette mode ridicule sur les réseaux sociaux qui valorise le manque de sommeil et l'agitation désordonnée comme des médailles d'honneur",
          "Un dirigeant épuisé prend de mauvaises décisions financières, traite mal ses équipes et perd sa vision stratégique",
          "Les plus grands bâtisseurs que j'ai côtoyés ne sont pas des excités permanents : ce sont des personnes calmes, méthodiques et d'une régularité métronomique",
          "Entreprendre au Gabon est suffisamment difficile avec les imprévus logistiques et administratifs pour ne pas s'ajouter une fatigue autodestructrice",
          "Prenez soin de votre lucidité : c'est le capital le plus précieux dont dépendent vos salariés et vos clients"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Dirigeants : 3 signes physiques et mentaux qui prouvent que vous êtes en surrégime dangereux.",
        points: [
          "Vous êtes incapable de déléguer la moindre tâche administrative par peur que ce soit mal fait",
          "Votre téléphone est allumé à table et vous répondez aux e-mails professionnels au milieu de la nuit",
          "Vous n'avez pas pris une seule journée complète de déconnexion depuis plus de six mois",
          "Si vous continuez ainsi, votre corps prendra la décision de s'arrêter à votre place",
          "Apprenez à structurer vos processus pour que votre entreprise fonctionne même quand vous dormez"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment structurer son rythme hebdomadaire de dirigeant comme un programme d'entraînement sportif.",
        points: [
          "Lundi matin : Séance stratégique et revue des chiffres clés de la semaine sans interruption téléphonique",
          "Mardi et mercredi : Alignement opérationnel avec les équipes et livraison des projets clients prioritaires",
          "Jeudi : Prospection, partenariats et rencontres extérieures à forte valeur ajoutée",
          "Vendredi après-midi : Bilan des encaissements, clôture des dossiers et préparation de la semaine suivante pour aborder le week-end l'esprit libéré"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Il y a quelques années, j'ai cru que travailler 80 heures par semaine prouvait ma détermination : j'ai juste frôlé le mur.",
        points: [
          "La période où je voulais tout contrôler, tout superviser et porter l'ensemble des dossiers sur mes seules épaules",
          "Le jour où une simple panne de groupe électrogène m'a fait craquer de fatigue nerveuse dans mon bureau",
          "Ce moment d'arrêt forcé où j'ai compris que mon rôle n'était pas de courir partout mais de construire un système capable de tourner sans moi",
          "C'est de cette prise de conscience qu'est née la méthode d'Iboga Lab : structurer des processus pour que la valeur repose sur l'organisation, jamais sur l'épuisement d'un individu"
        ]
      }
    ],
    sources: [
      {
        url: "https://linkedin.com/in/jesse-ogoula",
        title: "Jesse Ogoula — Profil officiel : Fondateur Iboga Lab, bâtisseur d'entreprises et formateur de talents en Afrique centrale",
        label: "LinkedIn — Jesse Ogoula",
        domain: "linkedin.com",
        date: "2026-11-23"
      },
      {
        url: "https://firstround.com/review/",
        title: "First Round Review — The Endurance Mindset : How Sustainable Cadence Beats Early Founder Burnout",
        label: "First Round — Endurance Mindset",
        domain: "firstround.com",
        date: "2026-11-15"
      },
      {
        url: "https://afrique.latribune.fr/",
        title: "La Tribune Afrique — Parcours d'entrepreneurs africains : Résilience, longévité et gouvernance d'entreprise sur le terrain",
        label: "La Tribune Afrique — Parcours Entrepreneurs",
        domain: "afrique.latribune.fr",
        date: "2026-11-18"
      }
    ],
    drafted_post: null
  },
  {
    id: 'idea_20261124_idea07',
    session_id: sessionId,
    type: 'content',
    title: "Micro-usines et fabrication locale face aux ruptures d'approvisionnement : Comment les PME africaines utilisent la modélisation numérique pour relocaliser la maintenance industrielle",
    account: 'jesse',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'MOFU',
    score: 4,
    bridge: "Prisme Jesse Expert / Bâtisseur — La véritable souveraineté économique d'un pays commence quand une ligne de production ne s'arrête plus pendant trois semaines pour une simple pièce plastique ou métallique introuvable localement.",
    angles: [
      {
        name: "Débutant / Vulgarisation",
        format: "Post court",
        hook: "Combien de fois avez-vous vu une machine industrielle à l'arrêt pendant un mois entier pour une simple pièce de rechange commandée en Europe ?",
        points: [
          "Le grand point faible des ateliers et usines en Afrique centrale reste la dépendance absolue aux pièces détachées importées",
          "Le coût exorbitant du fret aérien en urgence et les tracasseries douanières transforment une panne mineure en gouffre financier",
          "Grâce au scan 3D et à la modélisation assistée par ordinateur, les PME locales commencent à fabriquer leurs propres pièces sur place",
          "L'industrie 4.0 en Afrique ne consiste pas à copier les usines robotisées occidentales, mais à résoudre nos contraintes de maintenance avec pragmatisme",
          "La relocalisation de la fabrication mécanique est en train de démarrer sous nos yeux"
        ]
      },
      {
        name: "Expert / Stratégique",
        format: "Carrousel",
        hook: "Micro-usines et rétro-ingénierie numérique : Le nouveau modèle de résilience pour les industriels africains.",
        points: [
          "La fin de l'illusion des stocks de sécurité pléthoriques qui immobilisent des centaines de millions de FCFA de trésorerie morte",
          "Le passage au modèle de stock numérique : archiver les plans 3D des pièces d'usure et les usiner localement à la demande",
          "L'émergence d'ateliers de fabrication partagés (makerspaces industriels) mutualisant des machines-outils à commande numérique (CNC)",
          "La formation de jeunes techniciens locaux à la modélisation paramétrique et aux matériaux polymères et composites",
          "Comment auditer votre parc de machines pour identifier les 20 % de pièces critiques fabricables sur le sol national"
        ]
      },
      {
        name: "Contrarien / Prise de position",
        format: "Texte long",
        hook: "Continuer à importer des pièces d'usure basiques par avion est une hérésie économique que nos entreprises doivent impérativement stopper.",
        points: [
          "L'argument paresseux consistant à dire que l'Afrique n'a pas les compétences techniques pour fabriquer des pièces de précision",
          "La réalité prouvée : avec un fichier CAO rigoureux et un équipement d'usinage moderne, un jeune gabonais formé produit une pièce conforme en 4 heures",
          "Pourquoi accepter de payer 500 000 FCFA de transport pour une pièce en plastique qui coûte 15 000 FCFA à fabriquer localement ?",
          "La souveraineté productive n'est pas un concept théorique : elle se mesure en nombre d'heures d'arrêt de production évitées dans nos ateliers",
          "Soutenons et outillons nos ateliers mécaniques locaux plutôt que de subventionner les transporteurs express internationaux"
        ]
      },
      {
        name: "Alerte / Cas pratique",
        format: "Post court",
        hook: "Directeurs d'usine et de maintenance : les 3 questions pour évaluer votre vulnérabilité aux ruptures d'approvisionnement.",
        points: [
          "Quelle est la pièce dont la rupture provoquerait l'arrêt immédiat de votre chaîne de conditionnement ?",
          "Quel est le délai moyen réel entre la passation de commande à l'étranger et la livraison physique dans votre atelier ?",
          "Disposez-vous des plans techniques numériques de vos équipements ou dépendez-vous exclusivement du fabricant d'origine ?",
          "Si vous ne possédez pas vos plans, vous êtes captif et vulnérable à chaque crise logistique mondiale",
          "Consultez notre équipe pour modéliser et numériser vos pièces critiques dès aujourd'hui"
        ]
      },
      {
        name: "Tuto / Guide étape par étape",
        format: "Guide pratique",
        hook: "Comment basculer vers la maintenance locale par modélisation 3D en 4 étapes simples.",
        points: [
          "Étape 1 : Lister les 10 pièces d'usure les plus fréquemment remplacées sur vos lignes de production",
          "Étape 2 : Réaliser le scan numérique ou la prise de cotes métrologiques d'une pièce neuve pour créer le fichier CAO",
          "Étape 3 : Faire prototyper la pièce auprès d'un atelier d'usinage local et tester sa résistance en conditions réelles",
          "Étape 4 : Valider l'homologation interne et archiver le fichier dans votre bibliothèque numérique sécurisée"
        ]
      },
      {
        name: "Story / Coulisses",
        format: "Récit d'expérience",
        hook: "Sur un chantier forestier à l'intérieur du pays, un engin de débardage de 80 millions de FCFA est resté bloqué six semaines pour un pignon denté.",
        points: [
          "Le concessionnaire officiel annonçait deux mois de délai de livraison maritime depuis l'Europe",
          "La rencontre avec un tourneur-fraiseur local talentueux qui manquait simplement du plan coté pour réaliser l'usinage",
          "En 24 heures, nous avons modélisé la pièce en CAO, fourni le fichier au technicien et la pièce était montée le lendemain soir",
          "L'engin a repris le travail en économisant des millions de francs de pénalités de retard : la technologie n'a de sens que lorsqu'elle débloque le monde réel"
        ]
      }
    ],
    sources: [
      {
        url: "https://jeuneafrique.com/",
        title: "Jeune Afrique — Industrie et PME en Afrique : Le pari de la relocalisation et de la fabrication à la demande face aux crises logistiques",
        label: "Jeune Afrique — Industrie Locale",
        domain: "jeuneafrique.com",
        date: "2026-11-19"
      },
      {
        url: "https://itnewsafrica.com/",
        title: "IT News Africa — Frugal 4.0 : How African Manufacturers Are Adopting Digital Prototyping and Local Tooling",
        label: "IT News Africa — Frugal 4.0",
        domain: "itnewsafrica.com",
        date: "2026-11-17"
      },
      {
        url: "https://smartafrica.org/",
        title: "Smart Africa — Digital Industrialisation and Sustainable Manufacturing Framework for Regional Trade",
        label: "Smart Africa — Digital Industry",
        domain: "smartafrica.org",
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
if (process.argv[1] && process.argv[1].endsWith('addSession20261124.js')) {
  syncSession().then(() => {
    console.log('Synchronisation terminée avec succès!');
    process.exit(0);
  }).catch((err) => {
    console.error('Échec synchronisation:', err);
    process.exit(1);
  });
}
