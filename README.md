# Frederick Migano Portfolio

## Local development

```bash
npm install
npm run dev
```

## Chat assistant setup

The chat assistant uses Google's Gemini API with the `gemini-3.8-flash` model. Its free tier has usage limits, and Google may use free-tier prompts and responses to improve its products. Do not send sensitive information through the chat.

1. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/app/apikey).
2. For Netlify, add `GEMINI_API_KEY` under **Site configuration → Environment variables**, then redeploy. Keep the key server-side; never put it in a `VITE_` variable or frontend code.
3. For local chat testing, add this to the root `.env` file (which is gitignored):

   ```dotenv
   GEMINI_API_KEY=your-gemini-api-key
   ```

   Then run `npx netlify-cli dev` and open the local URL it prints (normally `http://localhost:8888/`). Netlify Dev disables Vite's React Fast Refresh to avoid its local content security policy blocking the inline refresh preamble. `npm run dev` alone serves the Vite site but does not run Netlify functions.

## Deployment

This project is ready for Netlify:

1. Create a free account at [netlify.com](https://www.netlify.com/).
2. Push this folder to GitHub and import the repository in Netlify. The included `netlify.toml` configures `npm run build`, `dist`, and the chat function.

The chat limits message size, conversation length, and response tokens, but the public endpoint can still receive repeated requests. Gemini free-tier usage is subject to Google's quotas and availability.

Vercel can host the static Vite build, but the included chat endpoint is a Netlify function and needs a Vercel-compatible function before it will work there.
