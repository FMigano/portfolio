import { useState } from 'react'

const starterQuestions = [
  'What projects has Frederick built?',
  'What technologies does he use?',
  'Tell me about iBorrow.',
]

const greeting = {
  role: 'assistant',
  content: "Hi! I'm Frederick's portfolio assistant. Ask me about his projects, skills, or experience.",
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 0 1 10.5 7H12" />
      <path d="M16 3h5v5m-5-5 5 5" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3 3 10 10M13 3 3 13" />
    </svg>
  )
}

function PortfolioChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([greeting])
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)

  const sendMessage = async (message) => {
    const content = message.trim()
    if (!content || isSending) return

    const conversation = [...messages, { role: 'user', content }]
    const history = conversation.slice(1).slice(-8)
    if (history[0]?.role === 'assistant') history.shift()

    setMessages(conversation)
    setInput('')
    setIsSending(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      })
      const result = await response.json()

      if (!response.ok) {
        setMessages((current) => [...current, {
          role: 'assistant',
          content: result.error || 'The assistant is unavailable right now. Please try again later.',
        }])
        return
      }

      if (typeof result.answer !== 'string' || !result.answer.trim()) {
        throw new Error('The assistant returned an empty answer.')
      }

      setMessages((current) => [...current, { role: 'assistant', content: result.answer.trim() }])
    } catch {
      setMessages((current) => [...current, {
        role: 'assistant',
        content: "I couldn't reach the assistant right now. Please try again or email Frederick directly.",
      }])
    } finally {
      setIsSending(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    sendMessage(input)
  }

  return (
    <div className="portfolio-chat">
      {isOpen && (
        <section id="portfolio-chat-panel" className="portfolio-chat-panel" aria-labelledby="portfolio-chat-title">
          <header className="portfolio-chat-header">
            <div>
              <p>PORTFOLIO ASSISTANT</p>
              <h2 id="portfolio-chat-title">Ask Frederick</h2>
            </div>
            <button type="button" className="chat-close" aria-label="Close chat" onClick={() => setIsOpen(false)}>
              <CloseIcon />
            </button>
          </header>

          <p className="portfolio-chat-note">AI answers may be inaccurate. Messages go to Google Gemini; on its free tier, Google may use them to improve its products. Don&apos;t share sensitive info.</p>

          <div className="portfolio-chat-messages" role="log" aria-live="polite" aria-relevant="additions">
            {messages.map((message, index) => (
              <p className={`portfolio-chat-message is-${message.role}`} key={`${message.role}-${index}`}>
                {message.content}
              </p>
            ))}
            {isSending && <p className="portfolio-chat-typing" role="status">Thinking…</p>}
          </div>

          {messages.length === 1 && (
            <div className="portfolio-chat-starters" aria-label="Suggested questions">
              {starterQuestions.map((question) => (
                <button key={question} type="button" disabled={isSending} onClick={() => sendMessage(question)}>
                  {question}
                </button>
              ))}
            </div>
          )}

          <form className="portfolio-chat-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="portfolio-chat-input">Ask a question</label>
            <input
              id="portfolio-chat-input"
              type="text"
              maxLength={1000}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about projects or skills…"
              disabled={isSending}
            />
            <button type="submit" disabled={isSending || !input.trim()}>Send</button>
          </form>
          <a className="portfolio-chat-contact" href="mailto:miganofrederickallen@gmail.com">Prefer email? Contact Frederick</a>
        </section>
      )}

      <button
        className={`portfolio-chat-launcher${isOpen ? ' is-open' : ''}`}
        type="button"
        aria-expanded={isOpen}
        aria-controls="portfolio-chat-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <CloseIcon /> : <ChatIcon />}
        <span>{isOpen ? 'Close chat' : 'Ask Frederick'}</span>
      </button>
    </div>
  )
}

export default PortfolioChat
