# Portfolio — Emna Ouerghemmi

## Assistant IA (RAG)

Un assistant répond aux questions des visiteurs sur le profil et les projets d'Emna, à partir d'une base de connaissances.

| Élément | Rôle |
|---|---|
| `knowledge/*.md` | Base de connaissances (une section `##` = un passage). À mettre à jour quand le CV change. |
| `scripts/build-rag-index.mjs` | Découpe les passages et les vectorise avec Gemini (`gemini-embedding-2`) → `server/knowledge-index.js`. Lancé par `npm run rag:build` et avant chaque `npm run build`. Sans clé, l'index reste en recherche lexicale (BM25). |
| `server/rag.ts` | Recherche hybride : BM25 + similarité cosinus, fusionnées par Reciprocal Rank Fusion. |
| `server/chat-handler.ts` | Récupère les passages, interroge Gemini en streaming (NDJSON) et renvoie les sources citées. |
| `api/chat.ts` | Fonction Vercel `POST /api/chat` (la clé reste côté serveur). En dev, Vite sert la même route. |
| `src/components/Assistant.tsx` | Fenêtre de chat du site. |

**Enrichir la base de connaissances**

- Ajouter ou modifier un fichier `knowledge/NN-sujet.md` : un en-tête `title` / `anchor` (section du site vers laquelle pointent les sources), puis une section `## Projet : sujet` par thème, avec une idée par section et une centaine à quelques centaines de mots.
- Préfixer chaque titre de section par le nom du projet (« PIQBIT : … », « Dashy : … ») : la recherche donne plus de poids aux mots du titre.
- N'écrire que des faits vérifiables (chiffres, choix techniques et leurs raisons) ; l'assistant ne répond qu'à partir de ces fichiers.
- Relancer `npm run rag:build` (ou redéployer sur Vercel) : seuls les passages nouveaux ou modifiés sont revectorisés.

**Configuration**

- En local : copier `.env.example` en `.env.local` et y mettre `GEMINI_API_KEY`, puis `npm run rag:build` et `npm run dev`.
- Sur Vercel : ajouter la variable d'environnement `GEMINI_API_KEY` (et éventuellement `GEMINI_MODEL`) dans les réglages du projet, puis redéployer.

**Copie des questions par e-mail** (`server/notify.ts`)

Chaque question posée à l'assistant est envoyée par e-mail via [Resend](https://resend.com) : « Un visiteur sur le portfolio pose la question : … ». Rien n'est affiché au visiteur ; ni son adresse IP ni son navigateur ne sont transmis. L'envoi part en parallèle de la réponse et ne la ralentit pas ; s'il échoue, l'assistant fonctionne quand même.

- Créer un compte Resend (offre gratuite : 100 e-mails par jour) et une clé API.
- Ajouter `RESEND_API_KEY` et `NOTIFY_EMAIL` (l'adresse du compte Resend) dans les variables d'environnement Vercel, puis redéployer.
- Pour écrire à une autre adresse, vérifier un domaine dans Resend et définir `NOTIFY_FROM`.

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
