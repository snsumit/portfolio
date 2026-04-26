import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const traits = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
      </svg>
    ),
    label: 'System Thinker',
    desc: 'Designs solutions from ground up — db schema to infra architecture.',
    color: '#00E5FF',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.848 0-5.657-.311-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    label: 'Problem Solver',
    desc: 'DSA & algorithmic thinking applied to real engineering challenges.',
    color: '#A855F7',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    label: 'AI Explorer',
    desc: 'Actively learning AI integration and building MCP server tooling.',
    color: '#10B981',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
    label: 'Builder Mindset',
    desc: 'From concept to deployed product — ships complete, end-to-end work.',
    color: '#F59E0B',
  },
]

export default function About() {
  const sectionRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(leftRef.current.children,
      { opacity: 0, x: -50 },
      {
        opacity: 1, x: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: leftRef.current, start: 'top 80%' }
      }
    )
    gsap.fromTo(rightRef.current.children,
      { opacity: 0, x: 50 },
      {
        opacity: 1, x: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: rightRef.current, start: 'top 80%' }
      }
    )
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-32 px-6 lg:px-12 grid-bg">
      {/* Scan line */}
      <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-mid/20 to-transparent pointer-events-none scan-line" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div ref={leftRef} className="space-y-8">
            <div>
              <div className="section-label mb-4">01 / About</div>
              <h2 className="font-display font-black text-5xl lg:text-6xl text-white leading-none mb-6">
                The Developer{' '}
                <br />
                <span style={{
                  background: 'linear-gradient(135deg, #00E5FF, #A855F7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Behind the Code
                </span>
              </h2>
            </div>

            <p className="text-[#8BAAC9] font-body text-lg leading-relaxed">
              I'm <span className="text-white font-semibold">Sumit Sharma</span> — an enterprise software developer
              with 1+ year of focused experience building production-grade systems. Based in <span className="text-white/70">Indore, India</span>,
              I specialize in crafting scalable backend solutions with Java and Spring Boot.
            </p>

            <p className="text-[#8BAAC9] font-body text-base leading-relaxed">
              My engineering philosophy: <span className="text-white/80 italic">understand the system first, then build it right.</span>{' '}
              I've built complex platforms — from Uber-like applications to distributed microservice quiz systems —
              and I'm deep in the world of AI integration, building MCP servers that bridge language models with enterprise data.
            </p>

            <p className="text-[#8BAAC9] font-body text-base leading-relaxed">
              Beyond backend, I hold my own in database design (MySQL, PostgreSQL, MongoDB),
              frontend work (JavaScript, React), and the broader software craft: system design,
              problem solving, and clean architecture patterns.
            </p>

            {/* Info chips */}
            <div className="flex flex-wrap gap-3 pt-2">
              {[
                { icon: '📍', text: 'Indore, India', color: 'rgba(0,229,255,0.08)', border: 'rgba(0,229,255,0.15)' },
                { icon: '💼', text: '1+ Year Experience', color: 'rgba(168,85,247,0.06)', border: 'rgba(168,85,247,0.15)' },
                { icon: '🎯', text: 'Open to Opportunities', color: 'rgba(16,185,129,0.06)', border: 'rgba(16,185,129,0.15)' },
                { icon: '🤖', text: 'Learning AI / MCP', color: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.15)' },
              ].map(({ icon, text, color, border }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full"
                  style={{ background: color, border: `1px solid ${border}` }}
                >
                  <span className="text-sm">{icon}</span>
                  <span className="font-mono text-xs text-[#C8DCF0]">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Trait Cards */}
          <div ref={rightRef} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {traits.map(({ icon, label, desc, color }) => (
              <div
                key={label}
                className="glass-card rounded-2xl p-6 group transition-all duration-400 hover:translate-y-[-4px]"
                style={{ border: `1px solid ${color}15` }}
                data-cursor="true"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                  style={{ background: `${color}12`, color, border: `1px solid ${color}25` }}
                >
                  {icon}
                </div>
                <div className="font-display font-bold text-base text-white mb-2 group-hover:text-opacity-90 transition-colors duration-300"
                  style={{ '--tw-text-opacity': 1 }}>
                  {label}
                </div>
                <p className="font-body text-sm text-[#5A7A99] leading-relaxed">
                  {desc}
                </p>
                {/* Bottom accent */}
                <div
                  className="mt-4 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${color}60, transparent)` }}
                />
              </div>
            ))}

            {/* Quote card */}
            <div
              className="sm:col-span-2 rounded-2xl p-6 relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(0,229,255,0.06), rgba(168,85,247,0.06))',
                border: '1px solid rgba(0,229,255,0.15)',
              }}
            >
              <div className="absolute top-2 left-6 font-display text-7xl text-cyan-glow/15 leading-none select-none pointer-events-none">"</div>
              <div className="absolute bottom-2 right-6 font-display text-7xl text-violet-glow/10 leading-none select-none pointer-events-none rotate-180">"</div>
              <p className="font-display font-medium text-lg text-white/80 leading-relaxed pt-4 relative z-10">
                Build it right, build it scalable, and always keep learning —
                that's what separates good engineers from great ones.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono text-[#050B14]"
                  style={{ background: 'linear-gradient(135deg, #00E5FF, #A855F7)' }}
                >
                  SS
                </div>
                <div>
                  <div className="font-mono text-xs text-white/60">Sumit Sharma</div>
                  <div className="font-mono text-[10px] text-[#5A7A99]">Enterprise Developer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
