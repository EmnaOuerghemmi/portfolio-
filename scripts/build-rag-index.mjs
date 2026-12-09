#!/usr/bin/env node
/**
 * Construit l'index RAG de l'assistant à partir de knowledge/*.md.
 *
 *   npm run rag:build
 *
 * - Chaque section « ## » d'un fichier devient un passage.
 * - Avec GEMINI_API_KEY (variable d'environnement ou .env.local), chaque passage
 *   est vectorisé par Gemini ; les vecteurs de passages inchangés sont réutilisés.
 * - Sans clé, l'index reste utilisable en recherche lexicale (BM25) seule.
 *
 * Sortie : server/knowledge-index.js (généré, à committer).
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { GoogleGenAI } from "@google/genai";

const ROOT = new URL("../", import.meta.url);
const KNOWLEDGE_DIR = new URL("knowledge/", ROOT);
const OUTPUT = new URL("server/knowledge-index.js", ROOT);

const EMBED_MODEL = "gemini-embedding-2";
const DIMENSIONS = 768;
const BATCH_SIZE = 8;

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { meta: {}, body: raw };
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, "");
  }
  return { meta, body: raw.slice(match[0].length) };
}

function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
}

function chunkFile(fileName, raw) {
  const { meta, body } = parseFrontmatter(raw);
  const base = fileName.replace(/\.md$/, "");
  const doc = meta.title ?? base;
  const anchor = meta.anchor ?? "#top";
  const chunks = [];
  let current = null;

  const flush = () => {
    if (!current) return;
    const text = current.lines.join("\n").trim();
    if (text) {
      chunks.push({
        id: `${base}#${slugify(current.section)}`,
        doc,
        section: current.section,
        anchor,
        text,
        hash: createHash("sha256").update(`${EMBED_MODEL}|${DIMENSIONS}|${doc}|${current.section}|${text}`).digest("hex").slice(0, 16),
      });
    }
    current = null;
  };

  for (const line of body.split(/\r?\n/)) {
    const heading = line.match(/^##\s+(.+?)\s*$/);
    if (heading) {
      flush();
      current = { section: heading[1], lines: [] };
    } else if (current && !/^#\s/.test(line)) {
      current.lines.push(line);
    }
  }
  flush();
  return chunks;
}

const documentText = (chunk) => `title: ${chunk.doc} — ${chunk.section} | text: ${chunk.text}`;

function normalize(values) {
  const norm = Math.sqrt(values.reduce((sum, x) => sum + x * x, 0)) || 1;
  return values.map((x) => Number((x / norm).toFixed(5)));
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function withRetry(fn, label) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      const status = error?.status;
      // status undefined = erreur réseau (on réessaie) ; 0 = réponse inattendue (on abandonne).
      if (attempt >= 4 || (status !== undefined && status !== 429 && status < 500)) throw error;
      const wait = 2000 * 2 ** (attempt - 1);
      console.warn(`  ${label} : erreur ${status ?? ""} — nouvel essai dans ${wait / 1000}s`);
      await sleep(wait);
    }
  }
}

async function embedTexts(ai, texts) {
  // Un objet Content par texte : gemini-embedding-2 renvoie alors un vecteur par entrée.
  const response = await ai.models.embedContent({
    model: EMBED_MODEL,
    contents: texts.map((text) => ({ parts: [{ text }] })),
    config: { outputDimensionality: DIMENSIONS },
  });
  const vectors = (response.embeddings ?? []).map((e) => e.values ?? []);
  if (vectors.length !== texts.length || vectors.some((v) => v.length !== DIMENSIONS)) {
    throw Object.assign(new Error(`réponse inattendue (${vectors.length} vecteurs pour ${texts.length} textes)`), { status: 0 });
  }
  return vectors.map(normalize);
}

async function loadPreviousIndex() {
  try {
    const mod = await import(`${OUTPUT.href}?t=${Date.now()}`);
    return mod.default ?? null;
  } catch {
    return null;
  }
}

async function main() {
  const files = (await readdir(KNOWLEDGE_DIR)).filter((f) => f.endsWith(".md")).sort();
  if (files.length === 0) throw new Error("Aucun fichier .md dans knowledge/");

  const chunks = [];
  for (const file of files) {
    chunks.push(...chunkFile(file, await readFile(new URL(file, KNOWLEDGE_DIR), "utf8")));
  }
  const duplicate = chunks.find((c, i) => chunks.findIndex((o) => o.id === c.id) !== i);
  if (duplicate) throw new Error(`Section en double : ${duplicate.id}`);
  console.log(`RAG : ${chunks.length} passages extraits de ${files.length} fichiers.`);

  // Réutilise les vecteurs des passages inchangés.
  const previous = await loadPreviousIndex();
  const cache = new Map();
  if (previous?.embedding?.model === EMBED_MODEL && previous.embedding.dimensions === DIMENSIONS) {
    for (const c of previous.chunks ?? []) if (c.embedding) cache.set(c.hash, c.embedding);
  }
  for (const chunk of chunks) {
    const cached = cache.get(chunk.hash);
    if (cached) chunk.embedding = cached;
  }

  const missing = chunks.filter((c) => !c.embedding);
  const apiKey = process.env.GEMINI_API_KEY;
  if (missing.length > 0 && apiKey) {
    console.log(`RAG : vectorisation de ${missing.length} passage(s) avec ${EMBED_MODEL}…`);
    const ai = new GoogleGenAI({ apiKey });
    try {
      for (let i = 0; i < missing.length; i += BATCH_SIZE) {
        const batch = missing.slice(i, i + BATCH_SIZE);
        let vectors;
        try {
          vectors = await withRetry(() => embedTexts(ai, batch.map(documentText)), "lot");
        } catch (error) {
          if (error?.status !== 0) throw error;
          // Repli : un appel par passage.
          vectors = [];
          for (const chunk of batch) {
            vectors.push((await withRetry(() => embedTexts(ai, [documentText(chunk)]), chunk.id))[0]);
          }
        }
        batch.forEach((chunk, j) => (chunk.embedding = vectors[j]));
      }
    } catch (error) {
      console.warn(`RAG : vectorisation impossible (${error?.message ?? error}).`);
    }
  } else if (missing.length > 0) {
    console.warn("RAG : GEMINI_API_KEY absente — les passages nouveaux ou modifiés ne sont pas vectorisés.");
  }

  const complete = chunks.every((c) => c.embedding);
  if (!complete) {
    for (const c of chunks) delete c.embedding;
    console.warn("RAG : index en mode lexical seul (BM25). Relancez « npm run rag:build » avec GEMINI_API_KEY pour la recherche sémantique.");
  }

  const index = {
    version: 1,
    builtAt: new Date().toISOString(),
    embedding: complete ? { model: EMBED_MODEL, dimensions: DIMENSIONS } : null,
    chunks,
  };

  const header = { ...index, chunks: undefined };
  const lines = chunks.map((c) => `    ${JSON.stringify(c)},`);
  const source = [
    "// Généré par scripts/build-rag-index.mjs à partir de knowledge/*.md — ne pas modifier à la main.",
    "export default {",
    `  version: ${header.version},`,
    `  builtAt: ${JSON.stringify(header.builtAt)},`,
    `  embedding: ${JSON.stringify(header.embedding)},`,
    "  chunks: [",
    ...lines,
    "  ],",
    "};",
    "",
  ].join("\n");
  await writeFile(OUTPUT, source, "utf8");
  console.log(`RAG : index écrit (${complete ? `hybride ${EMBED_MODEL}` : "lexical"}) → server/knowledge-index.js`);
}

main().catch((error) => {
  console.error(`RAG : échec — ${error?.message ?? error}`);
  process.exit(1);
});
