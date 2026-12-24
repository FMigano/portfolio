import { useEffect, useState } from 'react'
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
  { href: '#journey', label: 'Journey', icon: '◫' },
  { href: '#certificates', label: 'Certificates', icon: '◇' },
  { href: '#stack', label: 'Stack', icon: '◇' },
  { href: '#contact', label: 'Availability', icon: '□' },
]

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
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem('portfolio-theme') === 'dark'
  })

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)

    if (!('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(`#${visible.target.id}`)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0.1, 0.4, 0.8] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <main className={`site-shell${isDarkMode ? ' theme-dark' : ''}`}>
      <div className="ambient-scene" aria-hidden="true">
        <div className="ambient-glow" />
        <div className="ambient-object">
          <span className="ambient-orb" />
          <span className="ambient-ring ambient-ring-one" />
          <span className="ambient-ring ambient-ring-two" />
          <span className="ambient-ring ambient-ring-three" />
        </div>
      </div>
      <aside className={`sidebar${isMenuOpen ? ' is-open' : ''}`}>
        <a className="sidebar-brand" href="#top" onClick={closeMenu}>
          <span>Frederick Allen</span>
        </a>
        <p className="sidebar-label">Explore</p>
        <nav className="sidebar-nav" aria-label="Portfolio navigation">
          {navigation.slice(0, 5).map(({ href, label, icon }) => (
            <a className={activeSection === href ? 'is-active' : ''} href={href} key={href} onClick={closeMenu}>
              <span className="sidebar-icon" aria-hidden="true">{icon}</span>
              <span>{label}</span>
              {label === 'Projects' && <small>3</small>}
            </a>
          ))}
        </nav>
        <p className="sidebar-label sidebar-label-lower">Elsewhere</p>
        <nav className="sidebar-nav secondary-nav" aria-label="External links">
          <a href="https://github.com/FMigano" target="_blank" rel="noreferrer"><span className="sidebar-icon">⌁</span><span>GitHub</span></a>
          <a href={`mailto:${contactEmail}`}><span className="sidebar-icon">✉</span><span>Get in touch</span></a>
        </nav>
        <div className="sidebar-footer">
          <div className="online-status"><span /> 1 here now <span className="chat-label">Chat</span></div>
          <button
            type="button"
            className="mode-toggle"
            aria-pressed={isDarkMode}
            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            onClick={() => setIsDarkMode((darkMode) => !darkMode)}
          >
            <span className="mode-switch"><span /></span> {isDarkMode ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
      </aside>

      <button className="mobile-menu" type="button" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)}>
        <span className="sr-only">{isMenuOpen ? 'Close menu' : 'Open menu'}</span>
        <span /><span />
      </button>

      <div className="page-content">
        <section className="profile-section" id="top">
          <div className="profile-art">
            <div className="art-grid" />
            <img src={profileImg} alt="Frederick Allen Migano" />
            <span className="art-caption">Portrait<br /><strong>01 / 01</strong></span>
          </div>
          <div className="profile-copy">
            <p className="kicker">Web and Mobile Developer · Dasmariñas, PH</p>
            <h1>Frederick Allen<br /><span>Migano</span></h1>
            <p className="profile-lede">I&apos;m a 4th year college student building web and mobile applications with care, curiosity, and a practical approach to technology.</p>
            <p className="profile-lede">These days, I&apos;m focused on exploring new technologies, working on useful projects, and turning ideas into things people enjoy using.</p>
            <div className="profile-badge">✦ Currently open to opportunities</div>
            <a className="resume-download" href="/Frederick_Allen_Migano_Resume.pdf" download="Frederick_Allen_Migano_Resume.pdf">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8m-3-3 3 3 3-3M3 12v2h10v-2" /></svg>
              Download Resume
            </a>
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
          <div className="section-topline"><p className="kicker">01 · Projects</p><a className="all-link" href="https://github.com/FMigano" target="_blank" rel="noreferrer">all work <ArrowUpRight /></a></div>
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

        <section className="split-section" id="journey">
          <div><p className="kicker">02 · Journey</p><h2>Learning by<br /><em>building.</em></h2></div>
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
            <p className="kicker">03 · Certificates</p>
            <span className="certificate-count">{certificates.length} credentials</span>
          </div>
          <div className="certificate-grid">
            {certificates.map((certificate) => (
              <article className="certificate-card" key={certificate.title}>
                <button type="button" className="certificate-preview" aria-label={`View ${certificate.title}`} onClick={(event) => event.currentTarget.querySelector('img')?.requestFullscreen?.()}>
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

        <section className="stack-section" id="stack">
          <p className="kicker">04 · Stack</p>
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
          <p className="kicker">05 · Availability</p>
          <h2>Have something<br /><em>in mind?</em></h2>
          <a className="contact-button" href={`mailto:${contactEmail}`}>Let&apos;s talk <ArrowUpRight /></a>
        </section>

        <footer className="site-footer"><span>© 2026 Frederick Allen Migano</span><span>Made with intention · Dasmariñas, PH</span></footer>
      </div>
      <PortfolioChat />
    </main>
  )
}

export default App
