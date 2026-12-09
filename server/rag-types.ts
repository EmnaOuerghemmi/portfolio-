/** Un passage de la base de connaissances (une section « ## » d'un fichier knowledge/*.md). */
export interface KnowledgeChunk {
  /** Identifiant stable : "<fichier>#<section-slug>". */
  id: string;
  /** Titre du document (frontmatter `title`), ex. « Expérience ». */
  doc: string;
  /** Titre de la section, ex. « PiQBIT — Projet de fin d'études (mars 2026 – août 2026) ». */
  section: string;
  /** Ancre de la section du portfolio correspondante, ex. « #experience ». */
  anchor: string;
  /** Texte du passage (sans le titre de section). */
  text: string;
  /** Empreinte du texte indexé : permet de réutiliser un embedding inchangé. */
  hash: string;
  /** Vecteur normalisé (présent seulement si l'index a été construit avec une clé Gemini). */
  embedding?: number[];
}

export interface KnowledgeIndex {
  version: 1;
  builtAt: string;
  /** Modèle d'embedding utilisé pour les passages ; null = recherche lexicale seule. */
  embedding: { model: string; dimensions: number } | null;
  chunks: KnowledgeChunk[];
}

/** Source renvoyée au client pour afficher « Sources » sous une réponse. */
export interface AnswerSource {
  label: string;
  doc: string;
  anchor: string;
}
