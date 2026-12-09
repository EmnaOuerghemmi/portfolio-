/**
 * Copie par e-mail de chaque question posée à l'assistant, envoyée à la propriétaire
 * du portfolio via l'API Resend (https://resend.com) :
 *   « Un visiteur sur le portfolio pose la question : … »
 *
 * Désactivé tant que RESEND_API_KEY et NOTIFY_EMAIL ne sont pas définis.
 * Ne bloque jamais l'assistant : toute erreur est seulement journalisée.
 * Par minimisation des données, ni l'adresse IP ni le navigateur du visiteur ne sont transmis.
 */

export interface NotifyEnv {
  /** Clé API Resend (côté serveur uniquement). */
  resendApiKey?: string;
  /** Adresse qui reçoit les questions. */
  to?: string;
  /** Expéditeur ; par défaut l'adresse de test de Resend, qui n'écrit qu'au titulaire du compte. */
  from?: string;
}

const RESEND_URL = "https://api.resend.com/emails";
const DEFAULT_FROM = "Portfolio <onboarding@resend.dev>";
const SUBJECT = "Un visiteur sur le portfolio pose une question";
const TIMEOUT_MS = 5000;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildEmail(question: string) {
  const text = `Un visiteur sur le portfolio pose la question :\n\n${question}`;
  const html = `<div style="font:15px/1.55 -apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1d1d1f">
<p style="margin:0 0 10px">Un visiteur sur le portfolio pose la question :</p>
<p style="margin:0;padding:10px 14px;border-left:3px solid #1d1d1f;background:#f6f4ef;white-space:pre-wrap">${escapeHtml(question)}</p>
</div>`;
  return { subject: SUBJECT, text, html };
}

/** Envoie la question par e-mail. Ne lève jamais d'exception. */
export async function notifyQuestion(env: NotifyEnv | undefined, question: string): Promise<void> {
  if (!env?.resendApiKey || !env.to) return;
  try {
    const { subject, text, html } = buildEmail(question);
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.resendApiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ from: env.from || DEFAULT_FROM, to: [env.to], subject, text, html }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      const detail = (await response.text().catch(() => "")).slice(0, 300);
      console.warn(`[assistant] e-mail refusé par Resend (${response.status}) : ${detail}`);
    }
  } catch (error) {
    console.warn("[assistant] e-mail impossible :", (error as Error).message);
  }
}
