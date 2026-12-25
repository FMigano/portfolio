const portfolioFacts = `
Frederick Allen Migano is a fourth-year Information Technology student at National University - Dasmarinas, majoring in Mobile and Web Development. He is based in Dasmarinas, Cavite, Philippines.

Projects:
- iBorrow is a community library app for finding books, requesting loans and returns, and tracking due dates. Its stack includes Flutter, Supabase, and SQLite.
- Re:Devs is a developer community for sharing posts, tutorials, and questions, with voting, bookmarks, discussions, and AI-assisted writing and discovery. Its stack includes Flutter, Firebase, and Dart.
- Lexia Community is a support app for families of children with dyslexia, connecting parents with families and professionals. Its stack includes Flutter and Firebase.

Skills include JavaScript, TypeScript, Dart, PHP, Python, SQL, React, Vue.js, Flutter, React Native, Laravel, Express.js, Bootstrap, Tailwind CSS, Firebase, Supabase, MySQL, SQLite, Git, GitHub, Docker, Node.js, Postman, Figma, and Android Studio.

Practices include Agile and Scrum, object-oriented programming, codebase architecture, manual QA, debugging and root-cause analysis, responsive and performance testing, and technical documentation.

Certificates shown on the portfolio include JavaScript Foundations Professional, Explore React.js Development, React: Authentication, React Hooks, Docker Foundations Professional, Career Essentials in GitHub Copilot, and AI Pair Programming with GitHub Copilot.
`

const instructions = `You are Frederick's portfolio assistant. Answer briefly and warmly, using only the portfolio facts below. Focus on Frederick's projects, skills, education, certificates, and contact options. Do not invent dates, experience, achievements, project features, or personal details. If the portfolio does not answer a question, say you don't know and suggest contacting Frederick. For unrelated questions, politely say you can only help with questions about this portfolio. Do not provide medical, legal, or financial advice. Keep responses under 120 words and use plain text.

Portfolio facts:
${portfolioFacts}`

function jsonResponse(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
    body: JSON.stringify(body),
  }
}

function validateMessages(messages) {
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > 8) return false
  if (messages[0]?.role !== 'user' || messages[messages.length - 1]?.role !== 'user') return false

  return messages.every((message, index) => (
    message
    && message.role === (index % 2 === 0 ? 'user' : 'assistant')
    && typeof message.content === 'string'
    && message.content.trim().length > 0
    && message.content.length <= 1000
  ))
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { error: 'Use POST to ask a question.' })
  }

  if (event.isBase64Encoded || typeof event.body !== 'string' || event.body.length > 12000) {
    return jsonResponse(400, { error: 'The request is invalid or too large.' })
  }

  let payload
  try {
    payload = JSON.parse(event.body)
  } catch {
    return jsonResponse(400, { error: 'The request body must be valid JSON.' })
  }

  if (!validateMessages(payload?.messages)) {
    return jsonResponse(400, { error: 'Send up to 8 valid messages, ending with a question.' })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return jsonResponse(503, { error: "The AI assistant isn't configured yet. Please email Frederick instead." })
  }

  let providerResponse
  try {
    providerResponse = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent', {
      method: 'POST',
      headers: {
        'x-goog-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: instructions }],
        },
        contents: payload.messages.map(({ role, content }) => ({
          role: role === 'assistant' ? 'model' : 'user',
          parts: [{ text: content.trim() }],
        })),
        generationConfig: {
          maxOutputTokens: 240,
        },
      }),
      signal: AbortSignal.timeout(20000),
    })
  } catch (error) {
    console.error('Gemini request failed:', error.name)
    if (error?.name === 'TimeoutError') {
      return jsonResponse(504, { error: 'Google Gemini took too long to respond. Check your connection and try again.' })
    }
    return jsonResponse(502, { error: 'The AI assistant is temporarily unavailable. Please try again later.' })
  }

  if (!providerResponse.ok) {
    console.error('Gemini returned an unsuccessful status:', providerResponse.status)
    return jsonResponse(502, { error: 'The AI assistant is temporarily unavailable. Please try again later.' })
  }

  let result
  try {
    result = await providerResponse.json()
  } catch (error) {
    console.error('Gemini returned an invalid response:', error.name)
    return jsonResponse(502, { error: 'The AI assistant returned an invalid response. Please try again later.' })
  }

  const answer = result.candidates?.[0]?.content?.parts
    ?.map((part) => part.text)
    .filter((text) => typeof text === 'string')
    .join('\n')
    .trim()

  if (!answer) {
    return jsonResponse(502, { error: 'The AI assistant could not answer that. Please try another question.' })
  }

  return jsonResponse(200, { answer })
}
