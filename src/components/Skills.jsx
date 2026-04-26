import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const skillGroups = [
  {
    title: 'Backend & Core',
    color: '#00E5FF',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
      </svg>
    ),
    skills: [
      { name: 'Java', level: 88 },
      { name: 'Spring Boot', level: 82 },
      { name: 'Microservices', level: 80 },
      { name: 'REST APIs', level: 85 },
    ],
  },
  {
    title: 'Frontend',
    color: '#A855F7',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    skills: [
      { name: 'JavaScript', level: 78 },
      { name: 'React.js', level: 74 },
      { name: 'Node.js', level: 72 },
      { name: 'HTML/CSS', level: 80 },
    ],
  },
  {
    title: 'Databases',
    color: '#10B981',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'PostgreSQL', level: 83 },
      { name: 'MongoDB', level: 80 },
      { name: 'DB Design', level: 82 },
    ],
  },
  {
    title: 'Architecture & AI',
    color: '#F59E0B',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
    skills: [
      { name: 'System Design', level: 78 },
      { name: 'AI Integration', level: 70 },
      { name: 'MCP Servers', level: 65 },
      { name: 'Docker', level: 68 },
    ],
  },
]

const techBadges = [
  { name: 'Java', level: 'Expert' },
  { name: 'Spring Boot', level: 'Expert' },
  { name: 'React', level: 'Proficient' },
  { name: 'JavaScript', level: 'Proficient' },
  { name: 'Node.js', level: 'Proficient' },
  { name: 'MySQL', level: 'Expert' },
  { name: 'PostgreSQL', level: 'Expert' },
  { name: 'MongoDB', level: 'Proficient' },
  { name: 'Microservices', level: 'Proficient' },
  { name: 'Docker', level: 'Intermediate' },
  { name: 'REST API', level: 'Expert' },
  { name: 'System Design', level: 'Proficient' },
  { name: 'AI / LLM', level: 'Learning' },
  { name: 'MCP Protocol', level: 'Learning' },
  { name: 'Git', level: 'Expert' },
  { name: 'Kafka', level: 'Intermediate' },
  { name: 'Redis', level: 'Intermediate' },
  { name: 'JWT', level: 'Proficient' },
  { name: 'Groovy', level: 'Proficient' },
  { name: 'FreeMarker', level: 'Proficient' },
]

const levelColors = {
  'Expert': 'rgba(0,229,255,0.12)',
  'Expert-border': 'rgba(0,229,255,0.3)',
  'Proficient': 'rgba(168,85,247,0.10)',
  'Proficient-border': 'rgba(168,85,247,0.25)',
  'Intermediate': 'rgba(16,185,129,0.08)',
  'Intermediate-border': 'rgba(16,185,129,0.20)',
  'Learning': 'rgba(245,158,11,0.08)',
  'Learning-border': 'rgba(245,158,11,0.20)',
}

function SkillBar({ name, level, color, delay }) {
  const barRef = useRef(null)
  const fillRef = useRef(null)

  useEffect(() => {
    ScrollTrigger.create({
      trigger: barRef.current,
      start: 'top 85%',
      onEnter: () => {
        gsap.fromTo(fillRef.current,
          { width: '0%' },
          { width: `${level}%`, duration: 1.4, ease: 'power3.out', delay: delay * 0.1 }
        )
      },
    })
  }, [level, delay])

  return (
    <div ref={barRef} className="group">
      <div className="flex justify-between mb-2">
        <span className="font-body text-sm font-medium text-[#C8DCF0] group-hover:text-white transition-colors">{name}</span>
        <span className="font-mono text-xs tabular-nums" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          ref={fillRef}
          className="h-full rounded-full relative"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}70)`,
            width: '0%',
            boxShadow: `0 0 8px ${color}50`,
          }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div
              className="absolute inset-0 -translate-x-full animate-[shimmer_2s_ease-in-out_infinite]"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  const sectionRef = useRef(null)
  const headRef = useRef(null)
  const badgesRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(headRef.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: headRef.current, start: 'top 80%' }
      }
    )
    Array.from(cardsRef.current.children).forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%', delay: i * 0.08 }
        }
      )
    })
    gsap.fromTo(badgesRef.current.children,
      { opacity: 0, y: 20, scale: 0.9 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.04, ease: 'back.out(1.5)',
        scrollTrigger: { trigger: badgesRef.current, start: 'top 85%' }
      }
    )
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="relative py-32 px-6 lg:px-12">
      {/* Background glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(168,85,247,0.06) 0%, transparent 70%)' }}
      />
      <div className="absolute left-0 bottom-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,229,255,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headRef} className="mb-20">
          <div className="section-label mb-4">02 / Skills</div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-display font-black text-5xl lg:text-6xl text-white leading-none">
              Technical{' '}
              <span style={{
                background: 'linear-gradient(135deg, #00E5FF, #A855F7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Arsenal
              </span>
            </h2>
            <p className="text-[#5A7A99] font-body text-base max-w-sm lg:text-right">
              A robust toolkit built through hands-on enterprise development and personal projects.
            </p>
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-20">
          {skillGroups.map(({ title, color, icon, skills }, gi) => (
            <div
              key={title}
              className="glass-card rounded-2xl p-6 hover:translate-y-[-4px] transition-all duration-400 group"
              style={{
                border: `1px solid ${color}20`,
              }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ background: `${color}12`, color, border: `1px solid ${color}25` }}
                >
                  {icon}
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white">{title}</div>
                  <div className="font-mono text-[10px] tracking-wider uppercase" style={{ color: `${color}70` }}>
                    {skills.length} skills
                  </div>
                </div>
              </div>

              {/* Skill bars */}
              <div className="space-y-4">
                {skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    {...skill}
                    color={color}
                    delay={gi * 4 + si}
                  />
                ))}
              </div>

              {/* Bottom gradient line */}
              <div
                className="mt-6 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ background: `linear-gradient(90deg, ${color}60, transparent)` }}
              />
            </div>
          ))}
        </div>

        {/* Tech Badges */}
        <div>
          <div className="flex items-center gap-4 mb-6">
            <div className="section-label">Technologies I work with</div>
            <div className="flex items-center gap-3 ml-4">
              {[
                ['Expert', '#00E5FF'],
                ['Proficient', '#A855F7'],
                ['Intermediate', '#10B981'],
                ['Learning', '#F59E0B'],
              ].map(([label, color]) => (
                <div key={label} className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                  <span className="font-mono text-[9px] tracking-wider text-[#3A5A7A] uppercase">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div ref={badgesRef} className="flex flex-wrap gap-2.5">
            {techBadges.map(({ name, level }) => (
              <div
                key={name}
                className="tech-badge px-4 py-2 rounded-full font-mono text-xs text-[#8BAAC9] hover:text-white transition-all duration-300 cursor-none"
                style={{
                  background: levelColors[level],
                  borderColor: levelColors[`${level}-border`],
                }}
                data-cursor="true"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
