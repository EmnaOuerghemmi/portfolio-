/** Client de l'assistant RAG : appelle /api/chat et lit le flux NDJSON. */

export interface AssistantSource {
  label: string;
  doc: string;
  anchor: string;
}

export interface AssistantTurn {
  role: "user" | "assistant";
  content: string;
}

type StreamEvent =
  | { type: "sources"; sources: AssistantSource[] }
  | { type: "delta"; text: string }
  | { type: "done" }
  | { type: "error"; message: string };

export class AssistantError extends Error {}

const OPEN_EVENT = "assistant:open";

/** Ouvre le panneau de l'assistant depuis n'importe quel composant. */
export function openAssistant() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onAssistantOpen(handler: () => void): () => void {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}

interface StreamHandlers {
  signal?: AbortSignal;
  onSources?: (sources: AssistantSource[]) => void;
  onText: (text: string) => void;
}

export async function streamAnswer(turns: AssistantTurn[], { signal, onSources, onText }: StreamHandlers) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ messages: turns }),
    signal,
  });

  if (!response.ok || !response.body) {
    let message = "L'assistant est indisponible pour le moment. Réessayez un peu plus tard.";
    try {
      const data = (await response.json()) as { error?: string };
      if (data.error) message = data.error;
    } catch {
      /* réponse non JSON : message par défaut */
    }
    throw new AssistantError(message);
  }

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";

  /** Traite une ligne ; renvoie true quand la réponse est terminée (« done »). */
  const handle = (line: string): boolean => {
    if (!line.trim()) return false;
    const event = JSON.parse(line) as StreamEvent;
    if (event.type === "sources") onSources?.(event.sources);
    else if (event.type === "delta") onText(event.text);
    else if (event.type === "error") throw new AssistantError(event.message);
    return event.type === "done";
  };

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += value;
    let newline = buffer.indexOf("\n");
    while (newline >= 0) {
      if (handle(buffer.slice(0, newline))) {
        // Réponse complète : on rend la main tout de suite, et on lit la fin du flux
        // en arrière-plan sans l'annuler (le serveur peut encore finaliser la requête).
        void drain(reader);
        return;
      }
      buffer = buffer.slice(newline + 1);
      newline = buffer.indexOf("\n");
    }
  }
  handle(buffer);
}

async function drain(reader: ReadableStreamDefaultReader<string>) {
  try {
    for (;;) {
      const { done } = await reader.read();
      if (done) return;
    }
  } catch {
    /* connexion fermée : rien à faire */
  }
}
