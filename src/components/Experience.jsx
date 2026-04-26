import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const timeline = [
  {
    period: '2025 – Present',
    role: 'Enterprise Software Developer',
    org: 'HotWax Commerce',
    orgUrl: null,
    color: '#00E5FF',
    type: 'work',
    tags: ['Java', 'Spring Boot', 'Order Management', 'Inventory', 'FreeMarker', 'Groovy'],
    desc: 'Building enterprise solutions for order management and warehouse management systems. Designing robust backend APIs, optimizing database queries, building complex FreeMarker UI screens, and ensuring system reliability at scale.',
    achievements: ['WMS features for order fulfillment', 'REST API migrations', 'Nightly automation services'],
  },
  {
    period: '2024',
    role: 'Uber-like Platform',
    org: 'Personal Project',
    orgUrl: null,
    color: '#A855F7',
    type: 'project',
    tags: ['System Design', 'Node.js', 'Express.js', 'JavaScript', 'WebSocket', 'React'],
    desc: 'Architected and built a complete ride-hailing platform with real-time location tracking, driver-rider matching, dynamic pricing, and live WebSocket notifications. End-to-end from system design to deployment.',
    achievements: ['Real-time WebSocket comm', 'Driver-rider algorithm', 'End-to-end system design'],
  },
  {
    period: '2025',
    role: 'Quiz Platform (Microservices)',
    org: 'Personal Project',
    orgUrl: null,
    color: '#10B981',
    type: 'project',
    tags: ['Microservices', 'Docker', 'PostgreSQL', 'Spring Boot', 'REST API'],
    desc: 'Designed and implemented a distributed quiz system using microservices. Each domain (users, questions, scoring) isolated as independent services communicating via REST APIs.',
    achievements: ['6 independent microservices', 'Dockerized deployment', 'Independent scaling'],
  },
  {
    period: '2025 – Present',
    role: 'AI Integration & MCP Builder',
    org: 'Self-directed Learning',
    orgUrl: null,
    color: '#F59E0B',
    type: 'learning',
    tags: ['AI', 'MCP Protocol', 'LLM', 'Node.js', 'TypeScript'],
    desc: 'Actively exploring the intersection of AI and software engineering. Building MCP (Model Context Protocol) servers to bridge AI models with enterprise systems. Working on a personal AI-powered product.',
    achievements: ['Custom MCP servers built', 'LLM API integration', 'AI toolchain exploration'],
  },
]

const typeConfig = {
  work: { label: 'Employment', bg: 'rgba(0,229,255,0.08)', border: 'rgba(0,229,255,0.2)' },
  project: { label: 'Project', bg: 'rgba(168,85,247,0.08)', border: 'rgba(168,85,247,0.2)' },
  learning: { label: 'Growth', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)' },
}

export default function Experience() {
  const sectionRef = useRef(null)
  const headRef = useRef(null)
  const itemsRef = useRef([])
  const lineRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(headRef.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: headRef.current, start: 'top 80%' }
      }
    )

    gsap.fromTo(lineRef.current,
      { scaleY: 0, transformOrigin: 'top center' },
      {
        scaleY: 1, duration: 1.5, ease: 'power3.out',
        scrollTrigger: { trigger: lineRef.current, start: 'top 80%' }
      }
    )

    itemsRef.current.forEach((el, i) => {
      if (!el) return
      gsap.fromTo(el,
        { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
        {
          opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%' }
        }
      )
    })
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="relative py-32 px-6 lg:px-12 grid-bg">
      <div className="absolute right-1/4 top-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(245,158,11,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div ref={headRef} className="mb-20">
          <div className="section-label mb-4">04 / Experience</div>
          <h2 className="font-display font-black text-5xl lg:text-6xl text-white leading-none">
            My{' '}
            <span style={{
              background: 'linear-gradient(135deg, #00E5FF, #A855F7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Journey
            </span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div
            ref={lineRef}
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden lg:block timeline-line"
          />

          <div className="space-y-12">
            {timeline.map(({ period, role, org, color, type, tags, desc, achievements }, i) => {
              const config = typeConfig[type]
              return (
                <div
                  key={role}
                  ref={(el) => (itemsRef.current[i] = el)}
                  className={`relative flex gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center`}
                >
                  {/* Card */}
                  <div className="flex-1">
                    <div
                      className="glass-card rounded-2xl p-7 group hover:translate-y-[-3px] transition-all duration-400"
                      style={{ border: `1px solid ${color}20` }}
                      data-cursor="true"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div
                              className="font-mono text-[10px] tracking-widest uppercase"
                              style={{ color: `${color}80` }}
                            >
                              {period}
                            </div>
                            <span className="text-[#3A5A7A]">·</span>
                            <div
                              className="font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-full"
                              style={{ background: config.bg, border: `1px solid ${config.border}`, color }}
                            >
                              {config.label}
                            </div>
                          </div>
                          <h3 className="font-display font-black text-xl text-white">{role}</h3>
                          <div className="font-body text-sm mt-0.5" style={{ color: `${color}70` }}>{org}</div>
                        </div>
                        <div
                          className="w-3 h-3 rounded-full mt-1.5 flex-shrink-0 group-hover:scale-150 transition-transform duration-300"
                          style={{ background: color, boxShadow: `0 0 12px ${color}60` }}
                        />
                      </div>

                      <p className="text-[#7A9ABF] font-body text-sm leading-relaxed mb-5">{desc}</p>

                      {/* Achievements */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {achievements.map((a) => (
                          <span
                            key={a}
                            className="flex items-center gap-1.5 text-xs font-mono"
                            style={{ color: `${color}70` }}
                          >
                            <span className="w-1 h-1 rounded-full" style={{ background: color }} />
                            {a}
                          </span>
                        ))}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {tags.map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1 rounded-full font-mono text-xs border"
                            style={{ color: `${color}80`, borderColor: `${color}20`, background: `${color}06` }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center dot (desktop) */}
                  <div className="hidden lg:flex w-7 h-7 rounded-full border-2 flex-shrink-0 items-center justify-center z-10 transition-all duration-300"
                    style={{ borderColor: color, background: '#050B14', boxShadow: `0 0 24px ${color}40` }}
                  >
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden lg:block" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
