import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FILTER_TAGS = ['All', 'Backend', 'Fullstack', 'AI/MCP', 'Frontend', 'Enterprise']

const projects = [
  {
    id: '01',
    title: 'Uber Clone',
    subtitle: 'Ride-hailing platform',
    description:
      'Full-stack Uber-like ride-hailing application with real-time location tracking, driver-rider matching, dynamic pricing engine, and live WebSocket updates. Built end-to-end from ground up.',
    tech: ['Node.js', 'Express.js', 'WebSocket', 'MySQL', 'React', 'JWT'],
    color: '#00E5FF',
    highlight: 'System Design',
    metrics: ['Real-time tracking', 'Dynamic pricing', 'Driver matching'],
    github: 'https://github.com/snsumit/Uber',
    demo: null,
    tags: ['Fullstack', 'Backend'],
    featured: true,
  },
  {
    id: '02',
    title: 'Quiz Microservices',
    subtitle: 'Distributed quiz system',
    description:
      'Enterprise-grade quiz application with microservices architecture. Independent services for users, question bank, quiz engine, and scoring — all orchestrated via REST APIs with service isolation.',
    tech: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL', 'Docker', 'REST API'],
    color: '#A855F7',
    highlight: 'Microservices',
    metrics: ['Service isolation', 'Independent deploy', 'Scalable'],
    github: 'https://github.com/snsumit/quiz-microservices-architecture',
    demo: null,
    tags: ['Backend', 'Enterprise'],
    featured: true,
  },
  {
    id: '03',
    title: 'YouTube Backend',
    subtitle: 'Video platform API',
    description:
      'Production-ready YouTube-like backend system with complete user authentication, video management (upload/stream), comments, likes, subscriptions and playlist APIs following MVC architecture.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'JWT', 'Bcrypt'],
    color: '#10B981',
    highlight: 'REST API',
    metrics: ['JWT Auth', 'Cloud storage', 'Pagination'],
    github: 'https://github.com/snsumit/youtube_backend',
    demo: null,
    tags: ['Backend', 'Fullstack'],
    featured: true,
  },
  {
    id: '05',
    title: 'Chat Application',
    subtitle: 'Real-time messaging',
    description:
      'Real-time chat application with WebSocket-powered bidirectional messaging, user authentication, private and group rooms, message persistence and responsive UI for seamless communication.',
    tech: ['Node.js', 'Socket.io', 'Express.js', 'MongoDB', 'React', 'JWT'],
    color: '#EC4899',
    highlight: 'Real-time',
    metrics: ['WebSockets', 'Group rooms', 'Real-time msg'],
    github: 'https://github.com/snsumit/chat-app',
    demo: null,
    tags: ['Fullstack', 'Backend'],
    featured: false,
  },
  {
    id: '08',
    title: 'AI-Integrated Product',
    subtitle: 'MCP + LLM integration (WIP)',
    description:
      'Personal AI-powered product integrating large language models with custom business logic. Building MCP servers to extend AI capabilities with real-world enterprise data and actions.',
    tech: ['Java', 'MCP Protocol', 'LLM APIs', 'Node.js', 'MongoDB', 'TypeScript'],
    color: '#22D3EE',
    highlight: 'AI / MCP',
    metrics: ['MCP servers', 'LLM integration', 'Custom tools'],
    github: null,
    demo: null,
    tags: ['AI/MCP', 'Backend'],
    wip: true,
    featured: true,
  },
]

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
)

export default function Projects() {
  const sectionRef = useRef(null)
  const headRef = useRef(null)
  const cardsRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const filtered = projects.filter(p =>
    activeFilter === 'All' ? true : p.tags.includes(activeFilter)
  )
  const displayed = showAll ? filtered : filtered.slice(0, 6)

  useEffect(() => {
    gsap.fromTo(headRef.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: headRef.current, start: 'top 80%' }
      }
    )
  }, [])

  useEffect(() => {
    if (!cardsRef.current) return
    const cards = Array.from(cardsRef.current.children)
    gsap.fromTo(cards,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }
    )
  }, [activeFilter, showAll])

  return (
    <section id="projects" ref={sectionRef} className="relative py-32 px-6 lg:px-12">
      {/* BG glow */}
      <div className="absolute left-0 top-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,229,255,0.05) 0%, transparent 70%)' }}
      />
      <div className="absolute right-0 bottom-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(168,85,247,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headRef} className="mb-12">
          <div className="section-label mb-4">03 / Projects</div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <h2 className="font-display font-black text-5xl lg:text-6xl text-white leading-none">
              What I've{' '}
              <span style={{
                background: 'linear-gradient(135deg, #00E5FF, #A855F7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Built
              </span>
            </h2>
            <p className="text-[#5A7A99] font-body text-base max-w-md lg:text-right">
              20+ projects spanning ride-hailing platforms, AI tools, microservices, and enterprise ERP systems.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {FILTER_TAGS.map(tag => (
              <button
                key={tag}
                onClick={() => { setActiveFilter(tag); setShowAll(false) }}
                style={{ cursor: 'none' }}
                className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider transition-all duration-300 border ${activeFilter === tag
                  ? 'text-[#050B14] bg-cyan-glow border-cyan-glow shadow-[0_0_20px_rgba(0,229,255,0.3)]'
                  : 'text-[#5A7A99] border-white/10 hover:border-cyan-glow/30 hover:text-cyan-glow'
                  }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div ref={cardsRef} className="grid lg:grid-cols-2 gap-7">
          {displayed.map(({ id, title, subtitle, description, tech, color, highlight, metrics, github, demo, wip, featured }) => (
            <div
              key={id}
              className="project-card glass-card rounded-2xl p-8 group relative overflow-hidden flex flex-col"
              style={{ border: `1px solid ${color}15` }}
            >
              {/* Featured badge */}
              {featured && (
                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider"
                  style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
                  Featured
                </div>
              )}

              {/* BG accent */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at top left, ${color}08, transparent 60%)` }}
              />

              {/* Top row */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span
                    className="font-mono text-xs tracking-widest uppercase mb-2 block"
                    style={{ color: `${color}80` }}
                  >
                    {id} / {subtitle}
                  </span>
                  <h3 className="font-display font-black text-2xl text-white group-hover:text-opacity-90 flex items-center gap-3">
                    {title}
                    {wip && (
                      <span className="text-xs font-mono font-normal px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500/80 border border-yellow-500/20">
                        WIP
                      </span>
                    )}
                  </h3>
                </div>
                <div
                  className="px-3 py-1.5 rounded-full text-xs font-mono font-medium border flex-shrink-0"
                  style={{
                    color,
                    borderColor: `${color}30`,
                    background: `${color}10`,
                  }}
                >
                  {highlight}
                </div>
              </div>

              {/* Description */}
              <p className="text-[#7A9ABF] font-body text-sm leading-relaxed mb-6 flex-1">
                {description}
              </p>

              {/* Metrics */}
              <div className="flex flex-wrap gap-3 mb-6">
                {metrics.map((m) => (
                  <span
                    key={m}
                    className="flex items-center gap-1.5 text-xs font-mono"
                    style={{ color: `${color}80` }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                    {m}
                  </span>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px mb-5" style={{ background: `linear-gradient(90deg, ${color}20, transparent)` }} />

              {/* Bottom: Tech + Links */}
              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full font-mono text-xs text-[#5A7A99] bg-white/4 border border-white/6 hover:border-white/15 transition-all duration-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {github && (
                    <a
                      href={github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono text-xs text-[#5A7A99] border border-white/8 hover:border-white/20 hover:text-white transition-all duration-300"
                      style={{ cursor: 'none' }}
                      aria-label="View on GitHub"
                    >
                      <GitHubIcon />
                      Code
                    </a>
                  )}
                  {demo && (
                    <a
                      href={demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono text-xs border transition-all duration-300"
                      style={{
                        color,
                        borderColor: `${color}30`,
                        background: `${color}08`,
                        cursor: 'none',
                      }}
                      aria-label="Live demo"
                    >
                      <ExternalIcon />
                      Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Corner accent */}
              <div
                className="absolute bottom-0 right-0 w-32 h-32 rounded-tl-full opacity-8 group-hover:opacity-15 transition-opacity duration-500"
                style={{ background: color }}
              />
            </div>
          ))}
        </div>

        {/* Show more / GitHub CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16">
          {filtered.length > 6 && (
            <button
              onClick={() => setShowAll(!showAll)}
              style={{ cursor: 'none' }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-body font-medium text-sm text-white border border-white/10 hover:border-cyan-glow/40 hover:bg-cyan-glow/5 hover:text-cyan-glow transition-all duration-300"
            >
              {showAll ? '↑ Show Less' : `Show ${filtered.length - 6} More Projects`}
            </button>
          )}
          <a
            href="https://github.com/snsumit"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-body font-medium text-sm text-[#8BAAC9] border border-white/8 hover:border-cyan-glow/30 hover:text-cyan-glow hover:bg-cyan-glow/4 transition-all duration-300"
            style={{ cursor: 'none' }}
          >
            <GitHubIcon />
            View all 20+ repositories on GitHub
            <span className="text-[#3A5A7A]">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
