import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function loadLocalEnvIfPresent() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let val = trimmed.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadLocalEnvIfPresent();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
const DRY_RUN = String(process.env.DRY_RUN || 'false').toLowerCase() === 'true';

const DEFAULT_SEARCH_CHAIN = ['gemini-4-hydrogen', 'gemini-4-neon', 'gemini-4-argon', 'gemini-2.5-flash'];
const DEFAULT_SYNTHESIS_CHAIN = ['gemini-4-neon', 'gemini-4-carbon', 'gemini-4-argon', 'gemini-4-hydrogen', 'gemini-2.5-pro'];

function buildModelChain(overrideEnv, defaults) {
  const custom = (overrideEnv || process.env.GEMINI_MODEL || '').trim();
  return custom ? [custom, ...defaults.filter((m) => m !== custom)] : defaults;
}

const SEARCH_MODEL_CHAIN = buildModelChain(process.env.GEMINI_SEARCH_MODEL, DEFAULT_SEARCH_CHAIN);
const SYNTHESIS_MODEL_CHAIN = buildModelChain(process.env.GEMINI_SYNTHESIS_MODEL, DEFAULT_SYNTHESIS_CHAIN);

const SEARCH_THINKING_LEVEL = (process.env.GEMINI_SEARCH_THINKING || 'LOW').trim().toUpperCase();
const SYNTHESIS_THINKING_LEVEL = (process.env.GEMINI_SYNTHESIS_THINKING || 'HIGH').trim().toUpperCase();

const PILLAR_LABELS = {
  'ia-appliquee': 'IA Appliquée pour Dirigeants',
  'terrain-pme': 'Terrain & Croissance PME Africaines',
  'parcours-builder': 'Parcours & Terrain',
};

const FORBIDDEN_TERMS = ['logistique', 'conteneur', 'entrepôt', 'entrepot', 'daron group', 'daron'];
const EMOJI_REGEX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu;

function stripEmojis(text) {
  if (typeof text !== 'string') return '';
  return text.replace(EMOJI_REGEX, '').replace(/\s{2,}/g, ' ').trim();
}

function stripEmojisKeepNewlines(text) {
  if (typeof text !== 'string') return '';
  return text.replace(EMOJI_REGEX, '').replace(/[ \t]{2,}/g, ' ').trim();
}

function getLibrevilleTimeParts(date = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Libreville',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
  const year = parts.year;
  const month = parts.month;
  const day = parts.day;
  const hour = parts.hour === '24' ? '00' : parts.hour;
  const minute = parts.minute;
  const second = parts.second;

  const monthsFr = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
  ];
  const monthName = monthsFr[Number(month) - 1] || month;

  return {
    sessionDate: `${year}-${month}-${day}`,
    sessionId: `sess_${year}${month}${day}_${hour}${minute}${second}`,
    generatedAt: `${year}-${month}-${day}T${hour}:${minute}:${second}+01:00`,
    weekLabel: `Semaine du ${Number(day)} ${monthName} ${year}`,
    todayFr: `${day}/${month}/${year}`,
  };
}

function readContextFile(filename) {
  const fullPath = path.join(ROOT_DIR, 'automation', 'context', filename);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Fichier de contexte manquant : ${fullPath}`);
  }
  return fs.readFileSync(fullPath, 'utf8');
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function extractCandidateText(data) {
  const parts = data?.candidates?.[0]?.content?.parts || [];
  return parts
    .filter((p) => !p.thought)
    .map((p) => p.text || '')
    .join('\n')
    .trim();
}

async function callGemini(payload, preferredModels = SYNTHESIS_MODEL_CHAIN, thinkingLevel = null) {
  let lastError = null;
  for (const model of preferredModels) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
    const isGemini4 = model.startsWith('gemini-4');
    const thinkingCandidates = isGemini4 && thinkingLevel ? [thinkingLevel, null] : [null];

    let moveNextModel = false;
    for (const activeThinking of thinkingCandidates) {
      if (moveNextModel) break;

      const reqPayload = {
        ...payload,
        generationConfig: { ...(payload.generationConfig || {}) },
      };
      if (activeThinking) {
        reqPayload.generationConfig.thinkingConfig = { thinkingLevel: activeThinking };
      }

      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const res = await fetchWithTimeout(
            endpoint,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(reqPayload),
            },
            90000
          );

          if (res.status === 404 || res.status === 400) {
            const errText = await res.text();
            lastError = new Error(`Model ${model} HTTP ${res.status}: ${errText.slice(0, 300)}`);
            if (activeThinking && /thinkingLevel|thinkingConfig/i.test(errText)) {
              console.warn(`[Gemini] ${model} a rejeté thinkingLevel=${activeThinking}, nouvel essai sans thinkingConfig.`);
              break; // essayer activeThinking = null sur ce même modèle
            }
            if (res.status === 404 || /not found|not supported|unknown model/i.test(errText)) {
              moveNextModel = true;
              break;
            }
            throw lastError;
          }

          if (res.status === 429 || res.status >= 500) {
            const errText = await res.text();
            lastError = new Error(`Model ${model} HTTP ${res.status}: ${errText.slice(0, 300)}`);
            if (attempt < 2) {
              await new Promise((r) => setTimeout(r, 3000 * attempt));
              continue;
            }
            moveNextModel = true;
            break;
          }

          if (!res.ok) {
            const errText = await res.text();
            throw new Error(`Model ${model} HTTP ${res.status}: ${errText.slice(0, 300)}`);
          }

          const data = await res.json();
          return { model, thinkingLevel: activeThinking || 'default', data };
        } catch (err) {
          lastError = err;
          if (attempt < 2) {
            await new Promise((r) => setTimeout(r, 2000));
          }
        }
      }
    }
  }
  throw lastError || new Error('Échec de tous les modèles Gemini configurés.');
}

async function runGroundedSearch(clusterName, promptText) {
  console.log(`[Search] Lancement cluster : ${clusterName} (réflexion cible: ${SEARCH_THINKING_LEVEL})`);
  const payload = {
    contents: [{ role: 'user', parts: [{ text: promptText }] }],
    tools: [{ google_search: {} }],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: 16384,
    },
  };
  const { model, thinkingLevel, data } = await callGemini(payload, SEARCH_MODEL_CHAIN, SEARCH_THINKING_LEVEL);
  const candidate = data?.candidates?.[0];
  const text = extractCandidateText(data);
  const chunks = candidate?.groundingMetadata?.groundingChunks || [];
  const rawSources = [];
  for (const c of chunks) {
    if (c?.web?.uri) {
      rawSources.push({
        uri: c.web.uri,
        title: (c.web.title || '').trim(),
        cluster: clusterName,
      });
    }
  }
  console.log(`[Search] ${clusterName} (${model} | thinking=${thinkingLevel}) -> ${rawSources.length} sources brutes, ${text.length} caractères.`);
  return { clusterName, model, thinkingLevel, text, rawSources };
}

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7',
};

async function resolveAndVerifySource(raw) {
  let cur = raw.uri;
  let lastStatus = 0;

  for (let hop = 0; hop < 6; hop++) {
    try {
      const res = await fetchWithTimeout(cur, { method: 'GET', redirect: 'manual', headers: HEADERS }, 8000);
      lastStatus = res.status;
      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get('location');
        if (!loc) break;
        cur = new URL(loc, cur).toString();
        continue;
      }
      break;
    } catch {
      lastStatus = 0;
      break;
    }
  }

  if (!cur || cur.includes('vertexaisearch.cloud.google.com') || cur.includes('grounding-api-redirect')) {
    return null;
  }

  let parsed;
  try {
    parsed = new URL(cur);
  } catch {
    return null;
  }

  if (!['http:', 'https:'].includes(parsed.protocol)) return null;
  const cleanPath = parsed.pathname.replace(/\/+$/, '');
  if (!cleanPath || cleanPath === '/page-daccueil' || cleanPath === '/blog' || cleanPath === '/news') {
    return null;
  }
  if (lastStatus === 404 || lastStatus === 410 || lastStatus === 0) {
    return null;
  }

  let pageTitle = raw.title || '';
  if (lastStatus >= 200 && lastStatus < 400) {
    try {
      const res = await fetchWithTimeout(cur, { method: 'GET', redirect: 'follow', headers: HEADERS }, 8000);
      lastStatus = res.status;
      if (res.ok) {
        const html = (await res.text()).slice(0, 80000);
        const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
        if (match && match[1]) {
          const extracted = match[1].replace(/\s+/g, ' ').trim();
          if (extracted.length > 8) pageTitle = extracted.slice(0, 160);
        }
      }
    } catch {
      // garder le statut et le titre initiaux si la lecture du corps échoue
    }
  }

  if (lastStatus === 404 || lastStatus === 410) return null;

  const domain = parsed.hostname.replace(/^www\./, '');
  return {
    url: cur,
    domain,
    title: stripEmojis(pageTitle || domain),
    status: lastStatus,
    cluster: raw.cluster,
    priority: lastStatus >= 200 && lastStatus < 400 ? 1 : 2,
  };
}

async function resolveInBatches(rawSources, batchSize = 10) {
  const seenRaw = new Set();
  const dedupedRaw = [];
  for (const s of rawSources) {
    if (!seenRaw.has(s.uri)) {
      seenRaw.add(s.uri);
      dedupedRaw.push(s);
    }
  }

  const verified = [];
  for (let i = 0; i < dedupedRaw.length; i += batchSize) {
    const batch = dedupedRaw.slice(i, i + batchSize);
    const results = await Promise.all(batch.map(resolveAndVerifySource));
    for (const r of results) {
      if (r) verified.push(r);
    }
  }

  const byUrl = new Map();
  for (const v of verified) {
    if (!byUrl.has(v.url)) {
      byUrl.set(v.url, v);
    }
  }
  return Array.from(byUrl.values()).sort((a, b) => a.priority - b.priority);
}

function buildSynthesisPrompt({
  timeInfo,
  profileContext,
  excludedTitles,
  searchResults,
  verifiedCatalog,
  extraWarning = '',
}) {
  const catalogText = verifiedCatalog
    .slice(0, 80)
    .map((s, idx) => `[S${idx + 1}] (${s.domain} | HTTP ${s.status}) ${s.title} -> ${s.url}`)
    .join('\n');

  const summariesText = searchResults
    .map((r) => `### ${r.clusterName}\n${r.text}`)
    .join('\n\n');

  const excludedText = excludedTitles.length > 0
    ? excludedTitles.map((t) => `- ${t}`).join('\n')
    : '- Aucun historique disponible';

  return `Tu es l'assistant de veille stratégique de Jesse Ogoula (Fondateur d'Iboga Lab, Port-Gentil / Libreville, Gabon).
Nous sommes le ${timeInfo.todayFr}. Tu dois produire la session de veille "${timeInfo.weekLabel}" au format JSON strict.
${extraWarning ? `\nALERTE CORRECTION OBLIGATOIRE :\n${extraWarning}\n` : ''}

=== CONTEXTE PROFIL, PILIERS, BANQUE DE REGARDS & BANQUE DE PREUVES ===
${profileContext}

=== SUJETS DÉJÀ TRAITÉS LORS DES 3 DERNIÈRES SESSIONS (À EXCLURE STRICTEMENT) ===
${excludedText}

=== RÉSULTATS DES RECHERCHES WEB FRAÎCHES ===
${summariesText}

=== CATALOGUE DES SOURCES PROFONDES VÉRIFIÉES (UTILISER EXCLUSIVEMENT CES URLS EXACTES) ===
${catalogText}

=== CONTRAINTES ABSOLUES ===
1. PRODUIS EXACTEMENT 10 ÉLÉMENTS DANS "items" :
   - 3 actualités chaudes (type: "news", publiées dans les 10 derniers jours) : chacune avec 2 angles distincts ET un champ "drafted_post" (post court prêt à publier structuré en 4 paragraphes : Le fait / Le contexte / Mon avis ou Notre analyse / Question CTA).
   - 7 idées de fond (type: "content") : chacune avec 3 angles distincts ET "drafted_post": null.
2. QUOTAS OBLIGATOIRES SUR LES 10 ÉLÉMENTS :
   - 6 éléments avec "account": "jesse" (60 %) et 4 éléments avec "account": "iboga" (40 %).
   - "pillar" uniquement parmi : "ia-appliquee", "terrain-pme", "parcours-builder".
   - "pillar_label" EXACT correspondant :
     * "ia-appliquee" -> "IA Appliquée pour Dirigeants"
     * "terrain-pme" -> "Terrain & Croissance PME Africaines"
     * "parcours-builder" -> "Parcours & Terrain"
   - Maximum 1 ou 2 éléments sur "parcours-builder" (<= 20 %).
   - Au moins 2 "TOFU", au moins 2 "MOFU", au moins 1 "BOFU".
   - Ne jamais utiliser le même regard principal sur deux idées consécutives (rotation sur la Banque de Regards : Le Builder IA, Le juriste, Le formateur & éducateur, Le fondateur & stratège, L'habitant, Le sceptique, Le traducteur, Le testeur).
3. DIRECTIVE CRITIQUE : ZÉRO mention de logistique, gestion des stocks, entrepôts, conteneurs ou DARON GROUP.
4. ZÉRO ÉMOJI dans tous les champs (y compris titres, angles, hooks, points, bridge, drafted_post, newsjacking_title).
5. FRANÇAIS IRRÉPROCHABLE avec TOUS les accents et cédilles (é, è, ê, à, â, î, ô, ù, ç, œ).
6. SOURCES EXACTES :
   - Chaque "source.url" DOIT être recopiée caractère pour caractère depuis le CATALOGUE DES SOURCES PROFONDES VÉRIFIÉES ci-dessus.
   - Interdiction absolue d'inventer, modifier ou raccourcir une URL.
   - Pour les sujets locaux/africains : minimum 3 sources vérifiées ; pour les sujets globaux : minimum 5 sources issues d'au moins 3 domaines distincts (dans la limite des sources vérifiées disponibles dans le catalogue).
   - Chaque angle doit contenir "label" (string), "hook" (string), "points" (tableau JSON de 3 chaînes), "format" (string).

=== FORMAT JSON ATTENDU (RESPECTER EXACTEMENT CES CLÉS) ===
{
  "newsjacking_title": "Résumé court (1 phrase sans émoji) des 2 ou 3 signaux les plus urgents de cette veille",
  "items": [
    {
      "type": "news",
      "account": "jesse",
      "pillar": "terrain-pme",
      "funnel": "TOFU",
      "score": 5,
      "title": "...",
      "bridge": "...",
      "angles": [
        {
          "label": "...",
          "hook": "...",
          "points": ["...", "...", "..."],
          "format": "..."
        }
      ],
      "sources": [
        {
          "title": "...",
          "domain": "...",
          "date": "JJ/MM/AAAA",
          "url": "https://..."
        }
      ],
      "drafted_post": "Le fait : ...\n\nLe contexte : ...\n\nMon avis : ...\n\nQuestion CTA ?"
    }
  ]
}`;
}

function normalizeAndValidateOutput(rawJson, sessionId, verifiedCatalog) {
  const verifiedByUrl = new Map(verifiedCatalog.map((s) => [s.url, s]));
  const rawItems = Array.isArray(rawJson?.items) ? rawJson.items : [];

  let newsIdx = 1;
  let contentIdx = 1;
  const cleanedItems = [];

  for (const item of rawItems) {
    const type = item?.type === 'news' ? 'news' : 'content';
    const account = item?.account === 'iboga' ? 'iboga' : 'jesse';
    const pillar = PILLAR_LABELS[item?.pillar] ? item.pillar : 'ia-appliquee';
    const funnel = ['TOFU', 'MOFU', 'BOFU'].includes(item?.funnel) ? item.funnel : 'TOFU';
    const scoreNum = Number(item?.score);
    const score = Number.isInteger(scoreNum) && scoreNum >= 1 && scoreNum <= 5 ? scoreNum : 4;

    const cleanSources = [];
    const seenUrls = new Set();
    for (const src of Array.isArray(item?.sources) ? item.sources : []) {
      const url = typeof src?.url === 'string' ? src.url.trim() : '';
      if (!url || !verifiedByUrl.has(url) || seenUrls.has(url)) continue;
      seenUrls.add(url);
      const verified = verifiedByUrl.get(url);
      cleanSources.push({
        title: stripEmojis(src?.title || verified.title),
        domain: verified.domain,
        date: typeof src?.date === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(src.date.trim())
          ? src.date.trim()
          : getLibrevilleTimeParts().todayFr,
        url: verified.url,
      });
    }

    if (cleanSources.length === 0) {
      continue;
    }

    const cleanAngles = [];
    for (const ang of Array.isArray(item?.angles) ? item.angles : []) {
      const points = Array.isArray(ang?.points)
        ? ang.points.map((p) => stripEmojis(String(p))).filter(Boolean)
        : [];
      if (points.length === 0) continue;
      cleanAngles.push({
        label: stripEmojis(ang?.label || 'Angle principal'),
        hook: stripEmojis(ang?.hook || ''),
        points,
        format: stripEmojis(ang?.format || 'Post LinkedIn et Facebook'),
      });
    }

    if (cleanAngles.length === 0) continue;

    const idSuffix = type === 'news'
      ? `news${String(newsIdx++).padStart(2, '0')}`
      : String(contentIdx++).padStart(2, '0');

    cleanedItems.push({
      id: `idea_${sessionId}_${idSuffix}`,
      session_id: sessionId,
      type,
      account,
      pillar,
      pillar_label: PILLAR_LABELS[pillar],
      funnel,
      score,
      title: stripEmojis(item?.title || ''),
      bridge: stripEmojis(item?.bridge || ''),
      angles: cleanAngles,
      sources: cleanSources,
      drafted_post: type === 'news' && typeof item?.drafted_post === 'string' && item.drafted_post.trim().length > 20
        ? stripEmojisKeepNewlines(item.drafted_post)
        : null,
    });
  }

  return {
    newsjackingTitle: stripEmojis(rawJson?.newsjacking_title || 'Veille stratégique actualisée'),
    items: cleanedItems,
  };
}

function findForbiddenTerms(payloadObj) {
  const serialized = JSON.stringify(payloadObj).toLowerCase();
  return FORBIDDEN_TERMS.filter((term) => serialized.includes(term));
}

async function writeGithubSummary(sessionData, items, modelsInfo = '') {
  const summaryPath = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryPath) return;

  const newsCount = items.filter((i) => i.type === 'news').length;
  const contentCount = items.filter((i) => i.type === 'content').length;
  const jesseCount = items.filter((i) => i.account === 'jesse').length;
  const ibogaCount = items.filter((i) => i.account === 'iboga').length;

  const lines = [
    `## Veille Stratégique Automatique — ${sessionData.week_label}`,
    '',
    `- **Session ID** : \`${sessionData.id}\``,
    `- **Mode** : ${DRY_RUN ? 'DRY RUN (aucune écriture Supabase)' : 'Production (inséré dans Supabase)'}`,
    ...(modelsInfo ? [`- **Modèles Gemini** : ${modelsInfo}`] : []),
    `- **Volume** : ${items.length} sujets (${newsCount} actualités, ${contentCount} idées de fond)`,
    `- **Comptes** : ${jesseCount} Jesse Ogoula / ${ibogaCount} Iboga Lab`,
    `- **Dashboard** : https://jesseogoula.github.io/veille-social-media/`,
    '',
    '### Sujets générés',
    ...items.map((it, idx) => `${idx + 1}. **[${it.type.toUpperCase()} | ${it.account} | ${it.funnel} | ${it.score}/5]** ${it.title} (${it.sources.length} sources)`),
  ];

  fs.appendFileSync(summaryPath, lines.join('\n') + '\n', 'utf8');
}

async function main() {
  if (!GEMINI_API_KEY) {
    console.error('ERREUR : GEMINI_API_KEY est manquante. Ajoutez-la dans les secrets GitHub ou en variable d\'environnement.');
    process.exit(1);
  }
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.error('ERREUR : SUPABASE_URL ou SUPABASE_ANON_KEY manquante.');
    process.exit(1);
  }

  const timeInfo = getLibrevilleTimeParts();
  console.log(`=== Démarrage Veille Automatique (${timeInfo.weekLabel} | ${timeInfo.generatedAt}) ===`);

  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  // Phase A : Déduplication
  console.log('[Phase A] Récupération des 3 dernières sessions Supabase...');
  let excludedTitles = [];
  const { data: recentSessions, error: sessErr } = await supabase
    .from('sessions')
    .select('id, date, week_label')
    .order('date', { ascending: false })
    .order('generated_at', { ascending: false })
    .limit(3);

  if (sessErr) {
    console.warn('[Phase A] Avertissement lecture sessions:', sessErr.message);
  } else if (recentSessions && recentSessions.length > 0) {
    const ids = recentSessions.map((s) => s.id);
    const { data: recentIdeas } = await supabase
      .from('ideas')
      .select('title')
      .in('session_id', ids);
    excludedTitles = (recentIdeas || []).map((i) => i.title).filter(Boolean);
    console.log(`[Phase A] ${excludedTitles.length} titres récents chargés pour déduplication.`);
  }

  // Phase B : 4 clusters de recherche web via Gemini Search Grounding
  console.log('[Phase B] Lancement des recherches web ancrées (Google Search Grounding)...');
  const clusters = [
    {
      name: 'Cluster 1 — Gabon & Afrique Centrale',
      prompt: `Nous sommes le ${timeInfo.todayFr}. Recherche les actualités les plus récentes (des 10 derniers jours uniquement) sur le Gabon et l'Afrique centrale (CEMAC) concernant : intelligence artificielle, numérique, cybersécurité, data centers, startups, formation digitale et régulation. Scrute en priorité : gabonreview.com, gabonmediatime.com, gabonactu.com, gabonews.com, aninf.ga, digitalbusiness.africa. Donne les faits datés et cite les articles précis.`,
    },
    {
      name: 'Cluster 2 — Afrique Tech, Startups, Fintech & Institutions',
      prompt: `Nous sommes le ${timeInfo.todayFr}. Recherche les actualités et levées de fonds africaines des 2 dernières semaines sur l'IA, les startups, les fintechs, le cloud souverain et les politiques numériques (Union africaine, Smart Africa, OIF D-CLIC, UNESCO). Scrute : agenceecofin.com, cio-mag.com, financialafrik.com, techcabal.com, disruptafrica.com, techpoint.africa, smartafrica.org, francophonie.org. Donne chiffres, dates et articles exacts.`,
    },
    {
      name: 'Cluster 3 — Laboratoires IA, Agents & Automatisation',
      prompt: `Nous sommes le ${timeInfo.todayFr}. Recherche les sorties et annonces majeures des 10 à 14 derniers jours sur les modèles IA, agents autonomes, protocole MCP, automatisation de workflows et sécurité des agents. Scrute : anthropic.com/news, openai.com/news, blog.google/technology/ai, mistral.ai/news, huggingface.co/blog, n8n.io/blog, zapier.com/blog, blog.langchain.com, defendintelligence.com. Donne faits précis et dates exactes.`,
    },
    {
      name: 'Cluster 4 — Marketing B2B/AEO, Produit & Exploratoire UX/Travail',
      prompt: `Nous sommes le ${timeInfo.todayFr}. Recherche les études et tendances des 3 dernières semaines sur le marketing B2B à l'ère de l'IA (AEO, AI Overviews), le product management, l'ergonomie/UX des interfaces IA en entreprise, la sociologie du travail ou la souveraineté technologique. Scrute : blogdumoderateur.com, blog.hubspot.com, techcrunch.com, lennysnewsletter.com, ahrefs.com/blog. Donne statistiques datées et sources exactes.`,
    },
  ];

  const batch1 = await Promise.all(clusters.slice(0, 2).map((c) => runGroundedSearch(c.name, c.prompt)));
  const batch2 = await Promise.all(clusters.slice(2, 4).map((c) => runGroundedSearch(c.name, c.prompt)));
  const searchResults = [...batch1, ...batch2];

  const allRawSources = searchResults.flatMap((r) => r.rawSources);
  console.log(`[Phase C] Résolution et vérification HTTP de ${allRawSources.length} URLs brutes...`);
  const verifiedCatalog = await resolveInBatches(allRawSources, 10);
  console.log(`[Phase C] ${verifiedCatalog.length} deep links vérifiés (non-404, non-racine).`);

  if (verifiedCatalog.length < 10) {
    throw new Error(`Trop peu de sources vérifiées (${verifiedCatalog.length}). Abandon pour éviter une veille sous-sourcée.`);
  }

  // Phase D : Synthèse éditoriale structurée JSON
  console.log(`[Phase D] Génération structurée de la veille par Gemini (réflexion cible: ${SYNTHESIS_THINKING_LEVEL})...`);
  const profileContext = readContextFile('profile_context.md');

  let parsedOutput = null;
  let synthesisModelUsed = '';
  let synthesisThinkingUsed = '';
  let extraWarning = '';

  for (let pass = 1; pass <= 2; pass++) {
    const prompt = buildSynthesisPrompt({
      timeInfo,
      profileContext,
      excludedTitles,
      searchResults,
      verifiedCatalog,
      extraWarning,
    });

    const payload = {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.35,
        maxOutputTokens: 32768,
        responseMimeType: 'application/json',
      },
    };

    const { model, thinkingLevel, data } = await callGemini(payload, SYNTHESIS_MODEL_CHAIN, SYNTHESIS_THINKING_LEVEL);
    synthesisModelUsed = model;
    synthesisThinkingUsed = thinkingLevel;
    const rawText = extractCandidateText(data);
    let jsonObj;
    try {
      jsonObj = JSON.parse(rawText);
    } catch {
      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
      jsonObj = JSON.parse(cleaned);
    }

    const candidateResult = normalizeAndValidateOutput(jsonObj, timeInfo.sessionId, verifiedCatalog);
    const forbidden = findForbiddenTerms(candidateResult);
    console.log(`[Phase D] Passe ${pass} (${model} | thinking=${thinkingLevel}) -> ${candidateResult.items.length} items valides, termes interdits: ${forbidden.length}`);

    if (forbidden.length > 0 && pass === 1) {
      extraWarning = `Ta précédente génération contenait des termes interdits (${forbidden.join(', ')}). Supprime absolument toute référence à la logistique, aux entrepôts, aux conteneurs ou à DARON GROUP.`;
      continue;
    }

    parsedOutput = candidateResult;
    break;
  }

  if (!parsedOutput || parsedOutput.items.length < 6) {
    throw new Error(`Nombre d'éléments valides insuffisant après validation (${parsedOutput?.items?.length || 0}).`);
  }

  const sessionData = {
    id: timeInfo.sessionId,
    date: timeInfo.sessionDate,
    generated_at: timeInfo.generatedAt,
    week_label: timeInfo.weekLabel,
    is_archived: false,
    newsjacking: {
      title: parsedOutput.newsjackingTitle,
    },
  };

  const modelsInfo = `Recherche: ${searchSummaryModels} | Synthèse: ${synthesisModelUsed} (${synthesisThinkingUsed})`;
  console.log(`[Phase E] Validation OK : ${parsedOutput.items.length} sujets prêts. ${modelsInfo}`);

  if (DRY_RUN) {
    console.log('[DRY_RUN] Aperçu session :', JSON.stringify(sessionData, null, 2));
    console.log('[DRY_RUN] Titres générés :');
    parsedOutput.items.forEach((it, i) => console.log(`  ${i + 1}. [${it.type}|${it.account}|${it.funnel}] ${it.title} (${it.sources.length} sources)`));
    await writeGithubSummary(sessionData, parsedOutput.items, modelsInfo);
    return;
  }

  // Phase F : Insertion idempotente dans Supabase
  console.log(`[Phase F] Insertion de ${sessionData.id} dans Supabase...`);
  await supabase.from('ideas').delete().eq('session_id', sessionData.id);
  await supabase.from('sessions').delete().eq('id', sessionData.id);

  const { error: insertSessErr } = await supabase.from('sessions').insert(sessionData);
  if (insertSessErr) {
    throw new Error(`Erreur insertion session Supabase : ${insertSessErr.message}`);
  }

  const { error: insertIdeasErr } = await supabase.from('ideas').insert(parsedOutput.items);
  if (insertIdeasErr) {
    throw new Error(`Erreur insertion idées Supabase : ${insertIdeasErr.message}`);
  }

  const { count, error: countErr } = await supabase
    .from('ideas')
    .select('*', { count: 'exact', head: true })
    .eq('session_id', sessionData.id);

  if (countErr) {
    throw new Error(`Erreur vérification insertion Supabase : ${countErr.message}`);
  }

  console.log(`[Phase F] Succès ! Session ${sessionData.id} confirmée avec ${count} idées en base.`);
  await writeGithubSummary(sessionData, parsedOutput.items, modelsInfo);
}

main().catch((err) => {
  console.error('ÉCHEC VEILLE AUTOMATIQUE :', err);
  process.exit(1);
});
