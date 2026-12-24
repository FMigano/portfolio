# Frederick Migano Portfolio

## Local development

```bash
npm install
npm run dev
```

## Free deployment

This project is ready for Netlify:

1. Create a free account at [netlify.com](https://www.netlify.com/).
2. Push this folder to GitHub and import the repository in Netlify. The included `netlify.toml` configures `npm run build`, `dist`, and the chat function.
3. In Netlify, add `OPENAI_API_KEY` under **Site configuration → Environment variables**, then redeploy. Keep the key in the server environment; never put it in a `VITE_` variable or frontend code.
4. Optionally set `OPENAI_MODEL` to a model available to your OpenAI project. The function defaults to `gpt-4o-mini`.

For local chat testing, put `OPENAI_API_KEY` in a root `.env` file (which is gitignored), then run `npx netlify-cli dev`. `npm run dev` alone serves the Vite site but does not run Netlify functions.

Set an API usage budget in your OpenAI project before making the public chat available. The chat limits message size, conversation length, and response tokens, but the public endpoint can still receive repeated requests.

Vercel can host the static Vite build, but the included chat endpoint is a Netlify function and needs a Vercel-compatible function before it will work there.
