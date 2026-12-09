import { handleChat } from "../server/chat-handler.js";

export default {
  fetch(request: Request): Promise<Response> {
    return handleChat(request, {
      apiKey: process.env.GEMINI_API_KEY,
      model: process.env.GEMINI_MODEL,
      notify: {
        resendApiKey: process.env.RESEND_API_KEY,
        to: process.env.NOTIFY_EMAIL,
        from: process.env.NOTIFY_FROM,
      },
    });
  },
};
