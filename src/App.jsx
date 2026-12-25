import { useEffect, useRef, useState } from 'react'
import {
  siAndroidstudio,
  siBootstrap,
  siDart,
  siDocker,
  siExpress,
  siFigma,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siJavascript,
  siLaravel,
  siMysql,
  siNodedotjs,
  siPhp,
  siPostman,
  siPython,
  siReact,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
} from 'simple-icons'
import profileImg from './assets/Picture1.jpg'
import javascriptCertificate from './assets/javascript-foundations.png'
import reactExploreCertificate from './assets/explore-react.png'
import reactAuthCertificate from './assets/react-authentication.png'
import reactHooksCertificate from './assets/react-hooks.png'
import dockerCertificate from './assets/docker-foundations.png'
import copilotCareerCertificate from './assets/github-copilot-career.png'
import aiCopilotCertificate from './assets/ai-copilot.png'
import './App.css'
import PortfolioChat from './PortfolioChat'

const navigation = [
  { href: '#top', label: 'Home', icon: '⌂' },
  { href: '#work', label: 'Projects', icon: '▦' },
  { href: '#arcade', label: 'Mini-games', icon: '✳' },
  { href: '#journey', label: 'Journey', icon: '◫' },
  { href: '#certificates', label: 'Certificates', icon: '◇' },
  { href: '#stack', label: 'Stack', icon: '◇' },
  { href: '#contact', label: 'Availability', icon: '□' },
]

const quizQuestions = [
  {
    question: 'Which JavaScript method creates a new array without changing the original?',
    options: ['forEach()', 'map()', 'push()'],
    answer: 1,
  },
  {
    question: 'Which React hook stores a value that can trigger a re-render?',
    options: ['useState()', 'useMemo()', 'useEffect()'],
    answer: 0,
  },
  {
    question: 'What does CSS stand for?',
    options: ['Computer Style Sheets', 'Creative Style Syntax', 'Cascading Style Sheets'],
    answer: 2,
  },
]

function createMemoryDeck() {
  const cards = ['JS', 'JS', 'CSS', 'CSS', 'UI', 'UI', 'API', 'API'].map((value, id) => ({ id, value }))

  for (let index = cards.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[cards[index], cards[swapIndex]] = [cards[swapIndex], cards[index]]
  }

  return cards
}

const projects = [
  {
    title: 'iBorrow',
    type: 'Mobile library',
    description: 'A community library for discovering books, managing loans, and sharing reading recommendations.',
    stack: ['Flutter', 'Supabase', 'SQLite'],
    accent: 'project-purple',
    demo: 'library',
    features: ['Search local and Google Books catalogs', 'Request loans and returns', 'Track due dates and reminders'],
    repo: 'https://github.com/FMigano/iborrow_project',
  },
  {
    title: 'Re:Devs',
    type: 'Developer community',
    description: 'A place for developers to share knowledge, ask questions, and build a stronger community.',
    stack: ['Flutter', 'Firebase', 'Dart'],
    accent: 'project-green',
    demo: 'community',
    features: ['Publish posts, tutorials, and questions', 'Vote, bookmark, and discuss', 'AI-assisted writing and discovery'],
    repo: 'https://github.com/FMigano/re-devs',
  },
  {
    title: 'Lexia Community',
    type: 'Family support app',
    description: 'A supportive space connecting parents of children with dyslexia and trusted professionals.',
    stack: ['Flutter', 'Firebase'],
    accent: 'project-blue',
    demo: 'lexia',
    features: ['Connect with families and professionals', 'Find specialists and book appointments', 'Follow child learning progress'],
    repo: 'https://github.com/FMigano/lexia_app2',
  },
]

const contactEmail = 'miganofrederickallen@gmail.com'

const certificates = [
  { title: 'JavaScript Foundations Professional', issuer: 'Mozilla', image: javascriptCertificate },
  { title: 'Explore React.js Development', issuer: 'LinkedIn Learning', image: reactExploreCertificate },
  { title: 'React: Authentication', issuer: 'LinkedIn Learning', image: reactAuthCertificate },
  { title: 'React Hooks', issuer: 'LinkedIn Learning', image: reactHooksCertificate },
  { title: 'Docker Foundations Professional', issuer: 'Docker', image: dockerCertificate },
  { title: 'Career Essentials in GitHub Copilot', issuer: 'GitHub', image: copilotCareerCertificate },
  { title: 'AI Pair Programming with GitHub Copilot', issuer: 'GitHub', image: aiCopilotCertificate },
]

const skillGroups = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', icon: siJavascript },
      { name: 'TypeScript', icon: siTypescript },
      { name: 'Dart', icon: siDart },
      { name: 'PHP', icon: siPhp },
      { name: 'Python', icon: siPython },
      { name: 'SQL' },
    ],
  },
  {
    title: 'Frameworks',
    skills: [
      { name: 'React', icon: siReact },
      { name: 'Vue.js', icon: siVuedotjs },
      { name: 'Flutter', icon: siFlutter },
      { name: 'React Native', icon: siReact },
      { name: 'Laravel', icon: siLaravel },
      { name: 'Express.js', icon: siExpress },
      { name: 'Bootstrap', icon: siBootstrap },
      { name: 'Tailwind CSS', icon: siTailwindcss },
    ],
  },
  {
    title: 'Backend & data',
    skills: [
      { name: 'Firebase', icon: siFirebase },
      { name: 'Supabase', icon: siSupabase },
      { name: 'MySQL', icon: siMysql },
      { name: 'SQLite', icon: siSqlite },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: siGit },
      { name: 'GitHub', icon: siGithub },
      { name: 'Docker', icon: siDocker },
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'Postman', icon: siPostman },
      { name: 'Figma', icon: siFigma },
      { name: 'Android Studio', icon: siAndroidstudio },
    ],
  },
]

const practices = [
  'Agile & Scrum',
  'Object-oriented programming',
  'Codebase architecture',
  'Manual QA testing',
  'Debugging & root-cause analysis',
  'Responsive & performance testing',
  'Technical documentation',
]

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 13 13 3M5 3h8v8" />
    </svg>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState('#top')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [quizChoice, setQuizChoice] = useState(null)
  const [reactionStatus, setReactionStatus] = useState('idle')
  const [reactionDelay, setReactionDelay] = useState(0)
  const [reactionStartedAt, setReactionStartedAt] = useState(0)
  const [reactionTime, setReactionTime] = useState(null)
  const [memoryDeck, setMemoryDeck] = useState(createMemoryDeck)
  const [memoryFlipped, setMemoryFlipped] = useState([])
  const [memoryMatched, setMemoryMatched] = useState([])
  const [memoryMoves, setMemoryMoves] = useState(0)
  const [tapGameStatus, setTapGameStatus] = useState('idle')
  const [tapCount, setTapCount] = useState(0)
  const [tapTime, setTapTime] = useState(7)
  const [activeCertificate, setActiveCertificate] = useState(null)
  const memoryTimeout = useRef(null)
  const certificateDialog = useRef(null)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem('portfolio-theme') === 'dark'
  })

  const currentQuestion = quizQuestions[quizIndex]
  const isQuizComplete = quizChoice !== null && quizIndex === quizQuestions.length - 1

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  useEffect(() => {
    if (reactionStatus !== 'waiting') return undefined

    const timeout = window.setTimeout(() => {
      setReactionStartedAt(performance.now())
      setReactionStatus('go')
    }, reactionDelay)

    return () => window.clearTimeout(timeout)
  }, [reactionDelay, reactionStatus])

  useEffect(() => {
    if (tapGameStatus !== 'running') return undefined

    const interval = window.setInterval(() => {
      setTapTime((seconds) => {
        if (seconds <= 1) {
          setTapGameStatus('done')
          return 0
        }
        return seconds - 1
      })
    }, 1000)

    return () => window.clearInterval(interval)
  }, [tapGameStatus])

  useEffect(() => () => window.clearTimeout(memoryTimeout.current), [])

  useEffect(() => {
    if (!activeCertificate || !certificateDialog.current) return undefined

    const dialog = certificateDialog.current
    if (!dialog.open) dialog.showModal()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        dialog.close()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeCertificate])

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter(Boolean)

    let animationFrame = null
    const updateActiveSection = () => {
      if (animationFrame !== null) return

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null
        const marker = window.innerHeight * 0.32
        const atPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
        let currentSection = atPageBottom ? sections[sections.length - 1] : sections[0]

        if (!atPageBottom) {
          for (const section of sections) {
            if (section.getBoundingClientRect().top > marker) break
            currentSection = section
          }
        }

        if (currentSection) setActiveSection(`#${currentSection.id}`)
      })
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    updateActiveSection()

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <main className={`site-shell${isDarkMode ? ' theme-dark' : ''}`}>
      <div className="page-content">
        <header className="arcade-nav">
          <a className="arcade-brand" href="#top" onClick={closeMenu}>
            <span className="brand-badge">FM</span>
            <span><strong>FREDERICK</strong><small>DEV ARCADE</small></span>
          </a>
          <nav className={`arcade-nav-links${isMenuOpen ? ' is-open' : ''}`} aria-label="Portfolio navigation">
            {navigation.map(({ href, label }) => (
              <a
                aria-current={activeSection === href ? 'location' : undefined}
                className={activeSection === href ? 'is-active' : ''}
                href={href}
                key={href}
                onClick={closeMenu}
              >
                {label === 'Home' ? 'Start' : label === 'Projects' ? 'Levels' : label === 'Mini-games' ? 'Arcade' : label === 'Journey' ? 'Player' : label === 'Certificates' ? 'Awards' : label === 'Stack' ? 'Power-ups' : 'Contact'}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              aria-pressed={isDarkMode}
              aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
              onClick={() => setIsDarkMode((darkMode) => !darkMode)}
            >
              <span aria-hidden="true">{isDarkMode ? '☀' : '☾'}</span>
            </button>
            <a className="nav-hire" href={`mailto:${contactEmail}`}>Hire me <ArrowUpRight /></a>
            <button
              className="nav-menu-toggle"
              type="button"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span /><span />
            </button>
          </div>
        </header>

        <section className="profile-section" id="top">
          <div className="hero-art-wrap">
            <div className="profile-art">
              <div className="art-grid" />
              <img src={profileImg} alt="Frederick Allen Migano" />
              <div className="screen-hud"><span>HI SCORE&nbsp; 999999</span><span>PLAYER 01</span></div>
              <span className="art-caption">FM-CADE<br /><strong>INSERT COIN</strong></span>
            </div>
            <span className="hero-sticker hero-sticker-js" aria-hidden="true">JS<br /><small>LVL 04</small></span>
            <span className="hero-sticker hero-sticker-star" aria-hidden="true">✳</span>
            <span className="hero-side-label" aria-hidden="true">PLAYER ONE</span>
          </div>
          <div className="profile-copy">
            <p className="kicker"><span className="live-dot" /> PLAYER 1 READY · DASMARIÑAS, PH</p>
            <h1>I build<br /><span>playful</span><br />things.</h1>
            <p className="profile-name">I&apos;m Frederick Allen Migano, a 4th year college student and web &amp; mobile developer.</p>
            <p className="profile-lede">I turn ideas into useful apps with a little personality, a lot of curiosity, and care for the details.</p>
            <p className="profile-lede">These days, I&apos;m focused on exploring new technologies, working on useful projects, and turning ideas into things people enjoy using.</p>
            <div className="profile-badge">✦ Currently open to opportunities</div>
            <div className="hero-actions">
              <a className="resume-download" href="#work">Press start <span aria-hidden="true">▶</span></a>
              <a className="resume-download resume-secondary" href="/Frederick_Allen_Migano_Resume.pdf" download="Frederick_Allen_Migano_Resume.pdf">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8m-3-3 3 3 3-3M3 12v2h10v-2" /></svg>
                Resume
              </a>
            </div>
            <p className="kicker tools-label">Tools in my workflow</p>
            <div className="tool-list"><span>React</span><span>Flutter</span><span>Firebase</span><span>GitHub</span></div>
            <div className="social-links">
              <a href="https://github.com/FMigano" target="_blank" rel="noreferrer">github ↗</a>
              <a href={`mailto:${contactEmail}`}>email ↗</a>
              <a href="#work">projects ↘</a>
            </div>
          </div>
        </section>

        <section className="credibility" aria-label="Portfolio highlights">
          <span>Building since <strong>2022</strong></span>
          <span><strong>3+</strong> projects completed</span>
          <span><strong>12+</strong> technologies explored</span>
          <span><strong>∞</strong> ideas in progress</span>
        </section>

        <section className="content-section" id="work">
          <div className="section-topline"><p className="kicker">01 · Level select</p><a className="all-link" href="https://github.com/FMigano" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight /></a></div>
          <h2 className="section-heading">Pick a <span>level.</span></h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.accent}`} key={project.title}>
                <div className="project-card-top"><span>{project.type}</span><span className="preview-label">FEATURE PREVIEW</span></div>
                <div className={`demo-screen demo-${project.demo}`} role="img" aria-label={`${project.title} feature preview`}>
                  <div className="demo-windowbar"><span /><span /><span /><small>APP PREVIEW</small></div>
                  {project.demo === 'library' && (
                    <div className="library-demo">
                      <div className="book-cover"><span>THE<br />MIDNIGHT<br />LIBRARY</span><small>MATT HAIG</small></div>
                      <div className="demo-copy">
                        <p className="demo-eyebrow">YOUR NEXT READ</p>
                        <h3>The Midnight Library</h3>
                        <p>Matt Haig · Fiction</p>
                        <span className="demo-status"><i /> 2 copies available</span>
                      </div>
                      <div className="demo-action">Request this book <span>↗</span></div>
                    </div>
                  )}
                  {project.demo === 'community' && (
                    <div className="community-demo">
                      <div className="demo-author"><span className="author-avatar">JM</span><span><strong>Jamie M.</strong><small>Flutter developer · 2h</small></span><b>•••</b></div>
                      <p className="demo-eyebrow">DISCUSSION · FLUTTER</p>
                      <h3>How do you structure a Flutter app?</h3>
                      <p className="demo-description">Sharing the architecture that helped our team ship with confidence.</p>
                      <div className="post-tags"><span>architecture</span><span>best-practices</span></div>
                      <div className="post-actions"><span>↑ &nbsp;128</span><span>◯ &nbsp;24 replies</span><span>♧ &nbsp;Save</span></div>
                    </div>
                  )}
                  {project.demo === 'lexia' && (
                    <div className="lexia-demo">
                      <div className="lexia-heading"><span className="lexia-mark">L</span><span><strong>Your support circle</strong><small>Parents & professionals</small></span><span className="demo-online"><i /> 8 online</span></div>
                      <div className="support-note"><span className="support-avatar">A</span><p><strong>Anna P.</strong><br />Small wins matter. What helped your child enjoy reading this week?</p><span>♡</span></div>
                      <div className="progress-demo"><span className="progress-ring"><strong>72</strong><small>%</small></span><span><strong>Learning progress</strong><small>3 milestones reached this month</small><span className="progress-track"><i /></span></span></div>
                    </div>
                  )}
                </div>
                <div className="project-card-body">
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  <ul className="feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <div className="card-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
                <a className="card-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>View project <ArrowUpRight /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="arcade-section" id="arcade">
          <div className="section-topline">
            <p className="kicker">02 · Bonus round</p>
            <span className="arcade-instruction">Four tiny games · zero quarters</span>
          </div>
          <div className="arcade-heading">
            <div><p className="kicker">PLAYER TWO, YOUR TURN</p><h2>Press <span>play.</span></h2></div>
            <span aria-hidden="true">✳</span>
          </div>
          <div className="game-grid">
            <article className="game-card quiz-game">
              <div className="game-card-top"><span>GAME 01</span><span>KNOWLEDGE CHECK</span></div>
              <h3>Code break</h3>
              <p className="game-description">Three quick questions from the world of web development.</p>
              <div className="quiz-progress" aria-label={`Question ${quizIndex + 1} of ${quizQuestions.length}`}>
                {quizQuestions.map((question, index) => (
                  <span className={index <= quizIndex ? 'is-filled' : ''} key={question.question} />
                ))}
                <span className="quiz-counter">{String(quizIndex + 1).padStart(2, '0')} / {quizQuestions.length}</span>
              </div>
              <p className="quiz-question">{currentQuestion.question}</p>
              <div className="quiz-options">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = quizChoice === index
                  const isCorrect = currentQuestion.answer === index
                  const resultClass = quizChoice === null ? '' : isCorrect ? 'is-correct' : isSelected ? 'is-incorrect' : ''

                  return (
                    <button
                      className={`quiz-option ${resultClass}`}
                      disabled={quizChoice !== null}
                      key={option}
                      onClick={() => {
                        setQuizChoice(index)
                        if (isCorrect) setQuizScore((score) => score + 1)
                      }}
                      type="button"
                    >
                      <span>{String.fromCharCode(65 + index)}</span>{option}
                    </button>
                  )
                })}
              </div>
              <div className="quiz-footer" aria-live="polite">
                <span>{quizChoice === null ? 'Choose your answer' : currentQuestion.answer === quizChoice ? 'Nice one! Correct.' : 'Not quite. Keep going!'}</span>
                {quizChoice !== null && (
                  <button
                    className="game-action"
                    onClick={() => {
                      if (isQuizComplete) {
                        setQuizIndex(0)
                        setQuizScore(0)
                      } else {
                        setQuizIndex((index) => index + 1)
                      }
                      setQuizChoice(null)
                    }}
                    type="button"
                  >
                    {isQuizComplete ? `Play again · ${quizScore}/${quizQuestions.length}` : 'Next →'}
                  </button>
                )}
              </div>
            </article>

            <article className="game-card reaction-game">
              <div className="game-card-top"><span>GAME 02</span><span>REACTION TEST</span></div>
              <h3>Bug zapper</h3>
              <p className="game-description">Wait for the green signal, then click as fast as you can.</p>
              <div className={`reaction-arena is-${reactionStatus}`} aria-live="polite">
                <span className="reaction-star" aria-hidden="true">{reactionStatus === 'go' ? '!' : '✳'}</span>
                <p>
                  {reactionStatus === 'idle' && 'Ready to test your reflexes?'}
                  {reactionStatus === 'waiting' && 'Wait for it...'}
                  {reactionStatus === 'go' && 'NOW!'}
                  {reactionStatus === 'early' && 'Too soon! Try again.'}
                  {reactionStatus === 'done' && `Your time: ${reactionTime} ms`}
                </p>
              </div>
              <button
                className="reaction-button"
                onClick={() => {
                  if (reactionStatus === 'waiting') {
                    setReactionStatus('early')
                  } else if (reactionStatus === 'go') {
                    setReactionTime(Math.round(performance.now() - reactionStartedAt))
                    setReactionStatus('done')
                  } else {
                    setReactionTime(null)
                    setReactionDelay(1500 + Math.floor(Math.random() * 2500))
                    setReactionStatus('waiting')
                  }
                }}
                type="button"
              >
                {reactionStatus === 'idle' || reactionStatus === 'early' || reactionStatus === 'done' ? 'Start round' : reactionStatus === 'waiting' ? 'Wait for green…' : 'Zap it!'}
              </button>
              <p className="reaction-hint">Don&apos;t click until the panel turns green.</p>
            </article>

            <article className="game-card memory-game">
              <div className="game-card-top"><span>GAME 03</span><span>MEMORY MATCH</span></div>
              <h3>Stack sync</h3>
              <p className="game-description">Flip the tiles. Match all four pairs in as few moves as you can.</p>
              <div className="memory-score" aria-live="polite">
                <span>MOVES <strong>{memoryMoves}</strong></span>
                <span>PAIRS <strong>{memoryMatched.length / 2}/4</strong></span>
              </div>
              <div className="memory-board">
                {memoryDeck.map((card, index) => {
                  const isRevealed = memoryFlipped.includes(card.id) || memoryMatched.includes(card.id)
                  const isMatched = memoryMatched.includes(card.id)

                  return (
                    <button
                      aria-label={isRevealed ? `${card.value}${isMatched ? ', matched' : ''}` : `Reveal hidden card ${index + 1}`}
                      aria-pressed={isRevealed}
                      className={`memory-tile${isRevealed ? ' is-revealed' : ''}${isMatched ? ' is-matched' : ''}`}
                      disabled={isMatched}
                      key={card.id}
                      onClick={() => {
                        if (memoryFlipped.length >= 2 || memoryFlipped.includes(card.id) || isMatched) return

                        if (memoryFlipped.length === 1) {
                          const firstCardId = memoryFlipped[0]
                          const firstCard = memoryDeck.find((item) => item.id === firstCardId)
                          setMemoryMoves((moves) => moves + 1)

                          if (firstCard?.value === card.value) {
                            setMemoryMatched((matched) => [...matched, firstCardId, card.id])
                            setMemoryFlipped([])
                          } else {
                            setMemoryFlipped([firstCardId, card.id])
                            memoryTimeout.current = window.setTimeout(() => {
                              setMemoryFlipped([])
                            }, 850)
                          }
                        } else {
                          setMemoryFlipped([card.id])
                        }
                      }}
                      type="button"
                    >
                      {isRevealed ? card.value : '?'}
                    </button>
                  )
                })}
              </div>
              <div className="memory-footer">
                <span>{memoryMatched.length === memoryDeck.length ? `Perfect match in ${memoryMoves} moves!` : 'Find the matching pairs.'}</span>
                <button
                  className="game-action"
                  onClick={() => {
                    window.clearTimeout(memoryTimeout.current)
                    setMemoryDeck(createMemoryDeck())
                    setMemoryFlipped([])
                    setMemoryMatched([])
                    setMemoryMoves(0)
                  }}
                  type="button"
                >
                  Shuffle ↻
                </button>
              </div>
            </article>

            <article className="game-card sprint-game">
              <div className="game-card-top"><span>GAME 04</span><span>7-SECOND SPRINT</span></div>
              <h3>Commit frenzy</h3>
              <p className="game-description">Mash the commit button and ship as many imaginary updates as possible.</p>
              <div className="sprint-display" aria-live="polite">
                <div className="sprint-stat"><strong>{tapCount.toString().padStart(2, '0')}</strong><span>COMMITS</span></div>
                <div className={`sprint-clock${tapTime <= 3 && tapGameStatus === 'running' ? ' is-low' : ''}`}>
                  <strong>{tapGameStatus === 'idle' ? '07' : tapTime.toString().padStart(2, '0')}</strong><span>SECONDS</span>
                </div>
              </div>
              <button
                className={`commit-button${tapGameStatus === 'running' ? ' is-running' : ''}`}
                onClick={() => {
                  if (tapGameStatus === 'running') {
                    setTapCount((count) => count + 1)
                  } else {
                    setTapCount(0)
                    setTapTime(7)
                    setTapGameStatus('running')
                  }
                }}
                type="button"
              >
                {tapGameStatus === 'running' ? 'COMMIT! +' : tapGameStatus === 'done' ? 'RUN IT BACK ↻' : 'START SPRINT →'}
              </button>
              <p className="sprint-hint" aria-live="polite">
                {tapGameStatus === 'done' ? `Build shipped: ${tapCount} ${tapCount === 1 ? 'commit' : 'commits'}!` : tapGameStatus === 'running' ? 'Keep shipping, developer!' : 'You have 7 seconds on the clock.'}
              </p>
            </article>
          </div>
        </section>

        <section className="split-section" id="journey">
          <div><p className="kicker">03 · Player profile</p><h2>Player<br /><em>profile.</em></h2></div>
          <div className="journey-copy">
            <article className="education-entry">
              <p className="education-period">2022–Present</p>
              <h3>National University – Dasmariñas</h3>
              <p className="education-location">Dasmariñas, Cavite</p>
              <p><strong>Bachelor of Science in Information Technology</strong><br />Major in Mobile &amp; Web Development</p>
              <p>4th-year student · Core focus: mobile and web development, networking</p>
            </article>
            <p>Every project is a chance to ask better questions. I like working across the stack, from shaping an idea and designing an interface to making the details feel reliable.</p>
            <p>My work is still growing, but the direction is clear: build useful things, stay curious, and make the next version better than the last.</p>
          </div>
        </section>

        <section className="certificates-section" id="certificates">
          <div className="section-topline">
            <p className="kicker">04 · Trophy shelf</p>
            <span className="certificate-count">{certificates.length} unlocks</span>
          </div>
          <h2 className="section-heading">Achievements <span>unlocked.</span></h2>
          <div className="certificate-grid">
            {certificates.map((certificate) => (
              <article className="certificate-card" key={certificate.title}>
                <button type="button" className="certificate-preview" aria-label={`View ${certificate.title}`} onClick={() => setActiveCertificate(certificate)}>
                  <img src={certificate.image} alt={certificate.title} />
                  <span>View certificate ↗</span>
                </button>
                <div className="certificate-card-body">
                  <p>{certificate.issuer}</p>
                  <h3>{certificate.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        {activeCertificate && (
          <dialog
            aria-labelledby="certificate-lightbox-title"
            className="certificate-lightbox"
            onClick={(event) => {
              if (event.target === event.currentTarget) event.currentTarget.close()
            }}
            onCancel={(event) => {
              event.preventDefault()
              setActiveCertificate(null)
            }}
            onClose={() => setActiveCertificate(null)}
            ref={certificateDialog}
          >
            <div className="certificate-lightbox-header">
              <div>
                <p>TROPHY UNLOCKED · {activeCertificate.issuer}</p>
                <h2 id="certificate-lightbox-title">{activeCertificate.title}</h2>
              </div>
              <button type="button" onClick={() => certificateDialog.current?.close()}>
                Close <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="certificate-lightbox-image-wrap">
              <img src={activeCertificate.image} alt={`${activeCertificate.title}, full certificate`} />
            </div>
            <p className="certificate-lightbox-hint">Press ESC or click outside to return to the trophy shelf.</p>
          </dialog>
        )}

        <section className="stack-section" id="stack">
          <p className="kicker">05 · Power-ups</p>
          <h2 className="section-heading">My <span>loadout.</span></h2>
          <div className="stack-groups">
            {skillGroups.map((group) => (
              <article className="stack-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="stack-cloud">
                  {group.skills.map(({ name, icon }) => (
                    <span className="stack-skill" key={name}>
                      {icon ? (
                        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ color: `#${icon.hex}` }}>
                          <path d={icon.path} />
                        </svg>
                      ) : (
                        <span className="stack-skill-mark" aria-hidden="true">SQL</span>
                      )}
                      {name}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="practice-list">
            <h3>Practices</h3>
            <div className="practice-cloud">
              {practices.map((practice) => <span key={practice}>{practice}</span>)}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="kicker">06 · Continue?</p>
          <h2>Insert<br /><em>coin.</em></h2>
          <p className="contact-copy">Got a good idea or a fun challenge? Drop a coin, send a message, and let&apos;s build something worth playing.</p>
          <div className="contact-actions">
            <span className="contact-coin" aria-hidden="true">FM</span>
            <a className="contact-button" href={`mailto:${contactEmail}`}>Start a project <ArrowUpRight /></a>
          </div>
          <a className="contact-email" href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </section>

        <footer className="site-footer"><span>© 2026 Frederick Allen Migano</span><span>Made with intention · Dasmariñas, PH</span></footer>
      </div>
      <PortfolioChat />
    </main>
  )
}

export default App
