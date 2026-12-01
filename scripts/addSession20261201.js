import { createClient } from '@supabase/supabase-js';

export const sessionId = 'sess_20261201_081500';
export const sessionDate = '2026-12-01';
export const weekLabel = 'Semaine du 1er Décembre 2026';

export const sessionData = {
  id: sessionId,
  date: sessionDate,
  generated_at: '2026-12-01T08:15:00+01:00',
  week_label: weekLabel,
  is_archived: false,
  newsjacking: {
    title:
      "Anthropic met en pause six semaines son prochain modèle frontière, Mistral lance Clipstral en open-weight et la start-up gabonaise Marga AI brille au challenge continental WAKALA"
  }
};

export const ideasData = [
  {
    id: `idea_${sessionId}_news01`,
    session_id: sessionId,
    type: 'news',
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'TOFU',
    score: 5,
    title:
      "Anthropic reporte de six semaines l'entraînement de son prochain modèle frontière pour prioriser l'alignement et la sécurité des poids",
    bridge:
      "Jesse Ogoula / Le sceptique — Publié le 30 novembre 2026 dans l'essai « We Must Pace the Frontier, Part 2 », le report volontaire d'Anthropic (d'au moins six semaines, jusqu'en janvier 2027) avec réaffectation de plus de 100 ingénieurs en sécurité confirme que la course brute à la taille ne suffit plus sans maîtrise et gouvernance.",
    angles: [
      {
        label: 'Débutant — Le traducteur',
        format: 'Post actualité court avec prise de recul dirigeant',
        hook: "Pour la première fois à ce niveau, l'un des laboratoires les plus avancés de la planète appuie lui-même sur le frein. Voici ce que cela signifie pour votre entreprise.",
        points: [
          "Dario Amodei a annoncé le 30 novembre 2026 le report à janvier 2027 du pré-entraînement du prochain modèle frontière d'Anthropic.",
          "Plus de 100 chercheurs et ingénieurs passent des équipes de performance brute vers la sécurité des poids et l'alignement.",
          "Pour un dirigeant, le signal est limpide : les modèles déjà disponibles suffisent largement si vos processus internes sont structurés."
        ]
      },
      {
        label: 'Contrarien — Le sceptique',
        format: 'Décryptage critique pour LinkedIn',
        hook: "Anthropic appelle à des limitations légales sur la vitesse des modèles tout en ralentissant son calendrier de six semaines. Prudence sincère ou stratégie réglementaire ?",
        points: [
          "Anthropic instaure une période d'attente expérimentale de 14 jours après chaque entraînement avant toute réutilisation pour le modèle suivant.",
          "Pendant que les laboratoires américains débattent de seuils légaux fédéraux, les PME africaines n'ont même pas encore exploité 10 % des capacités déjà accessibles.",
          "L'avantage concurrentiel d'une entreprise en 2027 ne viendra pas d'un modèle plus gros, mais de la qualité de ses données et de ses règles métier."
        ]
      }
    ],
    sources: [
      {
        title: 'Dario Amodei — We Must Pace the Frontier, Part 2',
        domain: 'darioamodei.com',
        date: '30/11/2026',
        url: 'https://darioamodei.com/post/we-must-pace-the-frontier-part-2'
      },
      {
        title: 'Anthropic delays its next AI model as Amodei calls for laws to slow the frontier',
        domain: 'techcrunch.com',
        date: '30/11/2026',
        url: 'https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/'
      },
      {
        title: 'Anthropic Delays Next AI Model 6 Weeks for Safety',
        domain: 'casrai.org',
        date: '01/12/2026',
        url: 'https://casrai.org/news/anthropic-delays-next-frontier-model-pretraining-six-weeks-safety-2026'
      },
      {
        title: "Anthropic delays its next model's training at least six weeks for safety",
        domain: 'maccus.fr',
        date: '01/12/2026',
        url: 'https://maccus.fr/en/anthropic-delays-next-model/'
      },
      {
        title: "Anthropic Hits the Brakes: Training of Its Next A.I. Model Won't Start Until January",
        domain: 'trendingtopics.eu',
        date: '01/12/2026',
        url: 'https://www.trendingtopics.eu/anthropic-brakes-next-ai-model-january-rsi/'
      }
    ],
    drafted_post:
      "Le fait : Le 30 novembre 2026, Anthropic a annoncé le report d'au moins six semaines du pré-entraînement de son prochain modèle frontière, repoussé à janvier 2027, et réaffecté plus de 100 ingénieurs vers l'alignement et la sécurité des poids.\n\nLe contexte : Dans un essai publié par Dario Amodei, le laboratoire introduit également un délai de 14 jours avant qu'un modèle nouvellement entraîné puisse servir à en concevoir un suivant, tout en appelant à des règles fédérales encadrant la vitesse de déploiement.\n\nMon avis : Pendant que la Silicon Valley débat de la génération suivante, l'immense majorité des PME et institutions en Afrique sous-exploite déjà les modèles actuels faute de méthodes et de données propres. Vous n'avez pas besoin d'attendre janvier 2027 pour automatiser vos flux critiques.\n\nVotre entreprise attend-elle encore « la prochaine version » pour passer à l'action sur ses processus actuels ?"
  },
  {
    id: `idea_${sessionId}_news02`,
    session_id: sessionId,
    type: 'news',
    account: 'jesse',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'TOFU',
    score: 5,
    title:
      "La start-up gabonaise Marga AI décroche la deuxième place du challenge continental WAKALA (Qhala x Fondation Gates) avec son assistant WhatsApp pour petits commerces",
    bridge:
      "Jesse Ogoula / L'habitant — Récompensée à Nairobi fin novembre 2026 (2e place et 8 000 dollars sur le challenge WAKALA de Qhala et de la Fondation Gates) puis reçue à Libreville par le ministre Mark-Alexandre Doumba, Marga AI illustre l'IA frugale conçue pour les réalités des commerçants gabonais via WhatsApp.",
    angles: [
      {
        label: "Débutant — L'habitant",
        format: 'Post actualité court ancré terrain gabonais',
        hook: "Pendant qu'on parle beaucoup d'intelligence artificielle abstraite, une jeune équipe gabonaise vient de monter sur le podium continental à Nairobi avec un outil pensé pour nos petits commerces sur WhatsApp.",
        points: [
          "Marga AI a remporté la deuxième place du challenge continental WAKALA organisé à Nairobi par Qhala et la Fondation Gates (avec un prix de 8 000 dollars).",
          "Son assistant sur WhatsApp aide les petits commerçants et acteurs du secteur informel à enregistrer leurs ventes et suivre les créances sans comptabilité complexe.",
          "Reçue à Libreville le 23 novembre 2026 par le ministre de l'Économie numérique, la start-up prouve qu'une IA utile naît d'abord d'un problème de terrain précis."
        ]
      },
      {
        label: 'Expert — Le fondateur & stratège',
        format: 'Analyse écosystème tech Gabon et Afrique centrale',
        hook: "Pourquoi une solution WhatsApp pour boutiquiers bat-elle sur le terrain des dizaines de plateformes complexes ? Trois leçons de la réussite de Marga AI à Nairobi.",
        points: [
          "Distribution sans friction : s'appuyer sur WhatsApp évite d'imposer le téléchargement et la prise en main d'un logiciel lourd.",
          "Validation locale d'abord : avant Nairobi, Marga AI s'était distinguée au challenge national mené avec le Centre Gabonais de l'Innovation.",
          "Enjeu de 2027 pour le Gabon : transformer ces victoires en contrats B2B durables et en infrastructures locales d'accompagnement."
        ]
      }
    ],
    sources: [
      {
        title: "Marga AI : une start-up gabonaise sur le podium de l'innovation africaine",
        domain: 'gabonreview.com',
        date: '25/11/2026',
        url: 'https://www.gabonreview.com/marga-ai-une-start-up-gabonaise-sur-le-podium-de-linnovation-africaine/'
      },
      {
        title: 'Marga AI : le Gabon décroche la deuxième place du challenge WAKALA',
        domain: 'gabonactu.com',
        date: '24/11/2026',
        url: 'https://gabonactu.com/blog/2026/11/24/marga-ai-le-gabon-decroche-la-deuxieme-place-du-challenge-wakala/'
      },
      {
        title: "Marga AI : Le pari gabonais de l'innovation numérique récompensé à l'échelle africaine",
        domain: 'fr.infosgabon.com',
        date: '25/11/2026',
        url: 'https://fr.infosgabon.com/marga-ai-le-pari-gabonais-de-linnovation-numerique-recompense-a-lechelle-africaine/'
      },
      {
        title: 'Marga AI : une start-up gabonaise sur le podium du challenge continental WAKALA',
        domain: 'directinfosgabon.com',
        date: '24/11/2026',
        url: 'https://directinfosgabon.com/marga-ai-une-start-up-gabonaise-sur-le-podium-du-challenge-continental-wakala/'
      }
    ],
    drafted_post:
      "Le fait : La start-up gabonaise Marga AI a décroché la deuxième place du challenge continental WAKALA à Nairobi (organisé par Qhala et la Fondation Gates), remportant 8 000 dollars avant d'être reçue à Libreville par le ministre de l'Économie numérique.\n\nLe contexte : Lauréate au niveau national avec le Centre Gabonais de l'Innovation, la jeune pousse développe un assistant sur WhatsApp permettant aux petits commerces d'enregistrer leurs ventes et de suivre leurs créances sans sauter le pas d'un logiciel comptable complexe.\n\nMon avis : Ce résultat confirme ce que nous défendons au Gabon : l'innovation qui crée de l'impact n'est pas celle qui copie un outil californien, mais celle qui s'insère dans les habitudes réelles de nos commerçants et PME.\n\nQuel processus quotidien de votre activité mériterait un assistant aussi simple et direct ?"
  },
  {
    id: `idea_${sessionId}_news03`,
    session_id: sessionId,
    type: 'news',
    account: 'iboga',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    title:
      'Mistral AI publie Clipstral (Mistral Multimodal Embed), modèle open-weight de 1,24 milliard de paramètres pour la recherche texte, image et vidéo',
    bridge:
      "Iboga Lab / Le Builder IA — Lancé le 30 novembre 2026 sous licence Apache 2.0, Clipstral indexe images, vidéos (16 images par clip) et textes multilingues dans un seul espace vectoriel sur un seul GPU d'entreprise. Pont vers Iboga Dev et Iboga Process pour bâtir des moteurs de recherche internes souverains.",
    angles: [
      {
        label: 'Expert — Le Builder IA',
        format: 'Décryptage technique B2B pour décideurs et DSI',
        hook: "Mistral vient de livrer hier une brique discrète mais redoutable : un modèle ouvert de 1,24 milliard de paramètres capable d'indexer vos documents, photos et vidéos dans une même base de recherche souveraine.",
        points: [
          "Mistral Multimodal Embed (Clipstral), publié le 30 novembre 2026 sous licence Apache 2.0, aligne texte multilingue, images en résolution native et clips vidéo dans un vecteur de 1 024 dimensions.",
          "Sa taille compacte (1,24 milliard de paramètres) permet de le déployer sur un serveur dédié unique sans dépendre d'une facturation continue au jeton chez un fournisseur américain.",
          "Cas d'usage directs pour nos clients PME et institutions : recherche instantanée dans les archives numérisées, catalogues visuels, chantiers ou vidéos de formation."
        ]
      },
      {
        label: 'Débutant — Le traducteur',
        format: 'Post vulgarisation pour dirigeants PME',
        hook: "Vous perdez du temps à retrouver une facture scannée, une photo d'intervention ou un extrait vidéo de formation ? Les nouveaux modèles compacts d'indexation règlent ce problème sans envoyer vos fichiers sur des serveurs publics.",
        points: [
          "Contrairement à un robot conversationnel qui rédige du texte, un modèle d'indexation multimodale agit comme un bibliothécaire ultra-rapide.",
          "Il comprend les requêtes en français et retrouve l'image, le document scanné ou la séquence vidéo correspondante.",
          "Chez Iboga Lab, ces modèles ouverts permettent de concevoir des bases documentaires internes maîtrisées en coût et en confidentialité."
        ]
      }
    ],
    sources: [
      {
        title: 'Mistral Multimodal Embed, aka Clipstral',
        domain: 'mistral.ai',
        date: '30/11/2026',
        url: 'https://mistral.ai/news/mistral-multimodal-embed/'
      },
      {
        title: 'Mistral releases open-weight model for image and video search',
        domain: 'thenextweb.com',
        date: '30/11/2026',
        url: 'https://thenextweb.com/news/mistral-clipstral-multimodal-embedding'
      },
      {
        title: 'Mistral releases Clipstral, a 1.2B open model for image, video and text search',
        domain: 'mlq.ai',
        date: '30/11/2026',
        url: 'https://mlq.ai/news/mistral-releases-clipstral-a-12b-open-model-for-image-video-and-text-search/'
      },
      {
        title: 'Mistral releases the Clipstral embedding model',
        domain: 'ventureatlas.org',
        date: '30/11/2026',
        url: 'https://www.ventureatlas.org/news/2026-11-30-mistral-clipstral'
      },
      {
        title: 'mistralai/Mistral-Multimodal-Embed-1B',
        domain: 'huggingface.co',
        date: '30/11/2026',
        url: 'https://huggingface.co/mistralai/Mistral-Multimodal-Embed-1B'
      },
      {
        title: 'Mistral Multimodal Embed Benchmarks & Context',
        domain: 'benchlm.ai',
        date: '30/11/2026',
        url: 'https://benchlm.ai/models/mistral-multimodal-embed'
      }
    ],
    drafted_post:
      "Le fait : Mistral AI a publié le 30 novembre 2026 Clipstral (Mistral Multimodal Embed), un modèle open-weight de 1,24 milliard de paramètres sous licence Apache 2.0 capable d'indexer textes multilingues, images et séquences vidéo dans un même espace de recherche.\n\nLe contexte : Contrairement aux grands modèles conversationnels coûteux à héberger, ce type de modèle compact fonctionne sur un seul serveur dédié et préserve la résolution native des documents visuels sans limite fixe de longueur de texte.\n\nNotre analyse : Pour une PME ou une institution africaine qui accumule des scans, des catalogues produits, des rapports photo et des vidéos de formation, ce modèle ouvre la voie à des moteurs de recherche internes rapides, souverains et à coût prévisible.\n\nCombien de minutes vos équipes perdent-elles chaque jour à chercher un document, une photo ou un fichier interne ?"
  },
  {
    id: `idea_${sessionId}_01`,
    session_id: sessionId,
    type: 'content',
    account: 'iboga',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'BOFU',
    score: 5,
    title:
      "ShellBench : pourquoi même les meilleurs agents IA échouent dans plus d'un tiers des tâches réelles (et comment concevoir des automatisations fiables)",
    bridge:
      "Iboga Lab / Iboga Process — Le benchmark ShellBench (publié le 24 novembre 2026 par OpenClaw, UC Berkeley, Hugging Face et Red Hat sur plus de 53 000 exécutions) démontre qu'un agent autonome plafonne autour de 60 à 62,5 % de réussite et déclenche 15,7 % d'incidents de sécurité. Preuve chiffrée directe en faveur de notre architecture 80 % déterministe / 20 % IA contextuelle et pont BOFU vers l'Audit d'Opportunités IA Gratuit (30 min).",
    angles: [
      {
        label: 'Débutant — Le testeur',
        format: 'Post pédagogique illustré pour LinkedIn et Facebook',
        hook: "Les meilleurs agents d'IA du marché viennent d'être testés sur des dossiers de bureau ordinaires. Résultat : ils se trompent encore plus d'une fois sur trois.",
        points: [
          "L'étude ShellBench (24 novembre 2026) a confronté 12 grands modèles à des environnements désordonnés contenant en moyenne 188 fichiers et des consignes courtes.",
          "Même le modèle le mieux classé plafonne entre 60 % et 62,5 % de réussite dès le premier essai sur des tâches quotidiennes en plusieurs étapes.",
          "Leçon simple pour un dirigeant : n'automatisez jamais de bout en bout une tâche financière ou client sans règles strictes et validation humaine."
        ]
      },
      {
        label: 'Expert — Le Builder IA',
        format: 'Carrousel architecture B2B (Iboga Process)',
        hook: "Sur 53 000 exécutions mesurées par ShellBench, 15,7 % des tentatives d'agents ont enfreint une règle de sécurité ou exposé des données sensibles. Voici comment nous l'évitons en production.",
        points: [
          "Les échecs documentés touchent la gestion de factures (environ 40 % d'erreurs) et la fuite d'identifiants ou de données bancaires (environ 18 % des cas).",
          "Chez Iboga Lab, 80 % du flux reste strictement déterministe (scripts vérifiés, bases relationnelles, conditions explicites) et 20 % seulement sollicite l'IA.",
          "Réservez votre Audit d'Opportunités IA gratuit de 30 minutes (ibogalab.vercel.app/calendly-booking) pour fiabiliser vos automatisations avant mise en production."
        ]
      },
      {
        label: 'Contrarien — Le sceptique',
        format: 'Post prise de position contre le tout-autonome',
        hook: "Arrêtez de chercher « l'agent autonome qui gère toute votre entreprise pendant que vous dormez » : à 60 % de fiabilité, il vous coûtera plus cher en corrections qu'en salaire.",
        points: [
          "Un taux d'échec de 35 à 40 % est acceptable pour rédiger un brouillon, mais catastrophique pour payer un fournisseur ou modifier un dossier client.",
          "La répétabilité sur plusieurs essais identiques reste inférieure à 50 % même chez les modèles les plus récents.",
          "Une PME gagne bien plus vite avec trois workflows simples et déterministes qu'avec un agent autonome imprévisible."
        ]
      }
    ],
    sources: [
      {
        title: 'Even the best AI agents struggle with everyday life',
        domain: 'techcrunch.com',
        date: '24/11/2026',
        url: 'https://techcrunch.com/2026/11/24/even-the-best-ai-agents-struggle-with-everyday-life/'
      },
      {
        title: 'Introducing ShellBench, the benchmark for real-world tasks',
        domain: 'openclaw.ai',
        date: '24/11/2026',
        url: 'https://openclaw.ai/blog/shellbench'
      },
      {
        title: 'ShellBench: What Matters More for AI Agents, Models, or Harness for Everyday Tasks',
        domain: 'arxiv.org',
        date: '24/11/2026',
        url: 'https://arxiv.org/html/2611.32946v1'
      },
      {
        title: 'AI agents fail everyday tasks in ShellBench',
        domain: 'superintelligencenews.com',
        date: '24/11/2026',
        url: 'https://superintelligencenews.com/applications/ai-agents-fail-everyday-tasks-shellbench/'
      },
      {
        title: 'ShellBench: Top Agents Pass ~60% of Real Tasks (2026)',
        domain: 'explainx.ai',
        date: '24/11/2026',
        url: 'https://explainx.ai/blog/openclaw-shellbench-real-world-agent-benchmark-november-2026'
      }
    ],
    drafted_post: null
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
    title:
      "55 % des budgets informatiques des banques africaines bloqués dans des systèmes hérités : le paradoxe de l'IA sans fondations propres",
    bridge:
      "Iboga Lab / Iboga Process & Iboga Dev — Le rapport « State of AI in African Banking 2026 » (Backbase et African Banker, 277 dirigeants dans 37 pays, fin novembre 2026) montre que 55,7 cents par dollar IT maintiennent des systèmes anciens, que 82 % augmentent les dépenses IA sans mesurer le ROI, et que les projets accompagnés par un partenaire externe réussissent nettement plus souvent (56 % vs 33 % en interne). Pont BOFU direct vers l'Audit d'Opportunités IA Gratuit de 30 minutes.",
    angles: [
      {
        label: 'Débutant — Le traducteur',
        format: 'Post diagnostic pour dirigeants de PME et institutions',
        hook: "Une enquête menée auprès de 277 dirigeants bancaires dans 37 pays africains révèle un piège que vivent aussi nos PME : plus de la moitié du budget informatique sert à réparer le passé au lieu de préparer l'avenir.",
        points: [
          "En moyenne, 55,7 % des dépenses informatiques des banques africaines partent dans la maintenance de systèmes anciens.",
          "Beaucoup d'organisations veulent ajouter de l'intelligence artificielle par-dessus des données éparpillées et des outils déconnectés.",
          "Avant d'acheter une licence IA, assainir la circulation de l'information interne débloque déjà des gains immédiats."
        ]
      },
      {
        label: 'Expert — Le fondateur & stratège',
        format: "Carrousel chiffres clés et retour d'audit Iboga Lab (BOFU)",
        hook: "82 % des banques africaines qui ne mesurent pas encore le retour sur investissement de l'IA comptent pourtant augmenter leurs dépenses l'an prochain. C'est le meilleur moyen de financer des vitrines sans impact.",
        points: [
          "Seules 67,1 % des institutions interrogées mesurent réellement le ROI de leurs projets IA, avec un décalage fort entre directions financières (82 %) et directions générales (50 %).",
          "Les projets menés avec des partenaires spécialisés dépassent leurs objectifs financiers dans 56 % des cas, contre 33 % seulement en développement interne isolé.",
          "Faites le point en 30 minutes avec Iboga Lab grâce à notre Audit d'Opportunités IA gratuit (ibogalab.vercel.app/calendly-booking) pour cibler 3 chantiers rentables."
        ]
      },
      {
        label: 'Contrarien — Le sceptique',
        format: "Post court d'opinion stratégique",
        hook: "Le vrai blocage de l'IA en Afrique n'est ni le manque de talents ni le prix des modèles : c'est la peur de simplifier nos vieux processus internes.",
        points: [
          "Les cas d'usage les plus rentables recensés dans le rapport ne sont pas des assistants bavards, mais la détection de fraude et l'évaluation de crédit alternatif.",
          "Sans gouvernance claire au niveau de la direction, près de 40 % des pionniers déploient des outils isolés sans aucun protocole de contrôle.",
          "Une PME de 20 personnes qui modernise d'abord sa base clients et sa facturation prend l'avantage sur un grand groupe paralysé par sa dette technique."
        ]
      }
    ],
    sources: [
      {
        title: 'African banks accelerate AI adoption amid legacy constraints, new report reveals',
        domain: 'african.business',
        date: '26/11/2026',
        url: 'https://african.business/2026/11/african-banker/african-banks-accelerate-ai-adoption-amid-legacy-constraints-new-report-reveals'
      },
      {
        title: 'State of AI in African Banking 2026: What 277 Bank Leaders Reveal About the ROI Gap',
        domain: 'backbase.com',
        date: '26/11/2026',
        url: 'https://www.backbase.com/blog/the-state-of-ai-in-african-banking-what-277-bank-leaders-reveal-about-the-roi-gap'
      },
      {
        title: 'The State of AI in African Banking 2026 — Complete Report',
        domain: 'backbase.com',
        date: '26/11/2026',
        url: 'https://www.backbase.com/focus/the-state-of-ai-in-african-banking-2026-the-complete-report'
      },
      {
        title: "AI Transforms Africa's Banking Sector",
        domain: 'ffnews.com',
        date: '26/11/2026',
        url: 'https://ffnews.com/news/ai-transforms-africa-s-banking-sector-3e500d1d'
      },
      {
        title: 'African banks boost AI spending',
        domain: 'africabusinesscommunities.com',
        date: '26/11/2026',
        url: 'https://africabusinesscommunities.com/finance/african-banks-boost-ai-spending/'
      }
    ],
    drafted_post: null
  },
  {
    id: `idea_${sessionId}_03`,
    session_id: sessionId,
    type: 'content',
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'TOFU',
    score: 4,
    title:
      "Vitesse individuelle contre surcharge mentale : pourquoi 60 % des équipes ne constatent aucun gain collectif grâce à l'IA (Études Miro et Adecco, nov. 2026)",
    bridge:
      "Jesse Ogoula / Le formateur & éducateur (Sujet exploratoire Sciences cognitives) — En novembre 2026, Miro (9 500 répondants) montre que 73 % gagnent en vitesse individuelle mais 60 % n'observent aucune amélioration du travail collectif, tandis qu'Adecco (40 500 travailleurs dans 36 pays) démontre que les équipes impliquées dans la refonte de leurs méthodes économisent 20 % de temps de plus et sont 7 fois moins submergées. Lien direct avec la méthode PIQPACC et Iboga Learn.",
    angles: [
      {
        label: 'Débutant — Le formateur & éducateur',
        format: "Post pédagogique sur l'organisation du travail",
        hook: "Vos collaborateurs vont plus vite avec l'IA, mais vos réunions et vos validations prennent toujours autant de retard ? Une étude mondiale sur 9 500 professionnels explique enfin pourquoi.",
        points: [
          "Selon le rapport Miro de novembre 2026, 73 % des utilisateurs produisent plus vite individuellement, mais 60 % estiment que la collaboration d'équipe n'a pas progressé.",
          "Près de deux salariés sur trois (64 %) utilisent l'IA chacun dans son coin, dans une fenêtre de discussion privée, sans méthode partagée.",
          "Lorsque chaque membre produit trois fois plus de brouillons à relire, le goulot d'étranglement se déplace simplement vers les managers."
        ]
      },
      {
        label: 'Expert — Le traducteur',
        format: 'Carrousel méthode refonte du travail (Iboga Learn & PIQPACC)',
        hook: "Chez Adecco (40 500 travailleurs interrogés le 19 novembre 2026), les équipes associées à la réorganisation de leurs flux avec l'IA sont sept fois moins épuisées mentalement que les autres.",
        points: [
          "Les entreprises où l'IA est intégrée dans les flux communs gagnent 20 % de temps quotidien supplémentaire par rapport aux usages isolés.",
          "Le rapport note pourtant un paradoxe inquiétant : alors que 66 % des travailleurs disent que leurs compétences ont changé, la participation aux formations IA a reculé de 77 % à 67 %.",
          "Structurer un socle commun de requêtes et de formats partagés (comme notre système PIQPACC) réduit la fatigue de relecture pour toute l'équipe."
        ]
      },
      {
        label: 'Contrarien — Le sceptique',
        format: "Post court d'analyse sur la charge cognitive",
        hook: "On vous a vendu l'IA comme un gain de temps gratuit. En réalité, mal intégrée, elle transforme vos meilleurs employés en contrôleurs permanents de textes médiocres.",
        points: [
          "Passer de la création à la vérification constante de réponses générées alourdit la charge mentale sans réduire la durée réelle des projets.",
          "L'étude Adecco rappelle que 96 % des salariés impliqués dans la redéfinition de leurs tâches s'adaptent avec succès, contre 29 % seulement quand l'outil est imposé d'en haut.",
          "Moins de licences individuelles dispersées, plus de méthodes collectives documentées."
        ]
      }
    ],
    sources: [
      {
        title: 'Individual AI Productivity Soars but Organizational Impact Stalls',
        domain: 'bnnbloomberg.ca',
        date: '03/11/2026',
        url: 'https://www.bnnbloomberg.ca/press-releases/2026/11/03/individual-ai-productivity-soars-but-organizational-impact-stalls/'
      },
      {
        title: 'The State of Intelligent Collaboration research report',
        domain: 'miro.com',
        date: '03/11/2026',
        url: 'https://miro.com/resources/the-state-of-intelligent-collaboration/'
      },
      {
        title: 'The Adecco Group Global Study: AI Delivers More Value When People Are Involved in Work Redesign',
        domain: 'finanznachrichten.de',
        date: '19/11/2026',
        url: 'https://www.finanznachrichten.de/nachrichten-2026-11/70180484-the-adecco-group-global-study-ai-delivers-more-value-when-people-are-involved-in-work-redesign-200.htm'
      },
      {
        title: 'The Adecco Group global study: AI delivers more value when people are involved in work redesign',
        domain: 'adeccogroup.com',
        date: '19/11/2026',
        url: 'https://www.adeccogroup.com/our-group/media/press-releases/global-workforce-of-the-future-study-2026'
      },
      {
        title: 'AI Cognitive Load at Work: Why Mental Strain Is Rising',
        domain: 'wellhub.com',
        date: '15/11/2026',
        url: 'https://wellhub.com/en-us/blog/wellness-and-benefits-programs/ai-cognitive-load-at-work/'
      }
    ],
    drafted_post: null
  },
  {
    id: `idea_${sessionId}_04`,
    session_id: sessionId,
    type: 'content',
    account: 'jesse',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'MOFU',
    score: 5,
    title:
      "Fonds d'innovation GSMA (jusqu'à 250 000 livres sterling pour la santé financière par l'IA) : comment rendre une PME africaine éligible aux financements sans céder de capital",
    bridge:
      "Jesse Ogoula / Le traducteur — Le Fonds d'innovation GSMA pour la santé financière assistée par IA (clôture le 17 décembre 2026, subventions sans dilution de 100 000 à 250 000 livres sterling sur 15 à 18 mois) cible des PME africaines ayant déjà des revenus commerciaux et un apport de 25 %. Opportunité urgente à traduire pour les dirigeants et fondateurs francophones.",
    angles: [
      {
        label: 'Débutant — Le traducteur',
        format: 'Post opportunité pratique pour fondateurs et dirigeants PME',
        hook: "Vous développez un service mobile ou IA qui aide des ménages ou petits entrepreneurs à mieux gérer leur argent, prévenir la fraude ou épargner ? La GSMA propose jusqu'à 250 000 livres sterling sans prise de capital jusqu'au 17 décembre.",
        points: [
          "Les subventions s'étalent de 100 000 à 250 000 livres sterling sur 15 à 18 mois, avec un accompagnement technique et des connexions aux opérateurs mobiles.",
          "L'appel cible trois axes concrets : la protection contre les chocs et la fraude, le conseil financier en langues locales et la planification à long terme.",
          'Date limite de dépôt des candidatures fixée au 17 décembre 2026.'
        ]
      },
      {
        label: 'Expert — Le fondateur & stratège',
        format: 'Check-list éligibilité et structuration dossier B2B',
        hook: "Pourquoi la plupart des dossiers francophones échouent devant les grands bailleurs tech ? Parce qu'ils présentent une idée au lieu de prouver une traction commerciale et une gouvernance saine.",
        points: [
          "Critères clés exigés par le fonds : être une entreprise enregistrée à but lucratif de moins de 250 employés avec des utilisateurs actifs et du chiffre d'affaires réel.",
          "Le dossier impose une contribution propre d'au moins 25 % du montant demandé et des indicateurs mesurables pour les femmes et publics sous-bancarisés.",
          "Préparer dès aujourd'hui sa comptabilité, ses métriques d'usage et son architecture technique évite de rater ces fenêtres à six chiffres."
        ]
      },
      {
        label: 'Contrarien — Le sceptique',
        format: 'Analyse lucide sur les subventions vs revenus clients',
        hook: "Une subvention de 250 000 livres sterling ne sauvera jamais un produit que personne ne paie sur le terrain.",
        points: [
          "La GSMA elle-même exige désormais des preuves de revenus commerciaux existants : l'ère des subventions accordées sur simple présentation de diapositives est terminée.",
          "Coupler paiement mobile, IA utile en langue locale et modèle économique rentable reste le seul moyen de survivre après les 18 mois du programme.",
          "Utiliser les appels à projets comme accélérateur d'un produit déjà validé, jamais comme béquille permanente."
        ]
      }
    ],
    sources: [
      {
        title: 'The GSMA Innovation Fund for AI-Enabled Financial Health 2026',
        domain: 'opportunitiesforafricans.com',
        date: '24/11/2026',
        url: 'https://www.opportunitiesforafricans.com/the-gsma-innovation-fund-for-ai-enabled-financial-health-2026/'
      },
      {
        title: 'GSMA Innovation Fund for AI-Enabled Financial Health 2027 (up to £250,000)',
        domain: 'opportunitydesk.org',
        date: '25/11/2026',
        url: 'https://opportunitydesk.org/2026/11/25/gsma-innovation-fund-for-ai-enabled-financial-health-2027/'
      },
      {
        title: 'Up to £250,000 AI Financial Health Grant',
        domain: 'leadersoftoday.com',
        date: '13/11/2026',
        url: 'https://www.leadersoftoday.com/opportunities/gsma-innovation-fund-ai-financial-health-2026'
      },
      {
        title: 'GSMA Innovation Fund for AI-Enabled Financial Health — Grant Description',
        domain: 'kuja.org',
        date: '20/11/2026',
        url: 'https://kuja.org/grant/gsma-innovation-fund-for-ai-enabled-financial-health-1917'
      }
    ],
    drafted_post: null
  },
  {
    id: `idea_${sessionId}_05`,
    session_id: sessionId,
    type: 'content',
    account: 'iboga',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 4,
    title:
      "Bouclier Shirudo (OpenAI x Cisco) et cyberattaques simulées par IA au Salon monétique UEMOA : sécuriser les serveurs et les flux sans paralyser l'activité",
    bridge:
      "Iboga Lab / Iboga Process — Le 23 novembre 2026, OpenAI et Cisco ont publié Shirudo (projet open-source eBPF permettant à un agent de rédiger un correctif temporaire signé sous validation humaine sans redémarrer Linux), au moment même où des simulations de cyberattaques assistées par IA étaient présentées à Dakar au Salon monétique régional GIM-UEMOA (24 nov. 2026). Pont vers la sécurisation des workflows et serveurs d'entreprise chez Iboga Process.",
    angles: [
      {
        label: 'Débutant — Le traducteur',
        format: 'Post pédagogie cybersécurité pour dirigeants PME',
        hook: "Les cyberattaques deviennent désormais aussi rapides que les logiciels qui les génèrent. Pour se défendre sans couper leurs serveurs en pleine journée, les géants de la tech changent de méthode.",
        points: [
          "Lors du Salon monétique régional à Dakar fin novembre 2026, des experts ont démontré en direct des scénarios de cyberattaques assistées par l'IA face aux banques de l'UEMOA.",
          "Le 23 novembre, OpenAI et Cisco ont dévoilé Shirudo, un outil ouvert capable d'appliquer un bouclier temporaire sur un serveur Linux actif sans attendre le redémarrage complet.",
          "Pour une PME africaine, la leçon est immédiate : ne laissez ni vos serveurs sans veille, ni vos accès administrateurs sans journalisation."
        ]
      },
      {
        label: 'Expert — Le Builder IA',
        format: 'Décryptage technique architecture et validation humaine',
        hook: "Pourquoi Shirudo (OpenAI x Cisco) ne laisse jamais l'agent IA déployer seul son correctif en production : le modèle exact de supervision que toute équipe technique devrait adopter.",
        points: [
          "Appuyé sur la technologie eBPF (Isovalent Tetragon), l'agent rédige et teste un bouclier ciblé contre une faille critique (démonstration sur Java4Shell sans arrêter Elasticsearch).",
          "Trois verrous obligatoires : vérification automatique par le noyau Linux, signature cryptographique avec journal matériel TPM 2.0 et approbation explicite d'un opérateur humain.",
          "Chez Iboga Lab, toute automatisation touchant aux systèmes critiques respecte ce même principe : l'IA prépare et propose, l'humain valide et signe."
        ]
      },
      {
        label: 'Contrarien — Le juriste',
        format: 'Post conformité et responsabilité des directions',
        hook: "L'argument « nous sommes une petite PME locale, les pirates ne nous visent pas » est devenu la faille la plus coûteuse de 2026.",
        points: [
          "L'automatisation des attaques par IA rend rentable le ciblage massif de petites structures ayant des factures, des comptes mobiles ou des bases clients mal protégées.",
          "En cas de fuite de données clients, la responsabilité juridique du dirigeant reste engagée au regard des textes nationaux de protection des données.",
          "Mieux vaut un audit préventif ciblé sur vos accès et vos automatisations qu'une interruption d'activité de plusieurs jours."
        ]
      }
    ],
    sources: [
      {
        title: 'OpenAI and Cisco introduce Shirudo',
        domain: 'openai.com',
        date: '23/11/2026',
        url: 'https://openai.com/index/introducing-shirudo/'
      },
      {
        title: 'Cisco and OpenAI Launch Shirudo, A New Project to Safeguard Agentic AI',
        domain: 'newsroom.cisco.com',
        date: '23/11/2026',
        url: 'https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m11/cisco-and-openai-launch-shirudo-a-new-project-to-safeguard-agentic-ai.html'
      },
      {
        title: 'Cisco and OpenAI introduce Shirudo',
        domain: 'isovalent.com',
        date: '23/11/2026',
        url: 'https://isovalent.com/blog/post/cisco-openai-shirudo/'
      },
      {
        title: 'Linux patches can take weeks, and OpenAI and Cisco built Shirudo to help in the meantime',
        domain: 'helpnetsecurity.com',
        date: '24/11/2026',
        url: 'https://www.helpnetsecurity.com/2026/11/24/cisco-openai-shirudo/'
      },
      {
        title: "Cybersécurité, en marge du salon monétique régional : MédiaSoft Lafayette Group simule une cyberattaque assistée par l'IA",
        domain: 'financialafrik.com',
        date: '24/11/2026',
        url: 'https://www.financialafrik.com/2026/11/24/cybersecurite-mediasoft-lafayette-group-simule-une-cyberattaque-assistee-par-lia/'
      }
    ],
    drafted_post: null
  },
  {
    id: `idea_${sessionId}_06`,
    session_id: sessionId,
    type: 'content',
    account: 'jesse',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'MOFU',
    score: 4,
    title:
      "IA et économies en développement : comment éviter le piège de la « disruption sans dividende » signalé par l'OIT en novembre 2026",
    bridge:
      "Jesse Ogoula / Le sceptique — La note stratégique publiée le 4 novembre 2026 par l'Organisation internationale du travail (OIT) révèle une asymétrie majeure : les économies en développement ont une exposition brute plus faible à l'automatisation (environ 11 % contre plus de 30 % dans les pays riches), mais risquent de subir les secousses sur les tâches numériques et d'externalisation avant de récolter les gains de productivité faute d'infrastructures et de compétences. Lien direct avec la formation pratique (+300 apprenants formés) et Iboga Learn.",
    angles: [
      {
        label: 'Débutant — Le formateur & éducateur',
        format: "Post d'analyse accessible sur l'emploi et la formation en Afrique",
        hook: "Une étude récente de l'Organisation internationale du travail résume le vrai défi de l'IA pour nos pays en trois mots : la perturbation sans dividende.",
        points: [
          "Dans les économies en développement, l'exposition directe des emplois à l'automatisation avoisine 11 %, contre plus de 30 % dans les pays les plus riches.",
          "Mais les métiers liés à l'externalisation, à la saisie ou au support client restent vulnérables dès qu'une connexion internet suffit à remplacer la tâche.",
          "Sans montée rapide en compétences locales, nos marchés risquent de subir le déclassement avant de capter les gains de productivité."
        ]
      },
      {
        label: 'Expert — Le traducteur',
        format: 'Décryptage stratégique pour dirigeants et écoles de formation',
        hook: "Le fossé de l'IA en Afrique n'est plus un simple problème d'accès à internet : l'OIT montre qu'il s'agit désormais d'un fossé de capacités, de données locales et de gouvernance.",
        points: [
          "Les outils mondiaux sont entraînés sur des contextes occidentaux et créent peu de valeur si nos entreprises ne structurent pas leurs propres données.",
          "L'impact progressif sur le marché du travail laisse encore une fenêtre d'action précieuse pour bâtir nos fondations numériques.",
          "Former nos managers et nos jeunes à l'analyse métier assistée par IA (plutôt qu'à la simple exécution de tâches répétitives) devient la priorité absolue."
        ]
      },
      {
        label: 'Contrarien — Le sceptique',
        format: "Post d'opinion sans concession pour LinkedIn",
        hook: "Non, l'Afrique n'est pas « protégée » de l'impact de l'IA par la taille de son secteur informel : c'est justement cette illusion qui ralentit la formation de nos équipes.",
        points: [
          "Chaque entreprise africaine qui se contente de consommer des logiciels importés sans former ses équipes paie deux fois : en devises et en perte de compétitivité.",
          "Les pays et PME qui transformeront leurs tâches administratives et commerciales dès 2027 capteront des parts de marché régionales durables.",
          "Le vrai bouclier pour nos talents s'appelle la compétence hybride : maîtrise métier plus pilotage rigoureux des outils IA."
        ]
      }
    ],
    sources: [
      {
        title: 'AI and developing economies: Promoting decent work in a time of rapid technological change',
        domain: 'ilo.org',
        date: '04/11/2026',
        url: 'https://www.ilo.org/publications/ai-and-developing-economies-promoting-decent-work-time-rapid-technological'
      },
      {
        title: 'Building the AI Bridge from Classrooms to the Labour Market',
        domain: 'orfme.org',
        date: '15/11/2026',
        url: 'https://orfme.org/expert-speak/building-the-ai-bridge-from-classrooms-to-the-labour-market/'
      },
      {
        title: 'New ILO-World Bank paper highlights uneven global impact of generative AI on jobs',
        domain: 'etradeforall.org',
        date: '10/11/2026',
        url: 'https://etradeforall.org/news/new-ilo-world-bank-paper-highlights-uneven-global-impact-generative-ai-jobs'
      }
    ],
    drafted_post: null
  },
  {
    id: `idea_${sessionId}_07`,
    session_id: sessionId,
    type: 'content',
    account: 'jesse',
    pillar: 'parcours-builder',
    pillar_label: 'Parcours & Terrain',
    funnel: 'TOFU',
    score: 4,
    title:
      'Dialogue entre le Gabon et TikTok sur la régulation et la monétisation : transformer nos plateformes sociales en véritables actifs économiques locaux',
    bridge:
      "Jesse Ogoula / Le juriste & L'habitant — Suite à la visite à Libreville fin novembre 2026 d'une délégation de TikTok reçue par le ministre Mark-Alexandre Doumba (mise en conformité avec l'ordonnance de février 2026, protection des mineurs avec la HAC et l'ANINF, ouverture de discussions sur la monétisation locale), regard croisé d'ex-juriste pivoté tech sur la manière dont nos créateurs et dirigeants doivent structurer leur présence en ligne comme un actif professionnel.",
    angles: [
      {
        label: "Débutant — L'habitant",
        format: "Post d'observation terrain Libreville et Port-Gentil",
        hook: "Voir une délégation officielle de TikTok s'asseoir à Libreville avec le ministère de l'Économie numérique pour parler régulation et monétisation des créateurs gabonais est un signal que nos entrepreneurs ne doivent pas rater.",
        points: [
          "Fin novembre 2026, les échanges entre le Gabon, la HAC, l'ANINF et TikTok ont porté sur la conformité légale, la protection des mineurs et la valorisation économique des contenus locaux.",
          "Pendant des années, nos créateurs et PME ont produit de la valeur sur ces réseaux sans accès direct aux mécanismes de monétisation.",
          "À Libreville comme à Port-Gentil, traiter sa présence numérique avec sérieux devient un véritable levier commercial."
        ]
      },
      {
        label: 'Expert — Le juriste',
        format: 'Décryptage droit du numérique et stratégie B2B',
        hook: "Mon passé en droit me le rappelle à chaque virage numérique : il n'y a jamais de marché économique durable sur une plateforme sans cadre juridique clair ni conformité locale.",
        points: [
          "L'alignement sur l'ordonnance gabonaise de février 2026 encadrant les réseaux sociaux crée des règles plus prévisibles pour les marques, créateurs et annonceurs.",
          "Les entreprises qui anticipent la transparence, le respect des droits d'auteur et la protection des publics gagnent la confiance des partenaires institutionnels.",
          "Mais la visibilité sur un réseau tiers ne suffit pas : chaque audience captée doit alimenter vos propres canaux clients et votre base de contacts."
        ]
      },
      {
        label: 'Contrarien — Le fondateur & stratège',
        format: 'Post incarné contre la course aux vues stériles',
        hook: "Même si la monétisation directe des vues s'ouvre demain au Gabon, une PME n'a pas besoin de courir après le buzz : elle a besoin de dix vrais clients qualifiés par mois.",
        points: [
          "Mille vues de décideurs et de dirigeants valent infiniment plus pour un chiffre d'affaires que cent mille vues de divertissement.",
          "Bâtir une autorité claire sur LinkedIn et Facebook avec des preuves de terrain reste plus rentable que de copier les tendances virales du moment.",
          "Servez-vous des réseaux sociaux comme d'une vitrine de crédibilité, jamais comme d'une loterie algorithmique."
        ]
      }
    ],
    sources: [
      {
        title: "Régulation, monétisation des contenus : TikTok ouvre de nouvelles perspectives de coopération avec le Gabon",
        domain: 'gabonreview.com',
        date: '25/11/2026',
        url: 'https://www.gabonreview.com/regulation-monetisation-des-contenus-tiktok-ouvre-de-nouvelles-perspectives-de-cooperation-avec-le-gabon/'
      },
      {
        title: 'Gouvernance numérique : le Gabon engage le dialogue avec TikTok sur les enjeux du numérique',
        domain: 'economie-numerique.gouv.ga',
        date: '25/11/2026',
        url: 'https://economie-numerique.gouv.ga/gouvernance-numerique-le-gabon-engage-le-dialogue-avec-tiktok-sur-les-enjeux-du-numerique/'
      },
      {
        title: 'Économie numérique : TikTok décline ses nouveaux enjeux au Gabon',
        domain: 'conjonctures.net',
        date: '25/11/2026',
        url: 'https://www.conjonctures.net/cooperation/economie-numerique-renforcement-du-dialogue-institutionnel-exploration-de-nouvelles-perspectives-de-cooperation-tels-sont-les-principaux-enjeux-majeurs-actuels-de-tiktok-au-gabon/'
      }
    ],
    drafted_post: null
  }
];

async function run() {
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) {
    console.error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY');
    process.exit(1);
  }
  const supabase = createClient(supabaseUrl, supabaseKey);
  await supabase.from('ideas').delete().eq('session_id', sessionId);
  await supabase.from('sessions').delete().eq('id', sessionId);
  const { error: sessErr } = await supabase.from('sessions').insert(sessionData);
  if (sessErr) throw sessErr;
  const { error: ideasErr } = await supabase.from('ideas').insert(ideasData);
  if (ideasErr) throw ideasErr;
  console.log(`Session ${sessionId} insérée avec ${ideasData.length} éléments.`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  run().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
