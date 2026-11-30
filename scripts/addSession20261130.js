import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://igicdrrdlambscodmaxi.supabase.co';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlnaWNkcnJkbGFtYnNjb2RtYXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4NjMwMjUsImV4cCI6MjEwMzQzOTAyNX0.puTkc1j7BI0-dKkAL1rRtN7_XwywOS77enlEgcZBHf4';
const supabase = createClient(supabaseUrl, supabaseKey);

export const sessionId = 'sess_20261130_164500';
export const sessionDate = '2026-11-30';
export const weekLabel = 'Semaine du 30 Novembre 2026';

export const sessionData = {
  id: sessionId,
  date: sessionDate,
  generated_at: '2026-11-30T16:45:00+01:00',
  week_label: weekLabel,
  is_archived: false,
  newsjacking: {
    title: "3e Forum Cybersécurité Gabon à l'ANINF (27 nov.), obligation MCP Google Workspace dès le 1er février 2027 et offensive bureautique agentique AWS Quick"
  }
};

export const ideasData = [
  // --- ACTUALITÉS CHAUDES (type: "news", publiées <= 10 jours : 21–30 nov. 2026) ---
  {
    id: `idea_${sessionId}_news01`,
    session_id: sessionId,
    type: 'news',
    account: 'jesse',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'TOFU',
    score: 5,
    title: "3e Forum Cybersécurité Gabon à la Tour ANINF : près de 400 acteurs réunis à Libreville autour de la souveraineté numérique et de l'IA",
    bridge: "Jesse Ogoula / L'habitant — Le 27 novembre 2026, près de 400 participants se sont réunis à la Tour de l'ANINF à Libreville pour la 3e édition du Forum Cybersécurité Gabon. Après l'inauguration du Data Center national souverain de Nkok en juillet 2026, le vrai chantier se joue désormais dans l'hygiène numérique des PME locales et la conformité avec l'APDPVP.",
    angles: [
      {
        label: "L'habitant (Terrain gabonais)",
        hook: "Près de 400 acteurs réunis à la Tour de l'ANINF à Libreville ce vendredi pour parler souveraineté numérique et IA. Mais dans les bureaux de nos PME, les accès restent souvent partagés sur une seule feuille Excel.",
        points: [
          "3e édition du Forum Cybersécurité Gabon tenue le 27 novembre 2026 à Libreville sous le thème de la souveraineté numérique, de l'IA et de la cybersécurité.",
          "Convergence directe avec l'infrastructure nationale souveraine (Data Center de Nkok) pour héberger et protéger les données stratégiques au Gabon.",
          "L'enjeu pour chaque dirigeant de PME : sécuriser les comptes collaborateurs, journaliser les accès et encadrer l'usage d'outils d'IA externes."
        ],
        format: "Post actualité court avec prise de recul terrain"
      },
      {
        label: "Le juriste (Protection des données & Conformité)",
        hook: "Construire un écosystème numérique de confiance au Gabon ne dépend pas seulement de l'État : chaque entreprise qui manipule des données clients engage sa responsabilité juridique.",
        points: [
          "L'essor des cybermenaces amplifiées par l'IA impose aux directions de PME de documenter leurs traitements de données.",
          "Alignement indispensable entre outils d'automatisation internes et exigences locales de protection des données personnelles (APDPVP).",
          "Former les équipes à reconnaître l'ingénierie sociale et les tentatives de fraude devient un investissement prioritaire."
        ],
        format: "Décryptage court orienté direction et conformité"
      }
    ],
    sources: [
      {
        title: "Forum cybersécurité Gabon 2026 : à l'Aninf, le pari de la souveraineté numérique",
        domain: "gabonreview.com",
        date: "27/11/2026",
        url: "https://www.gabonreview.com/forum-cybersecurite-gabon-2026-a-laninf-le-pari-de-la-souverainete-numerique/"
      },
      {
        title: "Forum Cybersécurité Gabon : l'ANINF place la souveraineté numérique au cœur des échanges",
        domain: "gabonews.com",
        date: "27/11/2026",
        url: "https://www.gabonews.com/fr/actus/economie-numerique/article/forum-cybersecurite-gabon-l-aninf-place-la"
      },
      {
        title: "Forum sur la Cybersécurité : l'ANINF donne rendez-vous aux acteurs du numérique le 27 novembre à Libreville",
        domain: "gabonactu.com",
        date: "21/11/2026",
        url: "https://gabonactu.com/blog/2026/11/21/forum-sur-la-cybersecurite-laninf-donne-rendez-vous-aux-acteurs-du-numerique-le-27-novembre-a-libreville/"
      }
    ],
    drafted_post: "Le fait : Le 27 novembre 2026, près de 400 participants se sont réunis à la Tour de l'ANINF à Libreville pour la 3e édition du Forum Cybersécurité Gabon, consacrée à la souveraineté numérique, à l'intelligence artificielle et à la confiance numérique.\n\nLe contexte : Après la mise en service du Data Center national souverain à Nkok en juillet 2026, le pays accélère sur la sécurisation de ses infrastructures critiques face à des cyberattaques désormais automatisées par l'IA.\n\nMon avis : L'infrastructure nationale ne protège pas une entreprise dont les salariés copient-collent des contrats clients dans des interfaces gratuites sans contrôle. Pour un dirigeant gabonais, la souveraineté commence par trois réflexes simples : des accès nominatifs, des sauvegardes cloisonnées et une charte claire sur l'usage de l'IA en interne.\n\nVotre entreprise a-t-elle déjà défini des règles écrites sur les données que vos équipes peuvent ou non partager avec une IA ?"
  },
  {
    id: `idea_${sessionId}_news02`,
    session_id: sessionId,
    type: 'news',
    account: 'iboga',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    title: "Google impose ses serveurs MCP ou le Workspace CLI à tout agent IA accédant à Gmail et Drive dès le 1er février 2027",
    bridge: "Iboga Lab / Iboga Process — Publié fin novembre 2026, le nouvel addendum Google Workspace AI Tools impose aux agents IA de passer par les serveurs officiels Model Context Protocol (MCP) ou le Workspace CLI d'ici le 1er février 2027, sous peine d'être bridés. Pont direct vers l'audit d'architecture Iboga Process pour migrer et gouverner les automatisations d'entreprise.",
    angles: [
      {
        label: "Le Builder IA (Architecture & Migration)",
        hook: "Si vos agents IA ou automatisations lisent Gmail, Drive ou Agenda via des appels REST directs, vous avez jusqu'au 1er février 2027 pour basculer vers les serveurs MCP officiels de Google.",
        points: [
          "Publication du Workspace AI Tools Addendum : tout agent ou modèle accédant à Google Workspace doit utiliser les serveurs MCP gérés par Google ou le Workspace CLI.",
          "À partir du 1er février 2027, les agents qui contournent ces points d'accès seront strictement plafonnés au quota Standard gratuit, même sur un projet payant.",
          "Intégration native des contrôles DLP, du filtrage contre les injections de requêtes (Model Armor) et des validations humaines dans la console d'administration."
        ],
        format: "Post d'alerte technique et gouvernance B2B"
      },
      {
        label: "Le traducteur (Impact dirigeant PME)",
        hook: "Google vient de poser un péage sécurisé devant vos boîtes mail et dossiers Drive : les scripts classiques restent autorisés, mais les agents d'IA devront montrer patte blanche dès février.",
        points: [
          "Les sauvegardes déterministes classiques et synchronisations non-IA ne sont pas affectées et continuent d'utiliser les API REST habituelles.",
          "Les administrateurs informatiques récupèrent enfin des journaux d'audit précis, des identités dédiées aux agents et des confirmations avant envoi d'e-mails sensibles.",
          "Chez Iboga Lab, nous vérifions la compatibilité MCP de chaque workflow avant mise en production pour éviter toute coupure de service."
        ],
        format: "Décryptage dirigeant pour LinkedIn"
      }
    ],
    sources: [
      {
        title: "Simplifying agent access while keeping organizations in control: MCP servers, CLI, standardized usage tiers, and admin policies",
        domain: "workspaceupdates.googleblog.com",
        date: "24/11/2026",
        url: "https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html"
      },
      {
        title: "Google mandates MCP or CLI access for Workspace AI agents starting February 2027",
        domain: "helpnetsecurity.com",
        date: "26/11/2026",
        url: "https://www.helpnetsecurity.com/2026/11/26/google-ai-agent-security-requirements/"
      },
      {
        title: "Google is requiring AI agents to use its Workspace MCP servers",
        domain: "flaviocopes.com",
        date: "26/11/2026",
        url: "https://flaviocopes.com/google-workspace-mcp/"
      },
      {
        title: "Google Workspace MCP requirement for AI agents: what changes",
        domain: "jazz.security",
        date: "25/11/2026",
        url: "https://jazz.security/dlp-explained/dlp-basics/google-workspace-mcp-requirement-for-ai-agents/"
      },
      {
        title: "Google Workspace MCP Goes GA, REST APIs Sunset Feb 2027",
        domain: "emergent.sh",
        date: "25/11/2026",
        url: "https://emergent.sh/news/google-workspace-mcp-goes-ga-rest-apis-sunset"
      },
      {
        title: "Google Workspace tightens security controls for AI agent access",
        domain: "techrepublic.com",
        date: "26/11/2026",
        url: "https://www.techrepublic.com/article/news-google-workspace-ai-agent-access/"
      }
    ],
    drafted_post: "Le fait : Google vient d'annoncer que tout agent d'intelligence artificielle accédant aux données de Google Workspace (Gmail, Drive, Docs, Sheets, Agenda) devra passer par ses serveurs officiels Model Context Protocol (MCP) ou par le Workspace CLI à compter du 1er février 2027.\n\nLe contexte : Les scripts déterministes classiques conservent leurs API actuelles, mais les agents autonomes qui contournent cette passerelle verront leurs quotas fortement bridés. Google place ainsi les contrôles de perte de données (DLP), la détection d'injections malveillantes et la validation humaine directement dans le trajet de chaque requête.\n\nNotre analyse Iboga Lab : C'est une excellente nouvelle pour les dirigeants. Les bricolages connectés avec une simple clé personnelle disparaissent au profit d'accès tracés et révocables par l'administrateur. En revanche, les entreprises qui ont déjà branché des assistants sur leurs boîtes mail doivent auditer leurs flux dès décembre pour éviter tout blocage en février.\n\nSavez-vous aujourd'hui quels connecteurs ou assistants externes ont accès à la messagerie et aux dossiers Drive de votre entreprise ?"
  },
  {
    id: `idea_${sessionId}_news03`,
    session_id: sessionId,
    type: 'news',
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'TOFU',
    score: 5,
    title: "AWS Quick dévoile Docs, Sheets et Slides natifs IA avec curseurs d'agents en temps réel face à Microsoft 365 et Google Workspace",
    bridge: "Jesse Ogoula / Le testeur — Annoncée le 30 novembre 2026, la nouvelle suite bureautique d'AWS Quick (Quick Docs en décembre, Quick Sheets et Slides en janvier 2027) donne à chaque agent IA son propre curseur visible dans le document et le relie directement aux bases de données et CRM.",
    angles: [
      {
        label: "Le testeur (Bureautique nouvelle génération)",
        hook: "Amazon attaque Word et Google Docs de front aujourd'hui avec un détail qui change tout : dans AWS Quick, l'agent d'IA possède son propre curseur et met à jour vos tableaux dès qu'une vente se conclut.",
        points: [
          "Lancement d'AWS Quick Docs (aperçu en décembre 2026), puis Quick Sheets et Quick Slides (aperçu en janvier 2027), inclus sans surcoût dans les offres AWS Quick.",
          "Connexion directe aux sources de données vivantes (S3, Aurora, CRM) pour actualiser prévisions et rapports avec validation humaine en suivi des modifications.",
          "Compatibilité annoncée avec les formats Microsoft Office (Word, Excel, PowerPoint) et moteur tabulaire de plus de 500 fonctions."
        ],
        format: "Post actualité produit avec décryptage pratique"
      },
      {
        label: "Le sceptique (Adoption réelle vs effet d'annonce)",
        hook: "Une troisième suite bureautique propulsée par IA suffit-elle à faire quitter Excel à vos équipes ? Pas si vos données clients et vos procédures restent dispersées.",
        points: [
          "La valeur ne vient pas du traitement de texte lui-même, mais du lien natif entre le document et les bases de données opérationnelles.",
          "Sans données propres ni règles d'approbation claires, un agent qui écrit tout seul dans un prévisionnel multiplie les corrections manuelles.",
          "Pour les PME africaines déjà outillées, l'urgence reste d'unifier leurs données avant de changer de suite bureautique."
        ],
        format: "Analyse courte contre le battage médiatique"
      }
    ],
    sources: [
      {
        title: "Amazon launches AI-native Docs, Sheets, and Slides to challenge Microsoft and Google",
        domain: "techcrunch.com",
        date: "30/11/2026",
        url: "https://techcrunch.com/2026/11/30/amazon-launches-ai-native-docs-sheets-and-slides-to-challenge-microsoft-and-google/"
      },
      {
        title: "Amazon unveils AI-powered word processor, spreadsheet apps to challenge Microsoft",
        domain: "cnbcafrica.com",
        date: "30/11/2026",
        url: "https://www.cnbcafrica.com/2026/amazon-unveils-ai-powered-word-processor-spreadsheet-apps-to-challenge-microsoft"
      },
      {
        title: "AWS Launches AI-native Quick Docs, Sheets And Slides",
        domain: "dataconomy.com",
        date: "30/11/2026",
        url: "https://dataconomy.com/2026/11/30/aws-launches-ai-native-quick-docs-sheets-and-slides/"
      },
      {
        title: "AWS launches Quick Docs, Sheets and Slides to rival Microsoft and Google",
        domain: "thenextweb.com",
        date: "30/11/2026",
        url: "https://thenextweb.com/news/aws-quick-docs-sheets-slides-microsoft-365-google-workspace"
      },
      {
        title: "AWS adds AI-native Docs, Sheets and Slides to Quick ahead of re:Invent",
        domain: "mlq.ai",
        date: "30/11/2026",
        url: "https://mlq.ai/news/aws-adds-ai-native-docs-sheets-and-slides-to-quick-ahead-of-reinvent/"
      },
      {
        title: "AWS gives AI agents their own cursor in its new Word rival Quick Docs",
        domain: "maccus.fr",
        date: "30/11/2026",
        url: "https://maccus.fr/en/aws-quick-docs-sheets-slides/"
      }
    ],
    drafted_post: "Le fait : Aujourd'hui 30 novembre 2026, Amazon Web Services a dévoilé Quick Docs, Quick Sheets et Quick Slides, une suite bureautique conçue pour la collaboration directe entre équipes humaines et agents d'IA (aperçu dès décembre 2026 pour Docs, janvier 2027 pour Sheets et Slides).\n\nLe contexte : Contrairement aux assistants ajoutés en barre latérale sur des logiciels anciens, l'agent possède ici son propre curseur visible dans la page et se branche directement aux bases de données et au CRM pour proposer des mises à jour chiffrées en suivi des modifications.\n\nMon avis : Voir le curseur d'un agent travailler sous validation humaine règle un vrai problème de confiance. Mais pour une PME, changer de suite bureautique ne sert à rien si les données de l'entreprise restent morcelées entre WhatsApp et des fichiers locaux. L'avantage appartient d'abord à ceux qui structurent leurs données.\n\nPréférez-vous garder un assistant dans un volet à part ou laisser un agent modifier vos documents en suivi des modifications ?"
  },

  // --- IDÉES DE FOND (type: "content" — 7 sujets distincts, 3 angles chacun, 0 doublon) ---
  {
    id: `idea_${sessionId}_01`,
    session_id: sessionId,
    type: 'content',
    account: 'iboga',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'BOFU',
    score: 5,
    title: "Cloud facturé en Naira chez Savannaa Cloud, méga-campus AFRIDATA à 1 milliard de dollars et parc de données jumeau Nigeria-Togo : l'Afrique bâtit son informatique souveraine",
    bridge: "Iboga Lab / Iboga Process — Trois annonces majeures fin novembre 2026 en Afrique de l'Ouest (plateforme cloud publique Savannaa Cloud facturée en Naira, protocole AFRIDATA au Lagos Free Zone pour 100 MW et jusqu'à 1 Md$, protocole de parcs de données jumeaux Nigeria-Togo) font écho au Data Center souverain gabonais de Nkok. Pont BOFU vers l'Audit d'Opportunités IA Gratuit (30 min) pour aider les PME en zone FCFA à concevoir des architectures souveraines sans explosion de factures en devises.",
    angles: [
      {
        label: "Le fondateur & stratège (Équation financière & devises)",
        hook: "Pendant que nos PME subissent les frais de change et les cartes plafonnées pour payer des serveurs américains, un cloud public africain vient d'ouvrir la facturation en monnaie locale.",
        points: [
          "Savannaa Cloud ouvre son accès anticipé au Nigeria avec environ 200 services cloud hébergés localement chez Equinix et facturés directement en Naira.",
          "INFRAGORA et Lagos Free Zone lancent l'exploration d'un campus IA de 100 MW (650 M$ à 1 Md$) pour répondre aux obligations de localisation des données bancaires.",
          "Le Nigeria et le Togo signent le 26 novembre un protocole pour bâtir des parcs de données jumeaux reliant marchés anglophones et francophones (30 à 50 M$ en phase 1)."
        ],
        format: "Post d'analyse stratégique B2B (LinkedIn + Facebook)"
      },
      {
        label: "L'habitant (Parallèle Data Center de Nkok au Gabon)",
        hook: "Pourquoi l'alliance numérique entre le Nigeria et le Togo et les nouveaux data centers ouest-africains doivent interpeller nos entreprises et nos décideurs au Gabon.",
        points: [
          "Avec l'inauguration du Data Center souverain à Nkok en juillet 2026, le Gabon dispose déjà d'un atout d'hébergement local rare en Afrique centrale.",
          "Mais les infrastructures physiques ne créent de valeur que si les PME, banques et administrations migrent réellement leurs workflows et applicatifs dessus.",
          "L'enjeu pour la zone CEMAC : relier souveraineté des données, latence réduite et maîtrise budgétaire en FCFA."
        ],
        format: "Analyse ancrée Afrique centrale"
      },
      {
        label: "Checklist souveraineté cloud (BOFU Iboga Process)",
        hook: "Héberger vos données clients hors du continent sans plan de réversibilité expose votre entreprise à deux risques : la facture en dollars et la non-conformité réglementaire. Voici comment auditer vos flux.",
        points: [
          "Cartographier où résident aujourd'hui vos bases clients, factures et historiques d'automatisations IA.",
          "Séparer les traitements sensibles (hébergement local ou souverain) des appels d'inférence légers et encadrés.",
          "Réservez votre Audit d'Opportunités IA gratuit de 30 minutes avec Iboga Lab (ibogalab.vercel.app/calendly-booking) pour optimiser vos coûts et votre souveraineté."
        ],
        format: "Post conversion BOFU avec appel à l'audit"
      }
    ],
    sources: [
      {
        title: "Nigeria and Togo Sign MoU to Develop Twin Data Parks",
        domain: "techafricanews.com",
        date: "30/11/2026",
        url: "https://techafricanews.com/2026/11/30/nigeria-togo-sign-mou-develop-twin-data-parks/"
      },
      {
        title: "Nigeria and Togo Sign MoU to Establish Cross-Border Twin Data Park",
        domain: "af.net",
        date: "28/11/2026",
        url: "https://af.net/realtime/nigeria-and-togo-sign-mou-to-establish-cross-border-twin-data-park/"
      },
      {
        title: "Lagos, Delta data centres target $1bn investment",
        domain: "punchng.com",
        date: "29/11/2026",
        url: "https://punchng.com/lagos-delta-data-centres-target-1bn-investment/?amp"
      },
      {
        title: "AFRIDATA partners Lagos Free Zone on proposed $1bn AI data centre",
        domain: "techcabal.com",
        date: "30/11/2026",
        url: "https://techcabal.com/2026/11/30/afridata-lagos-free-zone-1bn-data-centre/"
      },
      {
        title: "Nigeria, Togo sign pact for twin data parks to attract global operators",
        domain: "techcabal.com",
        date: "27/11/2026",
        url: "https://techcabal.com/2026/11/27/nigeria-togo-seek-data-park-investors/"
      },
      {
        title: "Savannaa Cloud launches Nigerian-owned public cloud platform with Naira billing and local infrastructure",
        domain: "techpoint.africa",
        date: "27/11/2026",
        url: "https://techpoint.africa/brandpress/savannaa-cloud-launches-nigerian-owned-public-cloud-platform-with-naira-billing-and-local-infrastructure/"
      }
    ]
  },
  {
    id: `idea_${sessionId}_02`,
    session_id: sessionId,
    type: 'content',
    account: 'jesse',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 5,
    title: "Answer Engine Optimization (AEO) : pourquoi jusqu'à 94 % des acheteurs B2B interrogent une IA avant de cliquer sur un site web (et comment les PME africaines doivent s'adapter)",
    bridge: "Jesse Ogoula / Le traducteur — Les études publiées le 26 novembre 2026 par Ahrefs et le Blog du Modérateur montrent un recul de 22 % à 24,4 % du taux de clics classique là où s'affichent les AI Overviews, tandis que HubSpot souligne la bascule des acheteurs B2B vers les moteurs de réponse (ChatGPT, Gemini, Perplexity). Traduction concrète : en Afrique francophone, être cité dans les réponses IA devient un avantage concurrentiel immense avec peu de concurrence structurée.",
    angles: [
      {
        label: "Le traducteur (Du SEO classique à la citation IA)",
        hook: "Les résumés d'IA dans Google font chuter les clics classiques de 24 % selon une étude publiée cette semaine. Pour une PME B2B, l'objectif n'est plus seulement d'être premier sur Google, mais d'être cité dans la réponse.",
        points: [
          "Mise à jour Ahrefs du 26 novembre 2026 : les AI Overviews réduisent le taux de clics organique moyen de 24,4 % en France (près de 22 % sur les requêtes informatives suivies).",
          "Google vient de documenter comment ses moteurs sélectionnent les sources via la décomposition de requêtes et la corroboration multi-sources.",
          "Les contenus génériques rédigés par IA sont ignorés : les modèles citent en priorité des données propres, des études de cas chiffrées et une entité claire."
        ],
        format: "Texte long pédagogique pour LinkedIn"
      },
      {
        label: "Le fondateur & stratège (Autorité et preuves de terrain)",
        hook: "En Afrique francophone, presque aucune PME ne structure encore son site et sa presse pour être recommandée par ChatGPT ou Gemini. Celui qui documente ses cas réels aujourd'hui prend trois ans d'avance.",
        points: [
          "Les moteurs de réponse privilégient les citations tierces (presse spécialisée, fiches vérifiées, retours d'expérience) plutôt que les plaquettes auto-promotionnelles.",
          "Pour capter des prospects B2B qualifiés, chaque service doit répondre clairement à : qui vous êtes, pour qui, avec quelles preuves locales.",
          "Les visiteurs venant d'une recommandation IA arrivent déjà pré-qualifiés et convertissent nettement plus vite."
        ],
        format: "Post prise de position dirigeant et marketing B2B"
      },
      {
        label: "Plan d'action AEO en 4 étapes pour PME",
        hook: "Comment rendre votre entreprise visible lorsque vos futurs clients demandent à une IA quel prestataire choisir dans votre pays ? Voici la méthode simple en 4 étapes.",
        points: [
          "Étape 1 : Uniformiser la description exacte de votre entreprise et de vos offres sur votre site, LinkedIn et les annuaires sectoriels.",
          "Étape 2 : Rédiger des pages répondant directement aux questions précises de vos clients dès les deux premières phrases.",
          "Étape 3 : Publier au moins un chiffre terrain ou cas documenté par mois et obtenir des mentions dans les médias locaux."
        ],
        format: "Carrousel pratique 5 slides à sauvegarder"
      }
    ],
    sources: [
      {
        title: "Depuis l'arrivée des AI Overviews, le taux de clics a reculé de 22 % en France",
        domain: "blogdumoderateur.com",
        date: "26/11/2026",
        url: "https://www.blogdumoderateur.com/depuis-arrivee-ai-overviews-taux-clics-recule-22-pourcent-france/"
      },
      {
        title: "AI Overviews Cut CTR by -24.4% in France (3 Month Update)",
        domain: "ahrefs.com",
        date: "26/11/2026",
        url: "https://ahrefs.com/blog/ai-overviews-ctr-france/"
      },
      {
        title: "AI search behavior: What it means for your marketing strategy in 2026",
        domain: "blog.hubspot.com",
        date: "10/11/2026",
        url: "https://blog.hubspot.com/marketing/ai-search-behavior"
      },
      {
        title: "State of AEO in 2026",
        domain: "offers.hubspot.com",
        date: "15/11/2026",
        url: "https://offers.hubspot.com/state-of-aeo"
      },
      {
        title: "AI Overviews : Google documente comment il choisit ses liens sources",
        domain: "leptidigital.fr",
        date: "27/11/2026",
        url: "https://www.leptidigital.fr/webmarketing/seo/ai-overviews-google-documente-choix-liens-sources-107656/"
      },
      {
        title: "How to adapt content for Google AI Overviews",
        domain: "searchengineland.com",
        date: "18/11/2026",
        url: "https://searchengineland.com/ai-overviews-content-adapt-502641"
      }
    ]
  },
  {
    id: `idea_${sessionId}_03`,
    session_id: sessionId,
    type: 'content',
    account: 'jesse',
    pillar: 'terrain-pme',
    pillar_label: 'Terrain & Croissance PME Africaines',
    funnel: 'TOFU',
    score: 5,
    title: "21 millions de dollars pour le fonds IA d'Enza Capital, 2,5 millions de Google.org pour Helium Health et 50 000 dollars pour Farmer Lifeline : les capitaux financent désormais l'IA de terrain en Afrique",
    bridge: "Jesse Ogoula / Le sceptique — Trois signaux financiers majeurs en novembre 2026 (premier closing de 21 M$ du AI Africa Fund d'Enza Capital sur 60 M$ visés, subvention de 2,5 M$ de Google.org à Helium Health pour réduire de 30 % la mortalité maternelle via HeliumMum dans 150 centres de santé, et prix de 50 000 $ de Smart Africa x FAO à Farmer Lifeline au Kenya) confirment que l'argent va vers l'IA utile, ancrée dans les secteurs vitaux.",
    angles: [
      {
        label: "Le sceptique (Fin des effets de mode, retour aux cas vitaux)",
        hook: "Pendant que certains lancent encore des clones d'assistants génériques sans clients, les vrais millions investis en Afrique en novembre 2026 vont vers la santé maternelle et la protection des récoltes.",
        points: [
          "Enza Capital boucle un premier closing de 21 millions de dollars (objectif 60 M$) pour son AI Africa Fund dédié aux entreprises IA natives ou augmentées.",
          "Helium Health décroche 2,5 millions de dollars de Google.org pour déployer HeliumMum dans 150 établissements de santé nigérians et accompagner 300 000 femmes.",
          "Au Kenya, Farmer Lifeline remporte 50 000 dollars (Smart Africa x FAO) avec des capteurs solaires qui alertent les agriculteurs par SMS en langues locales."
        ],
        format: "Post d'analyse écosystème percutant (LinkedIn + Facebook)"
      },
      {
        label: "Le fondateur & stratège (Santé & AgriTech comme leviers B2G/B2B)",
        hook: "Pourquoi ces trois financements de novembre 2026 doivent inspirer chaque porteur de projet technologique en Afrique centrale : l'IA financée résout un problème mesurable à faible friction.",
        points: [
          "Des tickets d'amorçage et de croissance (250 000 à 3 M$ chez Enza Capital) réservés aux solutions qui améliorent la marge ou le service dans l'agriculture, la santé et la finance.",
          "Point commun de Helium Health et Farmer Lifeline : intégration dans l'existant (dossiers médicaux, alertes SMS, énergie solaire) plutôt que technologie hors-sol.",
          "Leçon directe pour nos PME gabonaises : démontrer un impact chiffré avant de lever ou d'étendre un produit."
        ],
        format: "Décryptage stratégique pour fondateurs et décideurs"
      },
      {
        label: "Analyse comparative (Startups financées vs projets vitrines)",
        hook: "Ce qui sépare une startup africaine qui lève 2,5 millions de dollars d'un projet qui reste au stade de maquette : 3 critères vérifiés ce mois-ci.",
        points: [
          "Critère 1 : Une distribution déjà active sur le terrain (cliniques partenaires, réseaux d'agriculteurs ou administrations).",
          "Critère 2 : Un indicateur d'impact concret (ex. viser -30 % de mortalité maternelle hospitalière ou détecter tôt les ravageurs).",
          "Critère 3 : Une architecture sobre adaptée au réseau électrique, au mobile et aux langues locales."
        ],
        format: "Carrousel comparatif 5 slides"
      }
    ],
    sources: [
      {
        title: "Enza Capital reaches first close of AI Africa Fund at $21 million, targets $60 million to back AI-native companies across Africa",
        domain: "african-startups.com",
        date: "13/11/2026",
        url: "https://african-startups.com/news/funding/enza-capital-reaches-first-close-of-ai-africa-fund-at-21-million-targets-60-million-to-back-ai-native-companies-across-africa/"
      },
      {
        title: "Pan-African VC firm Enza Capital reaches $21m first close of AI Africa Fund",
        domain: "disruptafrica.com",
        date: "13/11/2026",
        url: "https://disruptafrica.com/2026/11/13/pan-african-vc-firm-enza-capital-reaches-21m-first-close-of-ai-africa-fund/"
      },
      {
        title: "Enza Capital's AI Africa Fund Hits $21M First Close",
        domain: "fundmomentum.vc",
        date: "12/11/2026",
        url: "https://fundmomentum.vc/blog/enza-capital-ai-africa-fund-21m-first-close-2026"
      },
      {
        title: "Nigeria's Helium Health gets $2.5m Google.org grant to deploy AI in maternal healthcare",
        domain: "disruptafrica.com",
        date: "06/11/2026",
        url: "https://disruptafrica.com/2026/11/06/nigerias-helium-health-gets-2-5m-google-org-grant-to-deploy-ai-in-maternal-healthcare/"
      },
      {
        title: "Kenyan startup Farmer Lifeline Technologies wins the third edition of the Innovate Africa Challenge, securing USD 50,000 to deploy its AI-powered solution",
        domain: "smartafrica.org",
        date: "13/11/2026",
        url: "https://smartafrica.org/kenyan-startup-farmer-lifeline-technologies-wins-the-third-edition-of-the-innovate-africa-challenge-securing-usd-50000-to-deploy-its-ai-powered-solution/"
      },
      {
        title: "Kenya's Farmerlifeline Wins $50,000 Smart Africa AI Farming Grant",
        domain: "af.net",
        date: "13/11/2026",
        url: "https://af.net/realtime/kenyas-farmerlifeline-wins-50000-smart-africa-ai-farming-grant/"
      }
    ]
  },
  {
    id: `idea_${sessionId}_04`,
    session_id: sessionId,
    type: 'content',
    account: 'iboga',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'BOFU',
    score: 5,
    title: "LangSmith Tool Gateway (série C de 300 M$), agents durables Mistral Studio et traçabilité OpenTelemetry sur n8n : l'ère des automatisations opaques est révolue",
    bridge: "Iboga Lab / Iboga Process — Entre le lancement de LangSmith Tool Gateway le 19 novembre (passerelle centralisant identités et permissions d'outils après une série C de 300 M$), les Managed Agents durables de Mistral Studio, le playbook d'audit OpenTelemetry de n8n (24 nov.) et le guide ANSSI sur l'IA agentique, les standards de production convergent vers le modèle Iboga Process : 80 % déterministe, 20 % IA contextuelle sous journaux d'audit. Pont BOFU vers l'Audit d'Opportunités IA Gratuit.",
    angles: [
      {
        label: "Le Builder IA (Architecture gouvernée & traçable)",
        hook: "Brancher un agent IA directement sur votre CRM ou votre facturation sans passerelle de permissions ni journal de traçabilité est devenu indéfendable en novembre 2026.",
        points: [
          "Lancement du LangSmith Tool Gateway (19 novembre 2026) pour centraliser les identités, les politiques de refus et l'approbation humaine devant les serveurs MCP.",
          "Guide de production n8n (24 novembre) : combiner logique métier déterministe et journalisation OpenTelemetry pour reconstruire chaque décision d'agent.",
          "Mistral Studio introduit les agents durables capables de survivre aux pannes et d'être hébergés sur infrastructure dédiée ou souveraine."
        ],
        format: "Carrousel architecture B2B (Iboga Process)"
      },
      {
        label: "Le juriste (Responsabilité, OWASP Agentic & cadrage ANSSI)",
        hook: "Si un agent autonome modifie une facture ou envoie un mauvais contrat à un client, qui est responsable ? Le guide ANSSI et les nouveaux standards d'audit répondent clairement.",
        points: [
          "Principe du moindre privilège : donner à l'agent une identité distincte et des jetons temporaires plutôt qu'un accès administrateur complet.",
          "Traiter tout document ou e-mail entrant comme une donnée potentiellement manipulable et exiger une validation humaine sur toute action irréversible.",
          "Conserver un historique infalsifiable des appels d'outils pour répondre aux audits internes et réglementaires."
        ],
        format: "Post conformité et gouvernance pour dirigeants"
      },
      {
        label: "Pont Audit sécurité et gouvernance Iboga Process",
        hook: "Chez Iboga Lab, 80 % de nos automatisations reposent sur des règles déterministes strictes et 20 % seulement sur l'IA contextuelle. Voici pourquoi nos clients évitent les mauvaises surprises.",
        points: [
          "Réduction drastique des coûts d'API et des erreurs grâce au routage déterministe (SQL, conditions strictes, webhooks vérifiés).",
          "Points de contrôle humains obligatoires avant tout virement, envoi massif ou modification de base client.",
          "Réservez votre Audit d'Opportunités IA gratuit de 30 minutes (ibogalab.vercel.app/calendly-booking) pour sécuriser vos workflows."
        ],
        format: "Post BOFU conversion étude d'architecture"
      }
    ],
    sources: [
      {
        title: "LangSmith Tool Gateway: Secure, governed tool use for agents",
        domain: "langchain.com",
        date: "19/11/2026",
        url: "https://www.langchain.com/blog/langsmith-tool-gateway"
      },
      {
        title: "LangChain Launches LangSmith Tool Gateway to Govern Agent Tool Calls",
        domain: "unite.ai",
        date: "19/11/2026",
        url: "https://www.unite.ai/langchain-launches-langsmith-tool-gateway-to-govern-agent-tool-calls/"
      },
      {
        title: "LangChain Raises $300 Million at $3 Billion Valuation",
        domain: "trendingtopics.eu",
        date: "14/11/2026",
        url: "https://www.trendingtopics.eu/langchain-series-c-300-million-dollars/"
      },
      {
        title: "Production AI Playbook: Audit & trace for AI agents",
        domain: "blog.n8n.io",
        date: "24/11/2026",
        url: "https://blog.n8n.io/production-ai-playbook-audit-trace-for-ai-agents/"
      },
      {
        title: "Managed Agents | Mistral Studio",
        domain: "docs.mistral.ai",
        date: "05/11/2026",
        url: "https://docs.mistral.ai/fr/studio/agents"
      },
      {
        title: "Sécuriser un système IA agentique",
        domain: "messervices.cyber.gouv.fr",
        date: "15/11/2026",
        url: "https://messervices.cyber.gouv.fr/guides/essentiels-ia-agentique"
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
    score: 4,
    title: "D-CLIC IA, FrancoTech 2026 et parcours OIF contre les manipulations informationnelles : comment former nos cadres et jeunes francophones à maîtriser l'IA sans la subir",
    bridge: "Jesse Ogoula / Le formateur & éducateur — Entre la nouvelle cohorte en ligne OIF D-CLIC lancée en novembre sur l'IA appliquée (santé, agriculture, éducation, communication), le parcours OIF/IFEF/CLEMI/Viginum sur l'IA et les manipulations de l'information, FrancoTech 2026 (14–16 nov.) et la Conférence PP-26 de l'UIT (30 nov.), la Francophonie passe à la montée en compétences opérationnelle. Lien direct avec mes +300 apprenants formés (OIF D-CLIC, Simplon, École 241) et l'offre Iboga Learn.",
    angles: [
      {
        label: "Le formateur & éducateur (Retour terrain +300 apprenants formés)",
        hook: "Plus de 300 apprenants formés avec OIF D-CLIC, Simplon, École 241 et Iboga Learn m'ont appris une vérité simple : l'obstacle numéro un n'est pas l'accès aux outils d'IA, c'est la méthode de travail.",
        points: [
          "Lancement en novembre 2026 de la session D-CLIC de l'OIF dédiée aux usages concrets de l'IA en santé, agriculture, éducation et communication.",
          "À FrancoTech 2026 (14–16 nov.) et à la PP-26 de l'UIT (30 nov.), la souveraineté francophone et l'interopérabilité des compétences reviennent au premier plan.",
          "Sans encadrement structuré (comme notre méthode PIQPACC), les apprenants et salariés restent cantonnés à des questions superficielles."
        ],
        format: "Post pédagogique et retour d'expérience formation"
      },
      {
        label: "Le juriste (Intégrité de l'information et souveraineté francophone)",
        hook: "Former à produire du contenu avec l'IA ne suffit plus : il faut aussi former vos équipes à détecter les falsifications et les manipulations informationnelles.",
        points: [
          "L'OIF, l'IFEF, le CLEMI et Viginum déploient un parcours dédié « Intelligence artificielle et manipulations de l'information » pour outiller les acteurs francophones.",
          "Pour les entreprises et institutions, un faux audio ou faux document financier validé trop vite coûte cher.",
          "Instaurer des réflexes simples de double vérification des sources avant toute diffusion interne ou externe."
        ],
        format: "Décryptage sensibilisation managers et formateurs"
      },
      {
        label: "Guide d'acculturation d'équipe (Iboga Learn & PIQPACC)",
        hook: "Pourquoi offrir une licence d'IA à vos collaborateurs sans atelier pratique revient à acheter des ordinateurs sans former aux logiciels de gestion : voici la feuille de route en 3 ateliers.",
        points: [
          "Atelier 1 : Cartographier les tâches chronophages réelles de chaque service (RH, finance, commercial, opérations).",
          "Atelier 2 : Appliquer le système PIQPACC pour transformer des demandes floues en consignes fiables et reproductibles.",
          "Atelier 3 : Mesurer les heures gagnées après 15 jours avec Iboga Learn pour ancrer les habitudes."
        ],
        format: "Carrousel méthode formation entreprise (Iboga Learn)"
      }
    ],
    sources: [
      {
        title: "Formation en ligne : Intelligence artificielle et manipulations de l'information",
        domain: "francophonie.org",
        date: "15/11/2026",
        url: "https://www.francophonie.org/formation-en-ligne-intelligence-artificielle-et-manipulations-de-linformation-8752"
      },
      {
        title: "L'OIF propose une formation en intelligence artificielle (D-CLIC)",
        domain: "francophonievanuatu.com",
        date: "22/10/2026",
        url: "https://www.francophonievanuatu.com/post/l-oif-propose-une-formation-en-intelligence-artificielle"
      },
      {
        title: "FrancoTech 2026 : l'intelligence artificielle au cœur des premiers échanges",
        domain: "angkorinfo.com",
        date: "15/11/2026",
        url: "https://angkorinfo.com/article/francotech-2026-lintelligence-artificielle-au-coeur-des-premiers-echanges"
      },
      {
        title: "Manuel officiel FrancoTech 2026 — Une communauté francophone, un avenir numérique",
        domain: "francotech.gov.kh",
        date: "14/11/2026",
        url: "https://francotech.gov.kh/uploads/20260909_Franco_Tech_Manual_2026_FR_Final_244c75174d.pdf"
      },
      {
        title: "PP-26 de l'UIT : Consensus sur l'IA, la résilience numérique et les communications",
        domain: "digitalbusiness.africa",
        date: "30/11/2026",
        url: "https://www.digitalbusiness.africa/pp-26-de-l-uit-consensus-sur-lia-la-resilience-numerique-et-les-communications-lunaires/"
      }
    ]
  },
  {
    id: `idea_${sessionId}_06`,
    session_id: sessionId,
    type: 'content',
    account: 'iboga',
    pillar: 'ia-appliquee',
    pillar_label: 'IA Appliquée pour Dirigeants',
    funnel: 'MOFU',
    score: 4,
    title: "Fatigue des chatbots en entreprise : pourquoi enfermer un processus métier dans une boîte de discussion renvoie vos équipes sur Excel (et l'essor des interfaces invisibles)",
    bridge: "Iboga Lab / Le testeur (Sujet exploratoire Design & UX) — Les analyses UX d'octobre-novembre 2026 montrent que la multiplication des fenêtres de chat génériques épuise les équipes et provoque un retour aux tableurs manuels, pendant que Zapier intègre directement « AI by Zapier » comme brique native dans les flux et que les interfaces adaptatives (Generative UI) remplacent les boîtes de dialogue vides. Pont naturel vers Iboga Dev et Iboga Process.",
    angles: [
      {
        label: "Le testeur (Sujet exploratoire Design & UX)",
        hook: "Ajouter une bulle de discussion en bas à droite d'un logiciel interne ne suffit pas à en faire un outil intelligent : vos salariés sont fatigués de rédiger des prompts toute la journée.",
        points: [
          "Le syndrome de la page blanche : demander « Comment puis-je vous aider ? » oblige l'employé à deviner quoi écrire au lieu d'agir en un clic.",
          "La fatigue d'approbation : devoir relire quatre paragraphes de texte généré pour valider une simple mise à jour de dossier ralentit le travail réel.",
          "L'essor des interfaces adaptatives et silencieuses (Generative UI) qui affichent directement le bon tableau, bouton ou formulaire au moment utile."
        ],
        format: "Post d'analyse UX & Product appliquée aux PME"
      },
      {
        label: "Le Builder IA (Du chatbot isolé au flux intégré)",
        hook: "Pourquoi Zapier vient de fusionner ses agents autonomes directement dans l'éditeur de workflows (« AI by Zapier ») : les entreprises veulent des résultats dans leurs outils, pas un nième onglet de chat.",
        points: [
          "Évolution de novembre 2026 : les étapes d'IA s'insèrent désormais entre un filtre classique et une mise à jour CRM avec facturation unifiée.",
          "La meilleure IA en entreprise est souvent invisible : elle pré-remplit une fiche, classe une pièce jointe ou signale une anomalie sans conversation superflue.",
          "Chez Iboga Dev et Iboga Process, nous concevons des interfaces métier sobres où l'humain garde le bouton de validation finale."
        ],
        format: "Décryptage produit et architecture (Iboga Lab)"
      },
      {
        label: "Carrousel 3 principes d'ergonomie IA pour PME (Iboga Dev)",
        hook: "Si vos équipes désertent l'outil d'IA que vous avez payé pour revenir sur leurs fichiers Excel habituels, le problème vient souvent de l'interface. Voici 3 règles pour y remédier.",
        points: [
          "Règle 1 : Remplacer les champs de texte libres par des déclencheurs liés à vos événements métier (réception d'un devis, clôture d'un ticket).",
          "Règle 2 : Restituer des cartes structurées (montant, statut, bouton Valider/Corriger) plutôt que de longs pavés de texte.",
          "Règle 3 : Garder l'interface familière pour ne pas briser les repères quotidiens de vos collaborateurs."
        ],
        format: "Carrousel UX pratique 5 slides (Iboga Dev)"
      }
    ],
    sources: [
      {
        title: "Zapier AI Agents in 2026: What Changed With AI by Zapier",
        domain: "goodpeopletech.com",
        date: "15/11/2026",
        url: "https://goodpeopletech.com/zapier-ai-agents-small-business/"
      },
      {
        title: "Generative UI & Adaptive SaaS Interfaces in 2026",
        domain: "mvaindia.com",
        date: "24/10/2026",
        url: "https://mvaindia.com/blog/generative-ui-adaptive-interfaces-saas-design.php"
      },
      {
        title: "When AI Becomes the User: How UI/UX Is Changing in 2026",
        domain: "dev.to",
        date: "09/10/2026",
        url: "https://dev.to/tech_tales_daa8a7eab515b3/when-ai-becomes-the-user-how-uiux-is-changing-in-2026-51ol"
      },
      {
        title: "Generative UI Is Here: Why 2026 Is the Year Interfaces Become Adaptive",
        domain: "orizon.co",
        date: "15/11/2026",
        url: "https://www.orizon.co/blog/generative-ui-is-here-why-2026-is-the-year-interfaces-become-adaptive"
      },
      {
        title: "Enterprise UX Design Trends & Patterns for Leading Brands",
        domain: "g-co.agency",
        date: "10/11/2026",
        url: "https://www.g-co.agency/insights/enterprise-ux-design-trends-patterns-for-leading-brands"
      },
      {
        title: "How AI Is Transforming UI/UX Design in 2026",
        domain: "praxiaskill.com",
        date: "12/11/2026",
        url: "https://praxiaskill.com/blog/how-ai-is-transforming-uiux-design-in-2026"
      }
    ]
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
    title: "Radiologie assistée par IA, leadership féminin aux DigiWomen Awards et cybersécurité à Libreville : ce que révèle l'appropriation concrète du numérique au Gabon",
    bridge: "Jesse Ogoula / L'habitant — En novembre 2026 au Gabon, l'IA et le numérique sortent des discours généraux pour entrer dans les métiers concrets : les 4es Journées de la Société Gabonaise de Radiologie (6–8 nov.) dédiées à l'imagerie médicale à l'ère de l'IA, la nomination de Jerisca Grâce Ntsame Nang aux DigiWomen Awards 2026, et les 400 acteurs réunis au Forum Cybersécurité de l'ANINF (27 nov.).",
    angles: [
      {
        label: "L'habitant (Observation directe à Libreville et Port-Gentil)",
        hook: "Trois signaux passés presque inaperçus au Gabon ce mois de novembre racontent pourtant mieux notre virage numérique que n'importe quel grand discours.",
        points: [
          "Les médecins radiologues gabonais ont consacré leurs 4es Journées scientifiques (6–8 nov. à Libreville) à l'assistance au diagnostic médical par IA tout en posant la question des équipements.",
          "La Gabonaise Jerisca Grâce Ntsame Nang est nommée aux DigiWomen Awards 2026 dans la catégorie meilleure stratège digitale d'Afrique.",
          "Près de 400 professionnels ont rempli le Forum Cybersécurité de l'ANINF le 27 novembre pour parler souveraineté et confiance numérique."
        ],
        format: "Post storytelling et observation terrain (LinkedIn + Facebook)"
      },
      {
        label: "Le formateur & éducateur (Combler le déficit d'équipements et de compétences)",
        hook: "Quand des radiologues à Libreville débattent de l'IA comme outil d'aide au diagnostic, le message pour les formateurs est clair : tous les métiers auront besoin de compétences numériques hybrides.",
        points: [
          "L'adoption de l'IA ne concerne plus seulement les développeurs : santé, droit, gestion et stratégie digitale sont déjà en première ligne.",
          "Les spécialistes présents aux journées de la SGR rappellent qu'outil moderne rime avec renforcement des ressources humaines qualifiées.",
          "Rôle clé des programmes locaux et des mentors pour transformer l'intérêt croissant en maîtrise métier solide."
        ],
        format: "Réflexion terrain orientée talents et métiers"
      },
      {
        label: "Post incarné Parcours & Terrain",
        hook: "À Libreville comme à Port-Gentil, j'observe un basculement net en cette fin 2026 : nos professionnels ne demandent plus si le numérique va changer leur secteur, ils cherchent qui sait l'intégrer proprement.",
        points: [
          "De la médecine (imagerie assistée) au conseil stratégique féminin récompensé à l'échelle continentale, l'expertise locale prend sa place.",
          "L'enjeu pour 2027 : relier ces initiatives individuelles et sectorielles à des standards solides d'exécution et de sécurité.",
          "Continuer à documenter et former sur le terrain plutôt que de commenter depuis les tribunes."
        ],
        format: "Texte direct et incarné pour engagement TOFU"
      }
    ],
    sources: [
      {
        title: "Radiologie : l'IA et l'interventionnel au cœur des ambitions médicales au Gabon",
        domain: "gabonmediatime.com",
        date: "10/11/2026",
        url: "https://gabonmediatime.com/radiologie-lia-et-linterventionnel-au-coeur-des-ambitions-medicales-au-gabon/"
      },
      {
        title: "Radiologie uro-génitale : l'imagerie à l'ère de l'IA",
        domain: "union.sonapresse.com",
        date: "10/11/2026",
        url: "https://www.union.sonapresse.com/fr/radiologie-uro-genitale-limagerie-lere-de-lia"
      },
      {
        title: "Radiologie : l'intelligence artificielle et les techniques interventionnelles au cœur de la modernisation du secteur au Gabon",
        domain: "gabonreview.com",
        date: "10/11/2026",
        url: "https://www.gabonreview.com/radiologie-lintelligence-artificielle-et-les-techniques-interventionnelles-au-coeur-de-la-modernisation-du-secteur-au-gabon/"
      },
      {
        title: "DIWA 2026 : la Gabonaise Jerisca Ntsame Nang en course pour le titre de meilleure stratège digitale d'Afrique",
        domain: "gabonmediatime.com",
        date: "20/11/2026",
        url: "https://gabonmediatime.com/diwa-2026-la-gabonaise-jerisca-ntsame-nang-en-course-pour-le-titre-de-meilleure-stratege-digitale-dafrique/"
      },
      {
        title: "Forum cybersécurité Gabon 2026 : à l'Aninf, le pari de la souveraineté numérique",
        domain: "gabonreview.com",
        date: "27/11/2026",
        url: "https://www.gabonreview.com/forum-cybersecurite-gabon-2026-a-laninf-le-pari-de-la-souverainete-numerique/"
      }
    ]
  }
];

async function insertNewVeille() {
  console.log(`Insertion de la session ${sessionId}...`);

  await supabase.from('ideas').delete().eq('session_id', sessionId);
  await supabase.from('sessions').delete().eq('id', sessionId);

  const { error: sessionError } = await supabase.from('sessions').insert(sessionData);
  if (sessionError) {
    console.error('Erreur insertion session:', sessionError);
    process.exit(1);
  }
  console.log('Session insérée avec succès !');

  const { error: ideasError } = await supabase.from('ideas').insert(ideasData);
  if (ideasError) {
    console.error('Erreur insertion idées:', ideasError);
    process.exit(1);
  }
  console.log(`${ideasData.length} idées insérées avec succès !`);
}

if (process.argv[1] && process.argv[1].endsWith('addSession20261130.js')) {
  insertNewVeille();
}
