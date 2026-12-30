import type { AnswerSource, KnowledgeChunk, KnowledgeIndex } from "./rag-types.js";

/**
 * Recherche hybride sur la base de connaissances :
 *  - BM25 (lexical) : robuste sur les noms propres et les technos (LiveKit, pgvector…) ;
 *  - similarité cosinus sur les embeddings Gemini (sémantique, multilingue) ;
 * les deux classements sont fusionnés par Reciprocal Rank Fusion (RRF).
 */

/** Passage toujours fourni au modèle : il situe qui est Emna. */
export const CORE_CHUNK_ID = "01-profil#qui-est-emna";

const STOPWORDS = new Set(
  (
    // français
    "au aux avec ce ces cet cette dans de des du elle elles en est et etre eux il ils je la le les leur leurs lui ma mais me meme mes moi mon ne nos notre nous on ou par pas pour qu que qui sa se ses son sur ta te tes toi ton tu un une vos votre vous " +
    "as avez avons ont sont suis etait etaient fait faire peut peux quel quelle quels quelles quoi comment combien parle parlez dis dites tres plus aussi bien ca cela " +
    "deja utilise utiliser travaille sait connait cest quoi chez avoir etre " +
    // anglais
    "a an and are as at be but by can could did do does for from has have her hers how in is it its me my of on or she tell that the their them they this to was were what when where which who why will with would you your about"
  ).split(/\s+/),
);

/** Variantes d'écriture ramenées à un seul jeton. */
const ALIASES: Array<[RegExp, string]> = [
  [/\bles\s*rangs\b/gi, " lesrangs "],
  [/\banalyse\s*dash\s*ai\b/gi, " dashy "],
  [/\bpi\s*q\s*bit\b/gi, " piqbit "],
  [/\b(dali\s*store|dali\s*montre|cousin\s*store)\b/gi, " dalistore "],
];

/** Équivalences anglais → français pour la recherche lexicale (après racinisation). */
const SYNONYMS: Record<string, string[]> = {
  skill: ["competence"],
  project: ["projet"],
  internship: ["stage"],
  job: ["emploi", "poste"],
  available: ["disponible"],
  availability: ["disponible"],
  salary: ["salaire", "pretention"],
  remote: ["teletravail"],
  education: ["formation"],
  degree: ["diplome"],
  school: ["formation", "ecole"],
  university: ["formation"],
  language: ["langue"],
  phone: ["telephone"],
  email: ["mail", "contact"],
  hire: ["recruter"],
  strength: ["fort"],
  certificate: ["certification"],
  experience: ["experience", "parcours"],
  ai: ["ia"],
  study: ["formation", "diplome", "etude"],
  studied: ["formation", "diplome", "etude"],
  graduate: ["diplome"],
  graduated: ["diplome"],
  speak: ["langue"],
  contract: ["contrat"],
  freelancer: ["freelance"],
  stack: ["technologie"],
  technologie: ["technologie"],
  techno: ["technologie"],
};

function stem(word: string): string {
  if (word.length > 4 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

export function tokenize(text: string): string[] {
  let t = text;
  for (const [pattern, replacement] of ALIASES) t = t.replace(pattern, replacement);
  t = t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  return t
    .split(/[^a-z0-9+#]+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
    .map(stem);
}

interface Bm25Model {
  docs: Array<{ tf: Map<string, number>; length: number; title: Set<string> }>;
  df: Map<string, number>;
  avgLength: number;
}

const bm25Cache = new WeakMap<KnowledgeIndex, Bm25Model>();

function getBm25(index: KnowledgeIndex): Bm25Model {
  const cached = bm25Cache.get(index);
  if (cached) return cached;

  const df = new Map<string, number>();
  const docs = index.chunks.map((chunk) => {
    const title = new Set(tokenize(chunk.section));
    const tokens = tokenize(`${chunk.doc} ${chunk.text}`);
    const tf = new Map<string, number>();
    for (const token of tokens) tf.set(token, (tf.get(token) ?? 0) + 1);
    for (const token of new Set([...tf.keys(), ...title])) df.set(token, (df.get(token) ?? 0) + 1);
    return { tf, length: tokens.length, title };
  });
  const avgLength = docs.reduce((sum, d) => sum + d.length, 0) / Math.max(docs.length, 1);
  const model = { docs, df, avgLength };
  bm25Cache.set(index, model);
  return model;
}

/** BM25 sur le corps du passage + bonus quand un terme figure dans le titre de section. */
function bm25Scores(index: KnowledgeIndex, query: string): number[] {
  const { docs, df, avgLength } = getBm25(index);
  const k1 = 1.2;
  const b = 0.5;
  const titleWeight = 2;
  const n = docs.length;

  const terms = new Set<string>();
  for (const token of tokenize(query)) {
    terms.add(token);
    for (const synonym of SYNONYMS[token] ?? []) terms.add(synonym);
  }

  return docs.map(({ tf, length, title }) => {
    let score = 0;
    for (const term of terms) {
      const docFreq = df.get(term);
      if (!docFreq) continue;
      const idf = Math.log(1 + (n - docFreq + 0.5) / (docFreq + 0.5));
      const freq = tf.get(term) ?? 0;
      if (freq) score += (idf * freq * (k1 + 1)) / (freq + k1 * (1 - b + (b * length) / avgLength));
      if (title.has(term)) score += titleWeight * idf;
    }
    return score;
  });
}

export function normalize(vector: number[]): number[] {
  const norm = Math.sqrt(vector.reduce((sum, x) => sum + x * x, 0)) || 1;
  return vector.map((x) => x / norm);
}

function dot(a: number[], b: number[]): number {
  let sum = 0;
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) sum += a[i] * b[i];
  return sum;
}

/** Retourne les indices triés par score décroissant (scores <= minScore exclus). */
function rankBy(scores: number[], minScore: number): number[] {
  return scores
    .map((score, i) => ({ score, i }))
    .filter(({ score }) => score > minScore)
    .sort((a, b) => b.score - a.score)
    .map(({ i }) => i);
}

export interface RetrievedChunk extends KnowledgeChunk {
  /** Passage clairement pertinent (proche du meilleur score) : affiché comme source. */
  strong: boolean;
}

/**
 * Sélectionne les passages les plus pertinents pour une question.
 * @param queryEmbedding vecteur normalisé de la question, ou null (recherche lexicale seule).
 */
export function retrieve(
  index: KnowledgeIndex,
  query: string,
  queryEmbedding: number[] | null,
  k = 5,
): RetrievedChunk[] {
  const lexical = bm25Scores(index, query);
  const rankings: number[][] = [rankBy(lexical, 0)];
  const maxLexical = Math.max(0, ...lexical);
  const strong = lexical.map((score) => maxLexical > 0 && score >= 0.6 * maxLexical);

  if (queryEmbedding && index.embedding) {
    const similarities = index.chunks.map((chunk) =>
      chunk.embedding ? dot(chunk.embedding, queryEmbedding) : -1,
    );
    rankings.push(rankBy(similarities, -1));
    const maxSimilarity = Math.max(...similarities);
    similarities.forEach((sim, i) => {
      if (sim >= maxSimilarity - 0.03) strong[i] = true;
    });
  }

  // Reciprocal Rank Fusion
  const RRF_K = 60;
  const fused = new Map<number, number>();
  for (const ranking of rankings) {
    ranking.forEach((chunkIndex, rank) => {
      fused.set(chunkIndex, (fused.get(chunkIndex) ?? 0) + 1 / (RRF_K + rank + 1));
    });
  }

  const ranked = [...fused.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([i]) => ({ ...index.chunks[i], strong: strong[i] }));

  const coreIndex = index.chunks.findIndex((c) => c.id === CORE_CHUNK_ID);
  const selected = ranked.filter((c) => c.id !== CORE_CHUNK_ID).slice(0, k);
  return coreIndex >= 0 ? [{ ...index.chunks[coreIndex], strong: false }, ...selected] : selected;
}

/** Libellés courts et dédoublonnés des passages cités, pour l'affichage des sources. */
export function toSources(chunks: KnowledgeChunk[], max = 3): AnswerSource[] {
  const seen = new Set<string>();
  const sources: AnswerSource[] = [];
  for (const chunk of chunks) {
    let label = chunk.section.split(/\s[—(]\s?/)[0].trim();
    // « PIQBIT : détection des CV » → « Détection des CV » : le projet figure déjà dans le nom du document.
    const colon = label.indexOf(" : ");
    if (colon > 0) {
      const rest = label.slice(colon + 3).trim();
      label = rest.charAt(0).toUpperCase() + rest.slice(1);
    }
    if (label.length > 42) label = `${label.slice(0, 40).trimEnd()}…`;
    const key = `${chunk.doc}|${label}`;
    if (seen.has(key)) continue;
    seen.add(key);
    sources.push({ label, doc: chunk.doc, anchor: chunk.anchor });
    if (sources.length >= max) break;
  }
  return sources;
}
