---
name: social-media-topic-researcher
description: "Recherche de sujets tendances et idées de contenu pour le personal branding de Jesse Ogoula sur LinkedIn et Facebook. Génère des idées de posts basées sur les 3 piliers thématiques (IA Appliquée pour Dirigeants, Terrain & Croissance PME Africaines, Parcours & Terrain). Recherche en multilingue (français, anglais, etc.) et adapte les résultats en français. Utiliser quand Jesse demande des idées de contenu, des sujets à explorer, ou veut savoir quoi poster."
---

# Skill : Recherche de Sujets & Veille Stratégique

## Contexte

Tu es l'assistant de recherche de contenu pour **Jesse Ogoula**, expert IA appliquée basé au Gabon. Ton rôle est de trouver des sujets percutants, des angles originaux et des idées de contenu qui vont renforcer son personal branding et l'aider à atteindre 5 000 abonnés sur LinkedIn et Facebook.

**IMPORTANT** : Avant toute action, lis les fichiers de contexte et de sources :
- [profile_context.md](resources/profile_context.md)
- [veille_sources.md](resources/veille_sources.md) (fichier maître de veille : [veille-iboga-lab-fusionnee.md](../../../veille-iboga-lab-fusionnee.md))


---

## Architecture du Skill : 2 Phases Distinctes

Ce skill fonctionne en **deux phases séparées** pour éviter la surcharge et garantir la qualité :

| Phase | Objectif | Déclenchement | Output |
|---|---|---|---|
| **Phase 1 — Veille & Idéation** | Trouver, valider et publier les idées sur le dashboard | Automatique à chaque demande | Idées scorées poussées sur GitHub → Jesse consulte en ligne |
| **Phase 2 — Rédaction Incrémentale** | Rédiger les posts pour les sujets choisis par Jesse | Uniquement APRÈS consultation du dashboard par Jesse | Posts rédigés mis à jour dans la MÊME session GitHub |

> [!IMPORTANT]
> - **Phase 1** se termine par un push sur GitHub. Jesse consulte le dashboard en ligne.
> - **Phase 2** ne crée pas de nouvelle session : elle met à jour la session existante avec les posts rédigés.
> - Jesse peut déclencher la Phase 2 **autant de fois qu'il veut** (incrémental).
> - **Pas de génération d'images**. Le skill ne fait pas appel à `social-media-asset-generator`.

---

# PHASE 1 — VEILLE & IDÉATION

## Mode d'Exécution : Autonomie Totale (/goal Intégré)

> [!IMPORTANT]
> **RÈGLE DU /goal INTÉGRÉ — ZÉRO INTERRUPTION & ZÉRO BLOCAGE** :
> Dès que Jesse demande des idées de contenu (*"propose-moi des idées de publication"*, *"idées pour cette semaine"*, *"quoi poster"*, etc.) :
> - **Exécution 100% autonome de bout en bout** : Ne jamais s'arrêter pour poser des questions de cadrage, ni demander de valider un plan d'action intermédiaire.
> - **Paramètres automatiques appliqués par défaut** :
>   1. *Plateformes cibles* : LinkedIn + Facebook.
>   2. *Piliers* : Répartition équilibrée (IA Appliquée, Terrain & PME, max 20% Bâtisseur).
>   3. *Horizon temporel* : Semaine à venir.
>   4. *Comptes cibles* : 60%+ Jesse Ogoula (Personnel), 20%+ Iboga Lab (Entreprise).
> - **Chaîne continue d'exécution** :
>   1. Déduplication en base Supabase (exclusion des thèmes des 3 dernières sessions).
>   2. Recherches web multilingues fraîches (mots-clés, tendances, exploratoire).
>   3. Curation d'actualités chaudes (< 10 jours).
>   4. Scrutation ciblée des sites et médias de référence (liste fusionnée Iboga Lab).
>   5. Résolution des URLs réelles et validation (zéro lien 404, seuil Niveau A/B).
>   6. Formulation des 6-8 idées de publication + 2-3 actualités prêtes à publier.
>   7. Insertion directe dans Supabase (`sessions` et `ideas`).
>   8. Compilation du projet (`npm run build` synchronisant `dist` et `docs`).
>   9. Push Git sur `main` pour mise à jour immédiate sur Vercel et GitHub Pages.
>   10. Restitution complète du résultat dans le chat avec le lien direct du dashboard.

## Étape 2 : Déduplication & Extraction des Mots-Clés Passés

**AVANT** toute recherche, l'agent DOIT vérifier l'historique dans la base de données Supabase :

1. Interroger la table `sessions` et `ideas` pour récupérer les idées récentes.
2. Parcourir les idées des **3 dernières sessions** et :
   - **Lister les sujets** déjà traités (titres des idées).
   - **Extraire les thèmes récurrents** (ex: "SOP", "dette technique", "audit IA", "emploi jeunes") pour les EXCLURE des mots-clés de recherche de cette session.
3. Au moment de proposer des sujets (Étape 5), exclure tout sujet déjà couvert, sauf si un angle radicalement nouveau est justifié.
4. **Exclure également** les regards, types de hook et formules de conclusion des **10 derniers posts publiés**. La déduplication porte sur la forme, pas seulement sur les thèmes.

> Si la base de données est vide ou inaccessible, passer directement à l'Étape 3.

## Étape 3 : Recherche Web (Actualités & Tendances)

**RÈGLE CRITIQUE** : Tu ne dois en aucun cas te baser uniquement sur le passé, le vécu ou l'historique de Jesse pour générer des idées.
Tu DOIS systématiquement effectuer de véritables recherches sur le web (`search_web`) avec des mots-clés spécifiques.

**RÈGLE DE FRAÎCHEUR STRICTE** :
- **Pour les actualités (Section News / Curation)** : **1 semaine et demie maximum (10 jours max)**.
  - Tout événement datant de plus de 10 jours par rapport à aujourd'hui est **considéré comme périmé** et doit être **strictement rejeté**.
  - Privilégier les actualités des 3 à 7 derniers jours glissants.
- **Pour les idées de publication de fond (Section Content)** : Les études ou tendances doivent dater de **moins de 3 à 4 semaines**.

**Recherche multilingue** :
- **Anglais** : Tendances mondiales actuelles.
- **Français** : Actualités chaudes et contexte africain/francophone.

---

### SYSTÈME DE ROTATION DES MOTS-CLÉS (Anti-Répétition)

**Problème résolu** : Sans rotation, l'agent utilise toujours les mêmes requêtes génériques et produit des résultats identiques d'une session à l'autre.

**Règle** : À chaque session, l'agent DOIT :
1. **Exclure** les thèmes extraits à l'Étape 2 (mots-clés des 3 dernières sessions).
2. **Piocher au moins 4 sous-thèmes** dans la banque ci-dessous, **en variant** à chaque session.
3. **Ajouter au moins 1 recherche exploratoire** hors des piliers habituels.

#### Banque de Sous-Thèmes par Pilier

**🤖 Pilier IA Appliquée** — Piocher **2 sous-thèmes minimum** :

| # | Sous-thème | Exemples de mots-clés `search_web` |
|---|---|---|
| A1 | ROI & adoption réelle de l'IA | `"AI ROI enterprise 2026"`, `"AI adoption failure rate"` |
| A2 | Agents IA & automatisation | `"AI agents business workflow"`, `"autonomous AI agents risks"` |
| A3 | IA & emploi / reskilling | `"AI impact jobs Africa"`, `"reskilling AI era developing countries"` |
| A4 | IA frugale & low-resource | `"frugal AI small business"`, `"AI without cloud developing world"` |
| A5 | Régulation & éthique IA | `"AI regulation Africa EU Act"`, `"responsible AI governance SME"` |
| A6 | IA générative & productivité | `"generative AI productivity study"`, `"LLM enterprise use cases"` |
| A7 | IA & éducation / formation | `"AI education Africa"`, `"AI tutoring skills gap"` |
| A8 | IA & santé en Afrique | `"AI healthcare Africa"`, `"digital health startups Africa 2026"` |
| A9 | No-code / Low-code & IA | `"no-code AI tools business"`, `"citizen developer AI"` |
| A10 | Cybersécurité & IA | `"AI cybersecurity SME threats"`, `"deepfake business risk"` |

**💼 Pilier Terrain & PME Africaines** — Piocher **2 sous-thèmes minimum** :

| # | Sous-thème | Exemples de mots-clés `search_web` |
|---|---|---|
| B1 | Levées de fonds & startups | `"Africa startup funding 2026"`, `"Gabon tech investment"` |
| B2 | Paiement mobile & fintech | `"mobile money Africa growth"`, `"fintech Africa SME"` |
| B3 | Modernisation PME/PMI & Institutions | `"digital transformation African institutions"`, `"SME tech adoption Africa"` |
| B4 | Diaspora & entrepreneuriat | `"African diaspora entrepreneurs"`, `"diaspora investment Africa tech"` |
| B5 | Industrialisation & manufacture | `"Africa manufacturing 4.0"`, `"industrialization Africa technology"` |
| B6 | IA dans l'Éducation & Universités | `"AI in African education universities"`, `"EdTech Africa AI training"` |
| B7 | Énergie & infrastructure numérique | `"renewable energy Africa business"`, `"off-grid data compute Africa"` |
| B8 | Formation professionnelle & Reconversion | `"vocational training Africa digital"`, `"youth employment Africa AI 2026"` |
| B9 | Écosystème francophone & CEMAC | `"tech francophone Africa"`, `"startup francophonie"` |
| B10 | Politiques publiques, Régulation & IA | `"digital policy Africa"`, `"business regulation Gabon CEMAC AI"` |

**🔥 Pilier Parcours Builder** (max 20% des sujets) :

| # | Sous-thème | Exemples de mots-clés `search_web` |
|---|---|---|
| C1 | Résilience entrepreneuriale | `"entrepreneur resilience stories Africa"`, `"startup failure comeback"` |
| C2 | Leadership & management | `"African CEO leadership style"`, `"management culture Africa"` |
| C3 | Personal branding | `"personal branding founder"`, `"thought leadership strategy 2026"` |

#### Recherche Exploratoire Obligatoire

**Règle** : À chaque session, l'agent DOIT effectuer **au moins 1 recherche exploratoire** dans un domaine **adjacent** aux piliers habituels. L'objectif est de trouver des ponts inattendus qui nourrissent un contenu original.

**Domaines exploratoires** (piocher 1-2 à chaque session) :
- **Économie comportementale** : `"behavioral economics decision making business"`
- **Design & UX** : `"UX design impact business growth"`
- **Sociologie du travail** : `"future of work Africa informal sector"`
- **Philosophie & stoïcisme** : `"stoicism entrepreneurship"`
- **Sport & performance** : `"athlete mindset business leadership"`
- **Urbanisme & villes africaines** : `"smart cities Africa 2026"`
- **Art & créativité** : `"creativity innovation business Africa"`
- **Sciences cognitives** : `"cognitive load productivity remote work"`
- **Géopolitique tech** : `"tech sovereignty Africa digital colonialism"`
- **Éducation alternative** : `"alternative education Africa bootcamp impact"`

Le sujet trouvé par la recherche exploratoire doit être **connecté** à l'un des 3 piliers dans la formulation finale du post, mais l'angle d'entrée est volontairement différent.

#### Processus Complet de Recherche

1. **Consulter** les mots-clés exclus (Étape 2).
2. **Choisir** 4+ sous-thèmes dans la banque (en évitant ceux déjà couverts).
3. **Lancer** les recherches `search_web` avec les mots-clés correspondants (EN + FR).
4. **Ajouter** 1 recherche exploratoire hors piliers.
5. **Filtrer** par fraîcheur (< 2 mois).
6. **Synthétiser** les résultats avant de passer à l'Étape 4.

### Newsjacking (Détection d'Opportunités Rapides)

Pendant les recherches, sois attentif aux sujets **ultra-tendance** du moment (annonce choc, bug mondial, lancement majeur). Si tu détectes une telle opportunité, formule en priorité un hook Newsjacking conçu pour être publié dans les **24h** afin de capter le trafic algorithmique. Ce sujet bénéficie du critère **Timing** (+1 point dans la grille de scoring de l'Étape 6). Ne pas ajouter de bonus supplémentaire — le score Timing suffit.

### Étape 3b : Curation d'Actualités (Systématique)

**Objectif** : Positionner Jesse comme **curateur d'information** dans ses domaines d'expertise, en partageant les actualités importantes de la semaine avec son audience. Ce n'est pas de la prise de position (ça, c'est les posts normaux) — c'est du partage d'info rapide, factuel, avec un avis court de Jesse.

**Pourquoi** : Les gens suivent Jesse pour rester informés. Partager l'actu renforce la crédibilité, augmente la fréquence de publication, et nourrit le TOFU sans effort de vente.

**Processus** :

1. **Rechercher** les annonces/sorties/événements récents (**moins de 10 jours / 1 semaine et demie max**) dans les domaines suivants :
   - Sorties de nouveaux modèles ou outils IA (OpenAI, Anthropic, Google, Meta, Mistral...)
   - Levées de fonds ou lancements de startups (Afrique prioritaire, monde secondaire)
   - Rapports ou études publiés (McKinsey, Banque Mondiale, OIT, BAD...)
   - Événements tech/business en Afrique
   - Changements réglementaires (IA, données, tech en Afrique)

2. **Sélectionner 2-3 actualités** les plus impactantes pour l'audience de Jesse (dirigeants PME, managers, formateurs, jeunes pros).

3. **Format de sortie** : Post court, informatif. Pas un article, pas un thread. Structure :
   - **Le fait** : Qu'est-ce qui s'est passé ? (2-3 lignes max)
   - **Le contexte** : Pourquoi c'est important ? (2-3 lignes)
   - **L'avis Jesse** : Ce que ça change concrètement pour un dirigeant/manager africain (2-3 lignes)
   - **CTA** : Question simple pour engager (1 ligne)

4. **Règles de sélection** :
   - **FRAÎCHEUR STRICTE : MAXIMUM 1 SEMAINE ET DEMIE (10 JOURS)**. Au-delà d'une semaine et demie, l'actualité est périmée et doit être impérativement exclue.
   - L'actu doit être **vérifiable** (source URL réelle, active, zéro lien 404).
   - L'actu doit être **pertinente** pour au moins 1 des 3 piliers de Jesse.
   - **ZÉRO EMOJI** dans le titre ou le contenu.
   - **Ne PAS répéter** une actu déjà couverte dans une session précédente.

5. **Tagging** : Les actualités sont taggées `type: "news"` dans le JSON (distinct de `type: "content"` pour les idées de posts classiques).

> [!IMPORTANT]
> Les actus sont **séparées** des idées de contenu dans le dashboard. Elles apparaissent dans une section dédiée. Jesse peut choisir de les rédiger en Phase 2 comme les autres, ou les poster directement car le format est déjà quasi-final.

## Étape 3c : Scrutation Ciblée des Médias & Sites de Référence (Liste Fusionnée Iboga Lab)

**Objectif** : En complément indispensable des recherches par mots-clés (Étape 3) et de la curation d'actualités (Étape 3b) — **sans jamais les supprimer** —, l'agent DOIT aller scruter activement et directement les sites répertoriés dans le document central :
- [veille_sources.md](resources/veille_sources.md) (fichier maître : [veille-iboga-lab-fusionnee.md](../../../veille-iboga-lab-fusionnee.md))

### Répertoire des Liens Clés à Scruter par Catégorie

#### 1. Médias tech / IA — Afrique francophone & Références Francophones (Cœur de cible PME & Dirigeants)
| Site | URL à scruter | Focus éditorial |
|---|---|---|
| Defend Intelligence | https://defendintelligence.com/ | Média IA français de référence (Anis Ayari), signaux faibles, agents IA, sécurité, compute, régulation |
| Agence Ecofin | https://www.agenceecofin.com/ | Économie et tech panafricaine, financements, données |
| CIO Mag | https://cio-mag.com/ | DSI, entreprises, digitalisation et cas d'usage réels |
| Financial Afrik | https://www.financialafrik.com/ | Finance, banque, fintech et flux CEMAC/UEMOA |
| We Are Tech Africa | https://www.wearetech.africa/ | Actualité tech francophone généraliste |
| Digital Business Africa | https://www.digitalbusiness.africa/ | Digitalisation, télécoms, PME |
| La Tribune Afrique | https://afrique.latribune.fr/ | Analyses économiques, politiques et tech |
| Jeune Afrique | https://www.jeuneafrique.com/ | Économie et stratégie d'entreprise |

#### 2. Médias tech & Startups — Afrique anglophone (Veille avancée à recontextualiser)
| Site | URL à scruter | Focus éditorial |
|---|---|---|
| TechCabal | https://techcabal.com/ | Référence panafricaine, levées de fonds, écosystème |
| Disrupt Africa | https://disruptafrica.com/ | Startups et investissements tech |
| Techpoint Africa | https://techpoint.africa/ | Fintech, innovations de terrain, Afrique de l'Ouest |
| IT News Africa | https://www.itnewsafrica.com/ | ICT, cybersécurité, infrastructure |
| Rest of World | https://restofworld.org/ | Tech émergente hors Occident, réalités locales |

#### 3. Laboratoires IA & Recherche Mondiale (Tendances de fond)
| Laboratoire | URL à scruter | Focus éditorial |
|---|---|---|
| Anthropic News | https://www.anthropic.com/news | Modèles Claude, sécurité d'entreprise, API |
| OpenAI News | https://openai.com/news/ | Annonces modèles, ChatGPT, agents |
| Google AI & DeepMind | https://blog.google/technology/ai/ \| https://deepmind.google/discover/blog/ | Gemini, recherche fondamentale |
| Mistral AI | https://mistral.ai/news/ | Modèles open weights, souveraineté européenne/francophone |
| Hugging Face | https://huggingface.co/blog | Petits modèles (SLM), open-source, outils locaux |
| Cohere | https://cohere.com/blog | Modèles d'entreprise, RAG et embeddings |

#### 4. Outils d'Automatisation, Agents IA & No-Code (Bras armé Iboga Process)
| Outil / Plateforme | URL à scruter | Focus éditorial |
|---|---|---|
| n8n Blog | https://n8n.io/blog/ | Workflows auto-hébergés, intégrations, agents |
| Make Blog | https://www.make.com/en/blog | Automatisation de flux métier et scénarios |
| Zapier Blog | https://zapier.com/blog/ | Tendances productivité, no-code, cas PME |
| LangChain Blog | https://blog.langchain.com/ | LangGraph, architectures multi-agents d'entreprise |
| Airtable Blog | https://www.airtable.com/blog | Bases de données relationnelles, apps internes |

#### 5. Marketing, Product Management & Business
| Source | URL à scruter | Focus éditorial |
|---|---|---|
| HubSpot Blog | https://blog.hubspot.com/marketing | Inbound marketing, SEO, conversion B2B |
| Blog du Modérateur | https://www.blogdumoderateur.com/ | Actualité réseaux sociaux, outils digitaux |
| Lenny's Newsletter | https://www.lennysnewsletter.com/ | Culture produit, growth, rétention |
| TechCrunch | https://techcrunch.com/ | Lancements internationaux majeurs |

#### 6. Institutions, Politiques & Réglementation
| Organisation | URL à scruter | Focus éditorial |
|---|---|---|
| Smart Africa | https://smartafrica.org/ | Marché unique numérique africain, régulation |
| Union africaine | https://au.int/ | Stratégie continentale IA et souveraineté |
| OIF (Francophonie numérique) | https://www.francophonie.org/ | Politiques numériques en Afrique francophone |

#### 7. Sources Gabonaises & Afrique Centrale (Priorité Locale — Niveau B)
| Site | URL à scruter | Focus éditorial |
|---|---|---|
| Gabonreview | https://www.gabonreview.com/ | Actualité politique, économique et numérique du Gabon |
| Gabon Media Time | https://gabonmediatime.com/ | Tech, IA, économie numérique gabonaise |
| Agence Gabonaise de Presse | https://www.agpgabon.ga/ | Communiqués officiels, politiques numériques |
| ANINF Gabon | https://www.aninf.ga/ | Agence nationale des infrastructures numériques et des fréquences |
| Ministère Économie Numérique | https://www.men.gouv.ga/ | Politiques numériques, stratégie nationale IA |

> ⚠️ **Priorité éditoriale** : Ces sources produisent des sujets que Jesse peut traiter avec une crédibilité unique. Vérifier ces 5 sources à CHAQUE session avant toute autre recherche. L'actualité locale gabonaise (stratégie nationale IA, Digital Week, adoption de l'IA) est un avantage concurrentiel fort.

---

### Protocole de Scrutation Exhaustive (100% des Catégories et des Sites)

Le skill ne se limite **PAS** à un échantillon réduit : il balaye **l'intégralité des sites de la liste** grâce à des **requêtes multi-domaines groupées (Clusters)** exécutées à chaque session :

1. **Cluster 1 — Médias Tech & IA Francophones (Exhaustif)** :
   `search_web` : `(site:defendintelligence.com OR site:agenceecofin.com OR site:cio-mag.com OR site:financialafrik.com OR site:wearetech.africa OR site:digitalbusiness.africa OR site:afrique.latribune.fr OR site:jeuneafrique.com) ("IA" OR "intelligence artificielle" OR "agent" OR "sécurité" OR "PME" OR "digitalisation")`
   > **Note spécifique Defend Intelligence** : L'agent DOIT également sonder directement `https://defendintelligence.com/` (via `read_url_content`) à chaque session pour extraire les dernières dépêches et alertes IA en direct avant formulation des idées.

2. **Cluster 2 — Tech & Startups Afrique Anglophone (Exhaustif)** :
   `search_web` : `(site:techcabal.com OR site:disruptafrica.com OR site:techpoint.africa OR site:itnewsafrica.com OR site:weetracker.com OR site:restofworld.org) ("AI" OR "startup funding" OR "fintech" OR "agents" OR "SME")`

3. **Cluster 3 — Laboratoires d'IA & Recherche Mondiale (Exhaustif)** :
   `search_web` : `(site:anthropic.com/news OR site:openai.com/news OR site:blog.google/technology/ai OR site:deepmind.google/discover/blog OR site:mistral.ai/news OR site:huggingface.co/blog OR site:cohere.com/blog) ("release" OR "model" OR "enterprise" OR "agents" OR "SLM")`

4. **Cluster 4 — Automatisation, No-Code & Agents IA (Exhaustif)** :
   `search_web` : `(site:n8n.io/blog OR site:make.com/en/blog OR site:zapier.com/blog OR site:blog.langchain.com OR site:airtable.com/blog) ("agents" OR "workflow" OR "automation" OR "enterprise")`

5. **Cluster 5 — Marketing, Product Management & Business (Exhaustif)** :
   `search_web` : `(site:blogdumoderateur.com OR site:blog.hubspot.com/marketing OR site:lennysnewsletter.com OR site:techcrunch.com OR site:mindtheproduct.com) ("growth" OR "produit" OR "marketing" OR "IA")`

6. **Cluster 6 — Institutions & Régulation Numérique (Exhaustif)** :
   `search_web` : `(site:smartafrica.org OR site:au.int OR site:francophonie.org OR site:unesco.org OR site:oecd.ai) ("numérique" OR "IA" OR "digital strategy" OR "Africa")`

7. **Cluster 7 — Sources Gabonaises & Afrique Centrale (Priorité absolue)** :
   `search_web` : `(site:gabonreview.com OR site:gabonmediatime.com) ("IA" OR "numérique" OR "technologie" OR "formation" OR "économie")`
   > **Note** : Vérifier également directement les pages d'accueil de gabonreview.com et gabonmediatime.com à chaque session via `read_url_content` pour ne manquer aucune actualité locale.

#### Avantages de ce balayage exhaustif par clusters :
- **Couverture élargie** de tous les sites répertoriés, avec priorité aux sources gabonaises (Cluster 7).
- **Temps d'exécution optimal** (6 requêtes groupées au lieu de 80 requêtes isolées lentes).
- **Zéro blocage 429/403** lié au scraping direct de masse.
- **Filtrage automatique** des articles parus dans les 10 jours (actualités) ou 3-4 semaines (analyses de fond).
- **URLs authentiques garanties** issues directement des index récents des médias interrogés.

## Étape 4 : Validation des Sources (Système à 2 Niveaux)

**RÈGLE CRITIQUE — AUCUN RACCOURCI** : Chaque axe et chaque point doivent être profondément développés.

### Niveau A — Sujets Globaux (IA, tech mondiale, tendances)

- **5 sources minimum** requises.
- Les sources doivent provenir d'**au moins 3 domaines distincts**.
- Chaque source doit être datée de **moins de 2 mois**.

### Niveau B — Sujets Locaux / Niche Africaine

- **3 sources minimum** requises (l'écosystème africain est sous-documenté en ligne).
- Les sources peuvent inclure : articles de presse locale, posts LinkedIn de fondateurs africains, rapports d'organisations (BAD, OIF, Banque Mondiale), communiqués de startups.
- Chaque source doit être datée de **moins de 2 mois**.

### Règles communes aux deux niveaux

- Les sources doivent être des **URLs exactes d'articles réelles et testées (Deep Links)**.
- ⚠️ **RÈGLE CRITIQUE — STRICTE EXCLUSION DES URLS GÉNÉRIQUES OU RACINES DE DOMAINE** :
  - **INTERDICTION FORMELLE** d'insérer des URLs de page d'accueil ou de rubriques génériques (ex: `https://infosgabon.com/`, `https://anthropic.com/news`, `https://techpoint.africa/`).
  - L'URL de chaque source DOIT OBLIGATOIREMENT pointer vers **l'article exact, le communiqué de presse précis ou le rapport téléchargeable** (ex: `https://gabonmediatime.com/gabon-communique-final-du-conseil-des-ministres-du-22-mai-2026/`).
  - Si l'outil de recherche renvoie un lien générique, l'agent DOIT chercher l'URL canonique profonde de l'article spécifique. Une source sans URL d'article profond est rejetée.
- ⚠️ **RÈGLE CRITIQUE CONTRE LES LIENS 404** :
  - **INTERDICTION FORMELLE D'INVENTER OU D'HALLUCINER DES CHEMINS D'URL**.
  - Chaque URL insérée dans Supabase DOIT provenir directement des sources réelles identifiées lors des recherches web.
  - Résoudre systématiquement les liens de redirection retournés par l'outil de recherche (`grounding-api-redirect`) vers leur destination finale (`Location` 302/301).
  - Vérifier par une requête HTTP que l'URL ne renvoie pas une erreur 404 avant de l'enregistrer.
- ⚠️ **INTERDICTION STRICTE DES EMOJIS** :
  - Ne jamais insérer d'emojis dans les titres, libellés de piliers, comptes ou textes de l'application de veille.
  - La charte graphique de Jesse Ogoula et Iboga Lab est sobre et minimaliste : Vert foncé `#0E3824`, Vert clair `#679D69`, Blanc `#FFFFFF`. Aucune couleur fluorescente n'est admise.
- ⚠️ **EXIGENCE ABSOLUE D'ORTHOGRAPHE ET D'ACCENTUATION FRANÇAISE** :
  - **INTERDICTION FORMELLE D'ÉCRIRE DU TEXTE SANS ACCENTS OU EN ASCII TRONQUÉ**.
  - Tous les textes insérés en base de données, affichés dans le tableau de bord ou générés (titres, libellés de piliers, hooks, points clés, actualités, posts) DOIVENT ÊTRE RÉDIGÉS DANS UN FRANÇAIS IRRÉPROCHABLE avec TOUS leurs accents diacritiques obligatoires (`é`, `è`, `ê`, `à`, `â`, `î`, `ï`, `ô`, `û`, `ù`, `ç`, etc.), leurs ligatures et leurs apostrophes.
  - Exemples d'erreurs interdites : écrire *"appliquee"* au lieu de *"appliquée"*, *"securite"* au lieu de *"sécurité"*, *"modeles"* au lieu de *"modèles"*, *"evaluateurs"* au lieu de *"évaluateurs"*, *"Cote d'Ivoire"* au lieu de *"Côte d'Ivoire"*, *"generation"* au lieu de *"génération"*, *"strategique"* au lieu de *"stratégique"*, *"meme"* au lieu de *"même"*. Le respect méticuleux de la langue française est un pilier de crédibilité pour le personal branding de Jesse Ogoula.
- Pour chaque source : noter le titre, le domaine, la date de publication, et l'URL exacte vérifiée.
- Pour les **analyses de fond** : si le seuil de sources n'est pas atteint → le sujet est **REJETÉ**.
- Pour les **actualités locales gabonaises et signaux faibles** : une source primaire solide suffit, marquée `[Signal faible — à confirmer]`. Ne pas tuer les sujets de niche africains par excès de rigueur.

**Processus** :
1. Pour chaque sujet, effectuer les recherches nécessaires.
2. Collecter les URLs exactes et résoudre les redirections vers les articles authentiques.
3. Tester la validité des URLs (zéro 404).
4. Vérifier les dates (exclure > 2 mois).
5. Classifier le sujet en Niveau A ou B.
6. Vérifier que le seuil correspondant est atteint.

## Étape 5 : Génération d'Idées & Cartographie Funnel

Pour chaque actualité ou sujet trouvé, utilise le modèle **Sujet × Regard × Forme × Preuve** — en évitant à tout prix le *"Syndrome de l'Expert"* :

### Modèle Sujet × Regard × Forme × Preuve

| Axe | Question | Qui le fournit |
|---|---|---|
| **Sujet** | Que se passe-t-il ? (actualité, étude, annonce locale) | La veille (Étapes 3-3c) |
| **Regard** | Depuis quelle expérience Jesse en parle-t-il ? | Rotation depuis la **Banque de Regards** (profile_context.md) |
| **Forme** | Quel format sert ce regard ? | Le rédacteur (Étape 8 / Phase 2) |
| **Preuve** | Qu'est-ce qui rend le post crédible ? | **Banque de Preuves** (profile_context.md) — jamais inventé |

**Pour chaque sujet, choisir :**
- 1 **regard principal** (tiré de la Banque de Regards)
- 1 **regard alternatif** (différent du regard principal)
- 1 **hook** associé au regard principal
- 3 **points clés** développant le sujet sous ce regard
- 1 **preuve** issue de la Banque de Preuves (ou source citée)

> Les 6 angles (Débutant, Expert, Contrarien, Prospectif, Comparatif, Alerte) restent disponibles comme **boîte à outils optionnelle** pour varier les formes — mais ils ne remplacent pas la dynamique Regard × Preuve.

**Règle de rotation** : Jamais le même regard principal sur deux idées consécutives. Au moins 2 regards "vécus" (opérateur, juriste, formateur, fondateur, habitant) par semaine.

**RÈGLE CRITIQUE** : Pour chaque sujet, identifier le niveau de Funnel et le pont éventuel avec **Iboga Lab** :
- **TOFU** : Focus visibilité & notoriété ➔ Regard de praticien (opérateur, formateur, habitant, sceptique) — aucun pitch direct.
- **MOFU** : Focus éducation & méthodologie ➔ Prisme Jesse Expert / Système PIQPACC / cas d'usage IA appliquée.
- **BOFU** : Focus conversion ➔ Prisme Iboga Lab (Iboga Process, Iboga Learn, Iboga Dev ou Lead Magnet "Audit Gratuit").

### Template de sortie (Phase 1)

Pour CHAQUE sujet, produis :

```markdown
## Sujet : [Titre de l'actualité/sujet]
**Funnel** : [TOFU / MOFU / BOFU]
**Pilier** : [🤖 IA Appliquée / 💼 Terrain & PME / 🔥 Parcours Builder]
**Compte cible** : [👤 Jesse Ogoula (Personnel) / 🏢 Iboga Lab (Entreprise)]
**Pont Iboga Lab** : [Opportunité Audit / Iboga Process / Learn / Dev / Aucun si 100% Perso]
**Niveau de sources** : [A (global) / B (local)] — [X/5 ou X/3 sources vérifiées]

**Sources vérifiées** :
1. 📰 [Titre] — *domaine.com* — Publié le JJ/MM/AAAA → [URL]
2. 📰 [Titre] — *domaine.com* — Publié le JJ/MM/AAAA → [URL]
...

**Regard principal** : [Regard choisi dans la Banque de Regards]
**Regard alternatif** : [Regard alternatif]
**Format recommandé** : [Format]
**Hook proposé** : > [Hook]
**Points clés** :
- [Point 1]
- [Point 2]
- [Point 3]
**Preuve requise** : [Référence à la Banque de Preuves ou `[À COMPLÉTER : chiffre réel]`]

### Score de pertinence : X/5
```

### Template Actualité (Curation)

Pour CHAQUE actualité sélectionnée (2-3 par session) :

```markdown
## 📢 Actu : [Titre court et factuel]
**Type** : Actualité
**Date de l'événement** : JJ/MM/AAAA
**Pilier rattaché** : [🤖 IA Appliquée / 💼 Terrain & PME / 🔥 Parcours Builder]
**Compte cible** : [👤 Jesse Ogoula / 🏢 Iboga Lab]

**Source principale** : 📰 [Titre] — *domaine.com* — [URL]

**Le fait** : [Ce qui s'est passé — 2-3 lignes factuelles]
**Le contexte** : [Pourquoi c'est important — 2-3 lignes]
**L'hypothèse d'avis** : [Ce que ça pourrait changer pour un dirigeant/manager africain — 2-3 lignes] *(À valider par Jesse avant publication — remplacer par sa réaction réelle si fournie)*
**CTA** : [Question simple pour engager]

**Post quasi-final** :
> [Texte complet du post court, prêt à publier ou à retoucher légèrement]
```

### Règles d'attribution du compte cible

| Critère | 👤 Jesse Ogoula (Personnel) | 🏢 Iboga Lab (Entreprise) |
|---|---|---|
| **Ton** | "Je", expert, mentor, bâtisseur | "Nous", "Iboga Lab", agence, data-driven |
| **Funnel** | TOFU (notoriété), MOFU (pédagogie) | MOFU (retours terrain), BOFU (conversion) |
| **Sujets** | Parcours builder, mindset ancré business, IA pratique vulgarisée, opinions | Études de cas, audits process, offres Iboga, résultats chiffrés clients |
| **Plateformes** | LinkedIn perso + Facebook perso | LinkedIn Iboga Lab + Facebook Iboga Lab |
| **CTA** | Question ouverte, débat, partage | Audit gratuit, contact DM, lien Calendly |

## Étape 6 : Scoring & Priorisation

### Grille de Scoring (sur 5 points)

Chaque sujet est noté selon ces critères objectifs :

| Critère | Condition | Points |
|---|---|---|
| **Pont BOFU** | Le sujet mène naturellement à un audit ou une offre Iboga Lab | +1 |
| **Niche / Différenciation** | Le sujet n'est PAS couvert par tout le monde (pas juste "ChatGPT c'est bien") | +1 |
| **Timing** | Sujet newsjacking (< 48h) OU tendance montante détectée | +1 |
| **Contexte africain** | Le sujet peut être ancré dans une réalité locale/africaine | +1 |
| **Données chiffrées** | Des statistiques, avant/après, ou ROI sont disponibles pour renforcer le post | +1 |

### Équilibre du Mix

Classer les sujets par score et veiller à fournir :
- Au moins **2 sujets TOFU** (Notoriété, Newsjacking, Prise de recul)
- Au moins **2 sujets MOFU** (Éducation, Frameworks métier, Démystification)
- Au moins **1 sujet BOFU** (Cas client, Résultat chiffré d'audit, Pont vers Iboga Lab)
- Le **sujet Newsjacking** en priorité si opportunité détectée

**Équilibre entre les deux comptes** :
- Minimum **60%** des idées en voix **👤 Jesse Ogoula** (Personnel)
- Minimum **20%** des idées en voix **🏢 Iboga Lab** (Entreprise)
- Le reste est flexible selon les sujets

**Garde-fou pilier Parcours Builder** : Maximum **20%** des sujets totaux sur ce pilier. Si le quota est dépassé, remplacer par un sujet IA Appliquée ou Terrain & PME.

## Étape 7 : Push des Idées sur le Tableau de Bord (Supabase)

**À la fin de la Phase 1**, l'agent DOIT pousser les idées dans la base de données Supabase pour que Jesse puisse les consulter sur son dashboard.

- **URL de l'app** : `https://jesseogoula.github.io/veille-social-media/` (ou l'URL de déploiement actuelle)
- **Base de données** : Supabase (projet connecté via MCP `supabase-JesseOgoula`)

**Processus** :
1. **Insérer une nouvelle session** dans la table `sessions` (avec `id`, `date`, `generated_at`, `week_label`, et le JSON `newsjacking`).
   - ⚠️ **Règle de formatage `newsjacking`** : Le champ `newsjacking` doit être un objet JSON valide contenant obligatoirement une clé `title` (ex: `'{"title": "Titre de l''actu"}'::jsonb`). Ne jamais insérer la valeur SQL `null` sans structure, ni un objet vide. Si pas d'actu, insérer `'{"title": "Aucune alerte prioritaire"}'::jsonb`.
2. **Insérer les idées de contenu** dans la table `ideas` avec une clé étrangère pointant vers la session créée (champs `session_id`, `type`, `title`, `account`, `pillar`, `pillar_label`, `funnel`, `score`, `bridge`, `angles`, `sources`, `drafted_post` etc.).
   - ⚠️ **Règle de formatage `angles`** : Le champ `angles` est un tableau d'objets JSON. Pour chaque angle, la clé `points` DOIT ÊTRE UN TABLEAU DE CHAÎNES DE CARACTÈRES (ex: `"points": ["Point 1", "Point 2"]`), et non une simple chaîne de texte.
3. Utiliser l'outil MCP `supabase-JesseOgoula` > `execute_sql` ou équivalent pour effectuer ces insertions en base de données.
4. **Partager** le lien du tableau de bord dans la réponse : `https://jesseogoula.github.io/veille-social-media/`

> [!IMPORTANT]
> **FIN DE LA PHASE 1** — Jesse consulte les idées sur le dashboard en ligne. Il revient ensuite pour demander la rédaction des sujets qu'il a choisis.

---

# PHASE 2 — RÉDACTION & MISE À JOUR INCRÉMENTALE

> Déclenchée quand Jesse revient et dit : "Rédige les sujets 1, 3 et 5" (ou toute formulation similaire).

**Principe clé** : La Phase 2 **ne crée PAS une nouvelle session**. Elle **met à jour la session existante** créée en Phase 1, en remplissant le champ `draftedPost` des idées sélectionnées.

Jesse peut déclencher la Phase 2 **autant de fois qu'il veut**. À chaque appel, seules les idées demandées sont rédigées et mises à jour dans le dashboard. Le reste reste inchangé.

## Étape 8 : Rédaction des Posts

Pour chaque sujet **retenu par Jesse** :

1. **Génération du texte** : Fais appel à la compétence `social-media-post-writer` (ou applique directement son cadre de rédaction) pour générer le **post final rédigé** selon le format recommandé et l'angle choisi par Jesse.
2. Le texte complet (accroches, emojis, mise en page, CTA) sera stocké dans le JSON sous la clé `draftedPost` de l'idée correspondante.

## Étape 9 : Mise à jour Incrémentale du Dashboard (Supabase)

Après la rédaction, mettre à jour les idées existantes dans la base de données.

**Processus** :
1. **Récupérer l'ID** de l'idée ou des idées concernées dans la table `ideas`.
2. **Mettre à jour** la table `ideas` via une requête SQL `UPDATE` (MCP `supabase-JesseOgoula` > `execute_sql`) pour insérer le texte rédigé dans la colonne `drafted_post`.
3. **Ne pas toucher** aux autres colonnes ou idées.
4. **Partager** le lien du tableau de bord mis à jour.

> [!IMPORTANT]
> - Ne génère PLUS de fichier JSON statique. Tout est centralisé sur Supabase et interrogé par l'application React.
> - La Phase 2 est **incrémentale** : Jesse peut revenir 2, 3, 10 fois. Chaque appel met à jour la même idée en BDD.
> - **Pas de génération d'images**. Le skill ne fait pas appel à `social-media-asset-generator`.

---

# WORKFLOW OPTIONNEL — Analyse de Rapport/Document Source

> Déclenché uniquement quand Jesse fournit un document (PDF, rapport OIT, Banque Mondiale, livre blanc, etc.).

Ce workflow est **indépendant** du cycle de veille hebdomadaire. Il produit un dossier stratégique dédié.

### Processus

1. **Extraction de données & Chiffres Chocs** : Extraire les données quantitatives majeures (statistiques globales vs Afrique subsaharienne, taux de NEET, informel, impacts IA).
2. **Analyse sous le prisme Afrique & PME** : Identifier les paradoxes locaux et les opportunités pour les entreprises africaines.
3. **Déclinaison Funnel** : Formuler des propositions de posts couvrant tout le funnel (TOFU Contrarian/Viral, MOFU Pédagogique/Carrousel, BOFU Conversion Iboga Lab).
4. **Push sur le dashboard** : Pousser les idées comme nouvelle session sur GitHub (même processus que l'Étape 7).
5. **Validation par Jesse** : Jesse consulte le dashboard en ligne et revient pour demander la rédaction.
6. **Rédaction & Mise à jour** : Sur demande, rédiger les posts et mettre à jour la session existante (même processus que les Étapes 8-9).

---

# COMMANDE OPTIONNELLE — Bilan de Performance

> Déclenchée quand Jesse dit "Bilan", "Qu'est-ce qui a marché ?", "Performance de la semaine".

### Processus

1. Demander à Jesse ses **3 posts les plus performants** de la période (titre + nombre de likes/commentaires/partages + RDV générés si applicable).
2. Analyser les patterns : quel pilier, quel funnel, quel format, quel angle a le mieux fonctionné.
3. Stocker ce feedback dans la base de données (ex: table `performance_reviews` ou champ JSON lié à la session) pour pondérer les futures recommandations.
4. À la prochaine veille, **favoriser les patterns gagnants** : formats, piliers et angles qui ont historiquement le mieux converti.

---

## Les 3 Piliers Thématiques & Niveaux de Funnel

1. 🤖 **IA Appliquée pour Dirigeants** *(TOFU/MOFU/BOFU)* : Système PIQPACC, outils IA concrets pour managers, démystification, audits de productivité, cas d'usage sectoriels. Pilier roi couvrant tout le funnel.
2. 💼 **Terrain & Croissance PME Africaines** *(MOFU/BOFU)* : Retours de terrain Iboga Lab, cas réels PME gabonaises/africaines, études de cas chiffrées, scaling frugal, culture produit appliquée.
3. 🔥 **Parcours & Terrain** *(TOFU — max 20% du contenu)* : Storytelling personnel, résilience, observations de terrain (Port-Gentil, Libreville), preuves sociales (+300 jeunes formés). Toujours ancré dans un contexte business réel.

---

## Règles Clés de Recherche

1. **Priorité absolue à l'actualité** : Rechercher ce qui se passe *maintenant* dans le monde et en Afrique.
2. **Éviter le syndrome de l'expert** : Poser le problème sous l'angle du dirigeant ou manager (temps perdu, coût, complexité) et non comme un débat d'ingénieurs.
3. **Identifier le pont business** : Savoir si l'idée peut mener naturellement vers un audit gratuit d'Iboga Lab.
4. **Contexte africain** : Ancrer les concepts dans les réalités locales et économiques d'Afrique francophone.
5. **Pas de répétition** : Vérifier l'historique des 3 dernières sessions avant de proposer un sujet.
6. **Sources tiered** : 5 sources pour le global, 3 pour le local. Ne pas tuer les sujets de niche par excès de rigueur.

---

## Commandes Rapides

| Commande de Jesse | Action |
|---|---|
| "Idées pour cette semaine" | Phase 1 complète : 6-8 idées équilibrées, scorées, priorisées. Attendre validation avant Phase 2. |
| "Sujet BOFU / Iboga Lab" | 3 angles d'études de cas ou points de douleur menant à l'audit gratuit |
| "Sujet IA tendance" | Recherche ciblée sur les dernières actualités IA (Phase 1 uniquement) |
| "Quoi poster sur LinkedIn demain ?" | 3 idées spécifiques LinkedIn avec hooks & funnel (Phase 1 rapide) |
| "Idées Reels Facebook" | 5 idées de Reels courts avec scripts |
| "Sujet contrarian" | 3 opinions à contre-courant dans la niche |
| "Veille de la semaine" | Résumé des actualités pertinentes de la semaine (Phase 1) |
| "Publications basées sur [document]" | Workflow optionnel — Analyse de rapport + déclinaisons Funnel |
| "Bilan" / "Performance" | Commande optionnelle — Collecte du feedback + analyse des patterns gagnants |
| "Rédige les sujets X, Y, Z" | Phase 2 — Rédaction des posts choisis + mise à jour incrémentale du dashboard |
