import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent, ReactNode } from "react";
import { ArrowUp, RotateCcw, Square, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { AssistantError, onAssistantOpen, streamAnswer } from "@/lib/assistant";
import type { AssistantSource, AssistantTurn } from "@/lib/assistant";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  status?: "streaming" | "done" | "stopped" | "error";
  sources?: AssistantSource[];
}

const SUGGESTIONS = [
  "Quelle est son expérience en IA ?",
  "Parle-moi du projet PIQBIT",
  "Quelles technologies maîtrise-t-elle ?",
  "Est-elle disponible ?",
  "Pourquoi la recruter ?",
];

const HINT_KEY = "assistant-hint-seen";
const MAX_CHARS = 800;

/* ------------------------------------------------------------------ */
/* Rendu « markdown léger » : paragraphes, listes, **gras** et liens.  */
/* ------------------------------------------------------------------ */

const INLINE =
  /(\*\*[^*\n]+\*\*|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\b(?:lesrangs\.com|github\.com\/[\w./-]+|linkedin\.com\/in\/[\w-]+))/g;

function renderInline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (!part) return null;
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    if (part.startsWith("**")) return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;

    const trimmed = part.replace(/[.,;:!?]+$/, "");
    const trailing = part.slice(trimmed.length);
    const isEmail = trimmed.includes("@") && !trimmed.startsWith("http");
    const href = isEmail ? `mailto:${trimmed}` : trimmed.startsWith("http") ? trimmed : `https://${trimmed}`;
    return (
      <Fragment key={i}>
        <a
          href={href}
          {...(isEmail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          className="underline decoration-pen decoration-2 underline-offset-[3px] hover:text-pen break-words"
        >
          {trimmed}
        </a>
        {trailing}
      </Fragment>
    );
  });
}

/** Filet de sécurité : retire une mention « SOURCES: 2, 5 » restée en fin de réponse. */
const TRAILING_SOURCES = /\s*\**\s*sources?\s*\**\s*:\s*\**\s*(?:\d[\d,\s]*|aucune|none)\s*$/i;

function RichText({ text: raw }: { text: string }) {
  const text = raw.replace(TRAILING_SOURCES, "");
  const blocks: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let paragraph: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) blocks.push(<p key={blocks.length}>{renderInline(paragraph.join(" "))}</p>);
    paragraph = [];
  };
  const flushList = () => {
    if (!list) return;
    const Tag = list.ordered ? "ol" : "ul";
    blocks.push(
      <Tag key={blocks.length} className={cn("space-y-1.5 pl-5", list.ordered ? "list-decimal" : "list-[square] marker:text-pen")}>
        {list.items.map((item, i) => (
          <li key={i} className="pl-1">{renderInline(item)}</li>
        ))}
      </Tag>,
    );
    list = null;
  };

  for (const raw of text.split("\n")) {
    const line = raw.trim();
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    const numbered = line.match(/^\d+[.)]\s+(.*)$/);
    if (bullet || numbered) {
      flushParagraph();
      const ordered = Boolean(numbered);
      if (!list || list.ordered !== ordered) {
        flushList();
        list = { ordered, items: [] };
      }
      list.items.push((bullet ?? numbered)![1]);
    } else if (!line) {
      flushParagraph();
      flushList();
    } else {
      flushList();
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();
  return <>{blocks}</>;
}

/* ------------------------------------------------------------------ */

function BubbleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5.5 8.5c.6-2.6 3.4-4 10.2-4.1 7.4-.1 10.6 1.5 10.9 5.4.3 4-.2 7.6-1.6 9.4-1.5 1.9-5.2 2.4-9.6 2.3l-5.9 5.1.6-5.4c-3.4-.6-4.9-2.3-5.1-5.6-.1-2.6.1-5.1.5-7.1Z" />
      <path d="M11 12.6h.01M16 12.4h.01M21 12.6h.01" strokeWidth="3.2" />
    </svg>
  );
}

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [hint, setHint] = useState(false);

  const idRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const stickToBottom = useRef(true);
  const wasOpen = useRef(false);

  const openPanel = useCallback(() => {
    setOpen(true);
    setHint(false);
    try {
      localStorage.setItem(HINT_KEY, "1");
    } catch {
      /* stockage indisponible */
    }
  }, []);

  // Ouverture depuis un autre composant (ex. section Contact).
  useEffect(() => onAssistantOpen(openPanel), [openPanel]);

  // Petite note d'invitation, une seule fois par visiteur.
  useEffect(() => {
    let seen = true;
    try {
      seen = localStorage.getItem(HINT_KEY) === "1";
    } catch {
      /* stockage indisponible */
    }
    if (seen) return;
    const timer = window.setTimeout(() => setHint(true), 6000);
    return () => window.clearTimeout(timer);
  }, []);

  // Focus : champ de saisie à l'ouverture (le panneau lui-même sur mobile, pour ne pas
  // ouvrir le clavier d'emblée), bouton flottant à la fermeture.
  useEffect(() => {
    if (open) {
      if (window.matchMedia("(min-width: 640px)").matches) inputRef.current?.focus();
      else panelRef.current?.focus();
    }
    else if (wasOpen.current) launcherRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Défilement automatique, sauf si le visiteur est remonté lire plus haut.
  useEffect(() => {
    const list = listRef.current;
    if (list && stickToBottom.current) list.scrollTop = list.scrollHeight;
  }, [messages, open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const ask = async (question: string, base: Message[] = messages) => {
    const text = question.trim().slice(0, MAX_CHARS);
    if (!text || busy) return;

    // Historique : on écarte les échanges en erreur (question + réponse).
    const history: AssistantTurn[] = [];
    base.forEach((m, i) => {
      if (m.role === "assistant" && (m.status === "error" || !m.content)) return;
      if (m.role === "user" && base[i + 1]?.status === "error") return;
      history.push({ role: m.role, content: m.content });
    });

    const userMessage: Message = { id: ++idRef.current, role: "user", content: text };
    const botId = ++idRef.current;
    setMessages([...base, userMessage, { id: botId, role: "assistant", content: "", status: "streaming" }]);
    setInput("");
    setBusy(true);
    stickToBottom.current = true;
    if (inputRef.current) inputRef.current.style.height = "";

    const patch = (fn: (m: Message) => Message) =>
      setMessages((prev) => prev.map((m) => (m.id === botId ? fn(m) : m)));

    const controller = new AbortController();
    abortRef.current = controller;
    let answer = "";
    try {
      await streamAnswer([...history, { role: "user", content: text }], {
        signal: controller.signal,
        onSources: (sources) => patch((m) => ({ ...m, sources })),
        onText: (chunk) => {
          answer += chunk;
          patch((m) => ({ ...m, content: m.content + chunk }));
        },
      });
      patch((m) => ({ ...m, status: "done" }));
      setAnnouncement(answer);
    } catch (error) {
      if (controller.signal.aborted) {
        patch((m) => ({ ...m, status: "stopped" }));
      } else {
        const message =
          error instanceof AssistantError
            ? error.message
            : "Impossible de joindre l'assistant. Vérifiez votre connexion et réessayez.";
        patch((m) => ({ ...m, status: "error", content: message, sources: undefined }));
        setAnnouncement(message);
      }
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  };

  const retry = (errorId: number) => {
    const index = messages.findIndex((m) => m.id === errorId);
    const question = messages[index - 1];
    if (index < 1 || question?.role !== "user") return;
    void ask(question.content, messages.slice(0, index - 1));
  };

  const reset = () => {
    abortRef.current?.abort();
    setMessages([]);
    setAnnouncement("");
    inputRef.current?.focus();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(input);
  };

  const onInputKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void ask(input);
    }
  };

  const onSourceClick = () => {
    if (window.matchMedia("(max-width: 639px)").matches) setOpen(false);
  };

  return (
    <>
      {/* Bouton flottant + note d'invitation */}
      {!open && (
        <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3">
          {hint && (
            <div className="sticky-note relative w-[210px] rotate-[-2deg] px-4 pt-3 pb-3.5 text-left">
              <button
                type="button"
                onClick={() => setHint(false)}
                aria-label="Masquer l'invitation"
                className="absolute top-1.5 right-1.5 grid place-items-center w-6 h-6 rounded-full hover:bg-black/10"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <p className="font-hand text-[1.35rem] leading-[1.1] pr-4">Une question sur mon parcours ?</p>
              <p className="mt-1 text-[13px] leading-snug">Mon assistant IA vous répond à partir de mon CV.</p>
            </div>
          )}
          <button
            ref={launcherRef}
            type="button"
            onClick={openPanel}
            aria-haspopup="dialog"
            aria-expanded={false}
            className="btn btn-ink !px-4 sm:!px-5 !py-3 !rounded-full"
          >
            <BubbleIcon className="!w-6 !h-6" />
            <span className="hidden sm:inline">Demander à mon assistant</span>
            <span className="sm:hidden sr-only">Demander à mon assistant IA</span>
          </button>
        </div>
      )}

      {open && (
        <section
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="false"
          aria-labelledby="assistant-title"
          className={cn(
            "fixed z-[55] flex flex-col bg-card text-foreground outline-none",
            "inset-0 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-[min(410px,calc(100vw-2.5rem))] sm:h-[min(640px,calc(100dvh-2.5rem))]",
            "sm:border-2 sm:border-foreground sm:shadow-[7px_7px_0_hsl(var(--shadow-ink))] sm:wobbly-sm",
          )}
        >
          <header className="flex items-start justify-between gap-3 px-5 pt-4 pb-3.5 border-b-2 border-dashed border-foreground/20">
            <div>
              <p className="kicker flex items-center gap-2">
                <span className="status-dot !w-[7px] !h-[7px]" aria-hidden="true" />
                Assistant IA · RAG
              </p>
              <h2 id="assistant-title" className="font-serif text-[1.55rem] leading-tight tracking-[-0.02em] mt-1">
                Une question sur <em className="text-pen">Emna</em> ?
              </h2>
            </div>
            <div className="flex items-center gap-2 pt-1">
              {messages.length > 0 && (
                <button type="button" onClick={reset} className="icon-btn !w-9 !h-9" aria-label="Nouvelle conversation" title="Nouvelle conversation">
                  <RotateCcw />
                </button>
              )}
              <button type="button" onClick={() => setOpen(false)} className="icon-btn !w-9 !h-9" aria-label="Fermer l'assistant">
                <X />
              </button>
            </div>
          </header>

          <div
            ref={listRef}
            onScroll={(e) => {
              const el = e.currentTarget;
              stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
            }}
            className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 space-y-5"
          >
            {messages.length === 0 ? (
              <div>
                <p className="font-hand text-[1.75rem] leading-none text-pen -rotate-1 origin-left">Bonjour !</p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  Je réponds à vos questions sur le parcours, les projets et les compétences d'Emna, à partir de son CV et de son
                  portfolio.
                </p>
                <p className="kicker mt-7 mb-3">Pour commencer</p>
                <ul className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => void ask(s)}
                        className="chip !font-sans !text-[13px] !leading-snug text-left hover:!border-pen hover:text-pen transition-colors"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              messages.map((m) =>
                m.role === "user" ? (
                  <div key={m.id} className="flex justify-end">
                    <p className="max-w-[85%] bg-foreground text-background wobbly-sm px-4 py-2.5 text-[15px] leading-snug whitespace-pre-wrap break-words">
                      {m.content}
                    </p>
                  </div>
                ) : (
                  <div key={m.id} className="max-w-[94%]">
                    <p className="kicker mb-1.5">Assistant</p>
                    {m.status === "error" ? (
                      <div className="text-[15px] leading-relaxed text-pen">
                        <p>{m.content}</p>
                        <button type="button" onClick={() => retry(m.id)} disabled={busy} className="btn btn-paper btn-sm mt-3 disabled:opacity-50">
                          <RotateCcw /> Réessayer
                        </button>
                      </div>
                    ) : m.content ? (
                      <div className="text-[15px] leading-relaxed space-y-2.5 break-words">
                        <RichText text={m.content} />
                        {m.status === "streaming" && (
                          <span aria-hidden="true" className="inline-block w-[7px] h-[1.05em] -mb-[3px] bg-pen animate-pulse motion-reduce:animate-none" />
                        )}
                        {m.status === "stopped" && <p className="text-[13px] italic text-muted-foreground">Réponse interrompue.</p>}
                      </div>
                    ) : m.status === "stopped" ? (
                      <p className="text-[13px] italic text-muted-foreground">Réponse interrompue.</p>
                    ) : (
                      <p className="font-hand text-[1.3rem] text-muted-foreground">
                        Je feuillette le carnet<span className="inline-flex w-6 animate-pulse motion-reduce:animate-none">…</span>
                      </p>
                    )}
                    {m.status === "done" && m.sources && m.sources.length > 0 && (
                      <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <span className="kicker !text-[10px]">Sources</span>
                        {m.sources.map((s) => (
                          <a key={`${s.doc}-${s.label}`} href={s.anchor} onClick={onSourceClick} className="link-mono !text-[10.5px] !tracking-[0.1em]">
                            {s.doc} · {s.label}
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                ),
              )
            )}
          </div>

          <form onSubmit={onSubmit} className="px-5 pt-3 pb-4 border-t-2 border-foreground/80">
            <div className="flex items-end gap-3">
              <label htmlFor="assistant-input" className="sr-only">
                Votre question
              </label>
              <textarea
                id="assistant-input"
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={MAX_CHARS}
                onChange={(e) => {
                  setInput(e.target.value);
                  e.target.style.height = "auto";
                  e.target.style.height = `${Math.min(e.target.scrollHeight, 128)}px`;
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Posez votre question…"
                className="field flex-1 resize-none max-h-32 !py-2 text-[15px] leading-snug"
              />
              {busy ? (
                <button type="button" onClick={() => abortRef.current?.abort()} className="btn btn-paper btn-sm !px-3" aria-label="Arrêter la réponse">
                  <Square className="!w-3.5 !h-3.5 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="btn btn-ink btn-sm !px-3 disabled:opacity-40 disabled:pointer-events-none"
                  aria-label="Envoyer la question"
                >
                  <ArrowUp />
                </button>
              )}
            </div>
            <p className="mt-2.5 text-[11px] leading-snug text-muted-foreground">
              Merci de ne pas saisir d'informations personnelles.
            </p>
          </form>

          <p className="sr-only" aria-live="polite">
            {announcement}
          </p>
        </section>
      )}
    </>
  );
}
