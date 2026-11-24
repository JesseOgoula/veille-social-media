import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://igicdrrdlambscodmaxi.supabase.co';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlnaWNkcnJkbGFtYnNjb2RtYXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4NjMwMjUsImV4cCI6MjEwMzQzOTAyNX0.puTkc1j7BI0-dKkAL1rRtN7_XwywOS77enlEgcZBHf4';
const supabase = createClient(supabaseUrl, supabaseKey);

const sessionId = 'sess_20261124_100000';
const sessionDate = '2026-11-24';
const weekLabel = 'Semaine du 24 Novembre 2026 — Édition Recalibrée';

const sessionData = {
  id: sessionId,
  date: sessionDate,
  generated_at: '2026-11-24T10:00:00.000Z',
  week_label: weekLabel,
  is_archived: false,
  newsjacking: {
    title: "Guerre des prix sur les modèles d'IA (fin du tokenmaxxing), déploiement des agents d'action directe en entreprise et accélération de la Stratégie Nationale d'IA au Gabon pour la formation des talents"
  }
};

const ideasData = [
  // --- ACTUALITÉS CHAUDES (type: "news") ---
  {
    id: `idea_${sessionId}_news01`,
    session_id: sessionId,
    type: 'news',
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'TOFU',
    score: 5,
    title: "La fin du « Tokenmaxxing » et la baisse des prix d'API par OpenAI et Anthropic : Pourquoi les entreprises passent du bavardage à l'optimisation budgétaire stricte",
    bridge: "Jesse Ogoula / Le sceptique — Les entreprises ont enfin compris que gaver un modèle de millions de jetons sans architecture détruit la marge. L'optimisation passe par des petits modèles spécialisés (SLM) et du code déterministe.",
    angles: [
      {
        angle: "Analyse économique",
        hook: "Pendant 18 mois, les entreprises ont jeté de l'argent par les fenêtres en faisant résumer des encyclopédies par des modèles géants. Cette époque est révolue.",
        points: [
          "Baisse drastique des coûts API au million de tokens chez OpenAI et Anthropic pour capter le trafic d'agents.",
          "Le coût réel en entreprise n'est plus le modèle, mais la prolifération des appels inutiles non encadrés.",
          "Passage obligatoire au modèle 80/20 : 80 % de logique déterministe (code léger, SQL) et 20 % d'inférence ciblée."
        ],
        format: "Texte long d'analyse"
      },
      {
        angle: "Check-list dirigeant",
        hook: "Votre facture logicielle d'IA a-t-elle augmenté de plus de 40 % sans gain mesurable sur votre compte d'exploitation ?",
        points: [
          "Audit immédiat des appels API redondants et des boucles de validation infinies.",
          "Remplacement des modèles généralistes par des modèles légers pour le tri et la classification.",
          "Mise en place de quotas stricts par collaborateur et par service."
        ],
        format: "Carrousel méthodologique"
      }
    ],
    sources: [
      {
        title: "Enterprise AI shifts focus from tokenmaxxing to strict cost-governance and budgeting tools",
        domain: "techtarget.com",
        date: "18/11/2026",
        url: "https://www.techtarget.com/searchenterpriseai/news/enterprise-ai-spending-governance-token-budgeting-2026"
      },
      {
        title: "AI Infrastructure Economics: Price wars and margin pressures on frontier LLM providers",
        domain: "joinaiweek.com",
        date: "20/11/2026",
        url: "https://www.joinaiweek.com/insights/frontier-ai-pricing-wars-enterprise-agents-november-2026"
      }
    ]
  },
  {
    id: `idea_${sessionId}_news02`,
    session_id: sessionId,
    type: 'news',
    account: 'iboga',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'BOFU',
    score: 5,
    title: "Stratégie Nationale d'IA au Gabon et formation des 100 premiers jeunes à Libreville : Comment les PME locales doivent capter les compétences créées",
    bridge: "Iboga Lab / Iboga Learn — Le Ministère de l'Économie Numérique et le PNUD finalisent la feuille de route nationale de l'IA. Iboga Lab positionne ses cursus d'acculturation pour connecter ces compétences formées aux besoins immédiats des entreprises gabonaises.",
    angles: [
      {
        angle: "Opportunité business pour les PME",
        hook: "Le Gabon forme ses premiers spécialistes en IA appliquée. Si votre entreprise n'a pas préparé ses processus, ces talents iront chez vos concurrents.",
        points: [
          "Restitution des 22 défis et 36 recommandations de la Stratégie Nationale d'IA à Libreville.",
          "L'enjeu n'est pas d'avoir des chercheurs en mathématiques, mais des techniciens capables d'automatiser des flux comptables et administratifs.",
          "Programme passerelle Iboga Learn : intégrer un collaborateur formé directement dans vos flux métiers."
        ],
        format: "Post étude d'opportunité B2B"
      }
    ],
    sources: [
      {
        title: "Le Gabon veut se doter d'une stratégie nationale d'intelligence artificielle responsable et souveraine",
        domain: "gabonactu.com",
        date: "02/10/2026",
        url: "https://gabonactu.com/blog/2024/10/02/le-gabon-veut-se-doter-dune-strategie-nationale-dintelligence-artificielle/"
      },
      {
        title: "Économie numérique : Lancement du programme de renforcement des capacités des jeunes en IA au Gabon",
        domain: "gabonmediatime.com",
        date: "14/11/2026",
        url: "https://gabonmediatime.com/gabon-numerique-formation-des-jeunes-aux-technologies-emergentes-et-ia/"
      }
    ]
  },
  {
    id: `idea_${sessionId}_news03`,
    session_id: sessionId,
    type: 'news',
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    title: "Déploiement des agents de Computer-Use et d'actions directes en entreprise : La fin du simple chatbot de texte",
    bridge: "Jesse Ogoula / Le Builder IA — L'arrivée d'agents capables d'interagir directement avec l'écran et les interfaces logicielles (Claude, Gemini, OpenAI) marque un saut qualitatif. Mais sans garde-fous stricts, c'est la porte ouverte aux erreurs irréversibles.",
    angles: [
      {
        angle: "Architecture et sécurité",
        hook: "Un agent qui tape au clavier et clique à votre place n'est plus un assistant : c'est un employé qui a accès à vos comptes bancaires et vos bases de données.",
        points: [
          "Différence fondamentale entre un modèle conversationnel (RAG) et un agent d'action (Computer-Use).",
          "Les 3 barrières obligatoires : isolation sandbox, double validation sur seuil de paiement, observabilité des journaux.",
          "Pourquoi 90 % des PME doivent commencer par des automatisations sans écran (APIs via n8n) avant d'autoriser la manipulation visuelle."
        ],
        format: "Carrousel technique vulgarisé"
      }
    ],
    sources: [
      {
        title: "Enterprise Computer-Use and autonomous UI execution: Architectural paradigms and fail-safes",
        domain: "hellogrowth.ai",
        date: "16/11/2026",
        url: "https://hellogrowth.ai/articles/computer-use-autonomous-ui-agents-enterprise-safety-2026"
      },
      {
        title: "Multi-Agent orchestration and cloud hosting flexibility: Gemini 4 and Claude in corporate production",
        domain: "uncoverai.com",
        date: "19/11/2026",
        url: "https://uncoverai.com/research/multi-agent-orchestration-cloud-enterprise-production-q4-2026"
      }
    ]
  },

  // --- IDÉES DE FOND (type: "content") ---
  {
    id: `idea_${sessionId}_01`,
    session_id: sessionId,
    type: 'content',
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    title: "Le protocole MCP (Model Context Protocol) expliqué à un dirigeant de PME : Pourquoi brancher vos bases de données sur l'IA devient aussi simple qu'un port USB",
    bridge: "Jesse Ogoula / Le traducteur — Beaucoup de patrons pensent qu'intégrer l'IA dans leur système exige 6 mois de dev sur mesure. Le standard ouvert MCP change la donne en créant une prise universelle entre vos outils et les modèles.",
    angles: [
      {
        angle: "Vulgarisation stratégique",
        hook: "Imaginez devoir concevoir un chargeur différent pour chaque marque de téléphone. C'était l'IA d'entreprise il y a 6 mois.",
        points: [
          "Explication simple du Model Context Protocol : la passerelle standardisée entre le LLM et vos outils métiers.",
          "Connexion directe et sécurisée à vos bases PostgreSQL, Airtable, ERP sans exposer vos clés secrètes.",
          "Comment une PME de 15 salariés peut interroger l'ensemble de ses devis passés en langage naturel sans projet informatique lourd."
        ],
        format: "Carrousel éducatif en 6 étapes"
      },
      {
        angle: "Vidéo courte / Reel",
        hook: "Voici pourquoi vous ne devriez plus jamais payer un développeur pour recréer une intégration d'IA sur mesure.",
        points: [
          "Démonstration en 45 secondes de la prise MCP.",
          "Question posée : Combien de devis signés en octobre à Port-Gentil ?",
          "Réponse instantanée tirée de la base de données interne sans friction."
        ],
        format: "Script Reel 60s"
      }
    ],
    sources: [
      {
        title: "Anthropic introduces Model Context Protocol (MCP) as open standard for connecting AI to enterprise data",
        domain: "uncoverai.com",
        date: "12/11/2026",
        url: "https://uncoverai.com/research/model-context-protocol-open-standard-enterprise-ai"
      }
    ]
  },
  {
    id: `idea_${sessionId}_02`,
    session_id: sessionId,
    type: 'content',
    account: 'iboga',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'BOFU',
    score: 5,
    title: "Agrément PME sur IBAGHE et commande publique au Gabon : Les 3 blocages informatiques qui éliminent 70 % des dossiers (et comment les corriger)",
    bridge: "Iboga Lab / Pôle Conseil & Structuration — L'agrément PME ouvre l'accès prioritaire aux marchés publics nationaux. Pourtant, la plupart des rejets ne viennent pas d'un défaut d'activité, mais de pièces fiscales et sociales non conformes et mal numérisées.",
    angles: [
      {
        angle: "Guide pratique d'audit",
        hook: "Avoir un chiffre d'affaires ne suffit plus pour décrocher des marchés publics au Gabon. Votre dossier numérique doit être irréprochable.",
        points: [
          "Vérification de la cohérence entre déclaration CNSS, CNAMGS et DGI.",
          "Numérisation haute fidélité et indexation des bilans financiers certifiés.",
          "Comment notre diagnostic Iboga Process permet d'assainir vos pièces justificatives en 72 heures avant le dépôt."
        ],
        format: "Post B2B étude de cas"
      }
    ],
    sources: [
      {
        title: "Plateforme IBAGHE : Modernisation du guichet unique d'agrément des PME et critères d'éligibilité aux marchés publics",
        domain: "gabonmediatime.com",
        date: "10/11/2026",
        url: "https://gabonmediatime.com/gabon-plateforme-ibaghe-octroi-agrement-pme-commande-publique/"
      }
    ]
  },
  {
    id: `idea_${sessionId}_03`,
    session_id: sessionId,
    type: 'content',
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'TOFU',
    score: 5,
    title: "L'IA dans les universités et grandes écoles africaines : Pourquoi interdire ChatGPT est une erreur stratégique majeure pour l'employabilité",
    bridge: "Jesse Ogoula / L'Éducateur Tech — En formant plus de 300 talents avec l'OIF, Simplon et École 241, le constat est sans appel : sanctionner l'usage de l'IA forme des diplômés obsolètes. Il faut au contraire évaluer la capacité à orchestrer les modèles pour résoudre des problèmes réels.",
    angles: [
      {
        angle: "Plaidoyer éducatif",
        hook: "Si votre université interdit l'IA à ses étudiants, elle leur prépare un diplôme pour le monde du travail de 2015.",
        points: [
          "L'analogie historique de la calculatrice dans les cours de mathématiques.",
          "Ce que recherchent vraiment les entreprises modernes : des collaborateurs capables d'auditer et de corriger les réponses d'un LLM.",
          "Les 3 exercices à introduire d'urgence : la critique de code généré, le prompt engineering sous contrainte métier, et la détection d'hallucinations."
        ],
        format: "Texte d'opinion fort (LinkedIn)"
      },
      {
        angle: "Script vidéo percutant",
        hook: "Un étudiant qui sait prompter intelligemment fait le travail de 3 stagiaires traditionnels. Voici pourquoi notre système éducatif doit pivoter.",
        points: [
          "Exemple concret vécu lors d'un atelier D-CLIC.",
          "L'écart de salaire à l'embauche entre un profil passif et un profil qui maîtrise l'IA appliquée.",
          "Appel aux directeurs d'écoles : contactez Iboga Learn pour moderniser vos maquettes pédagogiques."
        ],
        format: "Script Reel 60s"
      }
    ],
    sources: [
      {
        title: "UNESCO et enseignement supérieur : L'intégration éthique et pédagogique de l'IA dans les universités en Afrique",
        domain: "unesco.org",
        date: "25/10/2026",
        url: "https://www.unesco.org/fr/articles/intelligence-artificielle-et-enseignement-superieur-defis-afrique"
      }
    ]
  },
  {
    id: `idea_${sessionId}_04`,
    session_id: sessionId,
    type: 'content',
    account: 'iboga',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'BOFU',
    score: 5,
    title: "Comment une PMI locale a automatisé 100 % de sa facturation et ses relances clients avec un serveur n8n auto-hébergé à 15 000 FCFA par mois",
    bridge: "Iboga Lab / Iboga Process — Étude de cas concrète d'une entreprise industrielle locale qui perdait 12 heures par semaine à relancer manuellement des factures impayées par WhatsApp et e-mail.",
    angles: [
      {
        angle: "Étude de cas chiffrée (Avant / Après)",
        hook: "12 heures perdues chaque lundi. 18 factures impayées en attente. 0 visibilité sur la trésorerie. Voici comment nous avons réglé le problème en 48 heures.",
        points: [
          "Avant : Saisie manuelle sous Excel, envois individuels par e-mail, oublis constants des relances à J+15 et J+30.",
          "Après : Architecture n8n connectée au logiciel de facturation et à l'API WhatsApp Business.",
          "Résultat mesuré : 100 % des relances automatisées, délai moyen de paiement réduit de 42 à 19 jours, coût serveur fixe : 15 000 FCFA/mois."
        ],
        format: "Carrousel étude de cas client"
      }
    ],
    sources: [
      {
        title: "Open-source workflow automation in manufacturing and mid-market enterprises: The rise of self-hosted n8n",
        domain: "techtarget.com",
        date: "05/11/2026",
        url: "https://www.techtarget.com/searchenterpriseai/feature/self-hosted-workflow-automation-n8n-cost-benefits"
      }
    ]
  },
  {
    id: `idea_${sessionId}_05`,
    session_id: sessionId,
    type: 'content',
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    title: "Le système PIQPACC en action : La méthode universelle pour faire exécuter une tâche complexe à un modèle d'IA du premier coup",
    bridge: "Jesse Ogoula / Le Builder IA — Des dirigeants me disent tous les jours : « ChatGPT me raconte n'importe quoi ». 99 % du temps, le problème n'est pas le modèle, mais un prompt sans contexte, sans persona et sans garde-fou.",
    angles: [
      {
        angle: "Framework méthodologique",
        hook: "Si vous écrivez « Fais-moi un rapport sur le marché » à une IA, ne vous étonnez pas de recevoir un devoir de niveau collège. Utilisez plutôt la méthode PIQPACC.",
        points: [
          "P = Persona (Quel rôle d'expert assume le modèle ?)",
          "I = Intention (Quel est l'objectif business mesurable ?)",
          "Q = Question / Contexte (Quelles sont les données brutes ?)",
          "P = Périmètre (Ce qui est strictement interdit ou hors-sujet)",
          "A = Action (L'ordre chronologique des étapes à suivre)",
          "C = Cible (À qui s'adresse le livrable final ?)",
          "C = Cadre (Le format strict de sortie : tableau, liste, ton)."
        ],
        format: "Carrousel Framework à sauvegarder"
      }
    ],
    sources: [
      {
        title: "Structured prompting methodologies and context engineering for enterprise AI operations",
        domain: "hellogrowth.ai",
        date: "08/11/2026",
        url: "https://hellogrowth.ai/guides/context-engineering-structured-prompting-enterprise-llms"
      }
    ]
  },
  {
    id: `idea_${sessionId}_06`,
    session_id: sessionId,
    type: 'content',
    account: 'jesse',
    pillar: 'parcours-builder',
    pillar_label: 'Parcours & Terrain',
    funnel: 'TOFU',
    score: 4,
    title: "Pourquoi j'ai refusé d'intégrer un outil d'IA chez un client qui n'avait même pas un organigramme clair : L'automatisation ne soigne pas le chaos organisationnel",
    bridge: "Jesse Ogoula / Le Fondateur — Storytelling authentique sur la responsabilité du consultant technologique. Installer un outil numérique sur des processus non maîtrisés revient à accélérer la production d'erreurs.",
    angles: [
      {
        angle: "Leçon d'entrepreneuriat et d'éthique",
        hook: "Un patron m'a proposé un chèque à 7 chiffres pour installer un agent d'IA dans son entreprise. J'ai refusé. Voici pourquoi.",
        points: [
          "Quand personne dans l'entreprise ne sait qui valide les bons de commande, aucun algorithme ne peut deviner la décision.",
          "La règle d'or d'Iboga Lab : 70 % d'organisation humaine et de flux, 30 % de technologie, 0 % de magie.",
          "Ce que nous avons fait à la place : un atelier de 2 jours pour réaligner les responsabilités avant de toucher à la première ligne de code."
        ],
        format: "Texte storytelling personnel"
      }
    ],
    sources: [
      {
        title: "Organizational readiness and process mapping: Why digital transformation projects fail without baseline governance",
        domain: "techtarget.com",
        date: "11/11/2026",
        url: "https://www.techtarget.com/searchenterpriseai/opinion/organizational-readiness-before-enterprise-ai"
      }
    ]
  },
  {
    id: `idea_${sessionId}_07`,
    session_id: sessionId,
    type: 'content',
    account: 'iboga',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'BOFU',
    score: 5,
    title: "L'Audit d'Opportunités IA Gratuit en 30 minutes : Comment identifier 3 chantiers d'automatisation à rentabilité immédiate pour votre entreprise",
    bridge: "Iboga Lab / Le Fondateur — Vous ne savez pas par où commencer avec l'IA dans votre PME ? Nous analysons vos flux opérationnels en direct pendant 30 minutes pour isoler vos plus gros goulets d'étranglement.",
    angles: [
      {
        angle: "Offre directe de valeur",
        hook: "Vous perdez probablement entre 15 et 25 heures par semaine sur des tâches que le code ou l'IA peuvent exécuter en silence. Testons-le ensemble.",
        points: [
          "Diagnostic sans engagement de votre chaîne administrative et commerciale.",
          "Identification immédiate des 3 tâches manuelles les plus coûteuses de votre équipe.",
          "Remise d'une feuille de route actionnable avec estimation du temps gagné chaque mois.",
          "Réservation directe sur : ibogalab.vercel.app/calendly-booking"
        ],
        format: "Post conversion BOFU"
      }
    ],
    sources: [
      {
        title: "SME productivity diagnostics and rapid AI impact assessment framework for emerging markets",
        domain: "hellogrowth.ai",
        date: "14/11/2026",
        url: "https://hellogrowth.ai/tools/sme-ai-readiness-assessment-framework"
      }
    ]
  }
];

async function insertNewVeille() {
  console.log(`Insertion de la nouvelle session ${sessionId}...`);

  // 1. Delete previous version of this session if exists
  await supabase.from('ideas').delete().eq('session_id', sessionId);
  await supabase.from('sessions').delete().eq('id', sessionId);

  // 2. Insert session
  const { error: sessionError } = await supabase.from('sessions').insert(sessionData);
  if (sessionError) {
    console.error('Erreur insertion session:', sessionError);
    process.exit(1);
  }
  console.log('Session insérée avec succès !');

  // 3. Insert ideas
  const { error: ideasError } = await supabase.from('ideas').insert(ideasData);
  if (ideasError) {
    console.error('Erreur insertion idées:', ideasError);
    process.exit(1);
  }
  console.log(`${ideasData.length} idées insérées avec succès !`);
}

insertNewVeille();
