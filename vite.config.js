import { env } from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
const productionCsp = {
  name: 'production-csp',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      return html.replace(
        '</head>',
        `    <meta http-equiv="Content-Security-Policy" content="script-src 'self'">\n  </head>`,
      )
    },
  },
}

const isNetlifyDev = env.NETLIFY_DEV === 'true'

export default defineConfig(({ command }) => ({
  server: command === 'serve' && isNetlifyDev ? { hmr: false } : undefined,
  plugins: [react(), ...(command === 'build' ? [productionCsp] : [])],
}))
