import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const roles = ['Enterprise Developer', 'System Architect', 'AI Integrator', 'MCP Builder']

// SVG Icons
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

export default function Hero() {
  const sectionRef = useRef(null)
  const tagRef = useRef(null)
  const word1Ref = useRef(null)
  const word2Ref = useRef(null)
  const subtitleRef = useRef(null)
  const descRef = useRef(null)
  const btnsRef = useRef(null)
  const statsRef = useRef(null)
  const scrollHintRef = useRef(null)
  const roleRef = useRef(null)
  const socialRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.8 })

    tl.fromTo(tagRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )
      .fromTo(word1Ref.current,
        { opacity: 0, y: 60, rotateX: -40 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.7, ease: 'back.out(1.4)' },
        '-=0.3'
      )
      .fromTo(word2Ref.current,
        { opacity: 0, y: 60, rotateX: -40 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.7, ease: 'back.out(1.4)' },
        '-=0.55'
      )
      .fromTo(subtitleRef.current,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(btnsRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.5)' },
        '-=0.4'
      )
      .fromTo(socialRef.current.children,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out' },
        '-=0.3'
      )
      .fromTo(statsRef.current.children,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
        '-=0.3'
      )
      .fromTo(scrollHintRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: 'power2.out' },
        '-=0.2'
      )

    // Animate role text cycling
    let idx = 0
    const cycleRoles = () => {
      idx = (idx + 1) % roles.length
      gsap.to(roleRef.current, {
        opacity: 0, y: -15, duration: 0.3, ease: 'power2.in',
        onComplete: () => {
          roleRef.current.textContent = roles[idx]
          gsap.to(roleRef.current, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' })
        }
      })
    }
    const interval = setInterval(cycleRoles, 2500)

    return () => clearInterval(interval)
  }, [])

  const handleScroll = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center px-6 lg:px-12 pt-24 pb-12 grid-bg"
    >
      {/* Radial glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(0,229,255,0.07) 0%, transparent 70%)' }}
        />
        <div className="absolute top-2/3 left-1/4 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(168,85,247,0.05) 0%, transparent 70%)' }}
        />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.04) 0%, transparent 70%)' }}
        />
      </div>

      {/* Scan line */}
      <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-glow/30 to-transparent scan-line pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <div>
            {/* Tag */}
            <div ref={tagRef} className="inline-flex items-center gap-3 mb-8 opacity-0">
              <span className="w-8 h-px bg-cyan-glow" />
              <span className="font-mono text-xs tracking-[0.3em] uppercase text-cyan-glow/70">
                Enterprise Software Developer
              </span>
              <span className="w-8 h-px bg-cyan-glow" />
            </div>

            {/* Name */}
            <h1
              className="font-display font-black leading-[1.05] mb-4"
              style={{ perspective: '800px' }}
            >
              <div
                ref={word1Ref}
                className="block text-white opacity-0"
                style={{
                  fontSize: 'clamp(2.5rem, 5.2vw, 5.2rem)',
                  letterSpacing: '-0.02em',
                }}
              >
                SUMIT
              </div>
              <div
                ref={word2Ref}
                className="block opacity-0"
                style={{
                  fontSize: 'clamp(2.5rem, 5.2vw, 5.2rem)',
                  letterSpacing: '-0.02em',
                  background: 'linear-gradient(135deg, #00E5FF 30%, #A855F7 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                SHARMA
              </div>
            </h1>

            {/* Dynamic role */}
            <div ref={subtitleRef} className="flex items-center gap-3 mb-6 opacity-0">
              <span className="font-mono text-sm text-[#5A7A99]">~/role</span>
              <span className="font-mono text-sm text-cyan-glow">→</span>
              <span
                ref={roleRef}
                className="font-display font-semibold text-lg text-white"
              >
                Enterprise Developer
              </span>
            </div>

            {/* Desc */}
            <p
              ref={descRef}
              className="text-[#8BAAC9] text-base leading-relaxed max-w-xl mb-8 opacity-0"
            >
              Building robust, scalable systems — from Uber-like platforms to AI-powered microservices.
              1+ year of enterprise experience with Java, crafting production-grade solutions that matter.
            </p>

            {/* CTA Buttons */}
            <div ref={btnsRef} className="flex flex-wrap gap-4 mb-8">
              <button
                onClick={() => handleScroll('#projects')}
                className="group px-7 py-3.5 rounded-lg font-body font-semibold text-[#050B14] bg-cyan-glow hover:bg-white transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,229,255,0.5)] text-sm active:scale-95 flex items-center gap-2"
                style={{ cursor: 'none' }}
              >
                View My Work
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </button>

              <button
                onClick={() => handleScroll('#contact')}
                className="px-7 py-3.5 rounded-lg font-body font-medium text-sm text-cyan-glow border border-cyan-glow/30 hover:border-cyan-glow/60 hover:bg-cyan-glow/5 transition-all duration-300"
                style={{ cursor: 'none' }}
              >
                Get In Touch
              </button>
            </div>

            {/* Social Links */}
            <div ref={socialRef} className="flex items-center gap-4">
              <span className="font-mono text-[10px] tracking-widest text-[#3A5A7A] uppercase">Find me</span>
              <div className="w-8 h-px bg-[#3A5A7A]/40" />
              <a
                href="https://github.com/snsumit"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-md text-[#5A7A99] hover:text-cyan-glow border border-transparent hover:border-cyan-glow/20 hover:bg-cyan-glow/5 transition-all duration-300 font-mono text-xs"
                style={{ cursor: 'none' }}
                aria-label="GitHub"
              >
                <GitHubIcon />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/sumit-sharma-316174313"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-md text-[#5A7A99] hover:text-cyan-glow border border-transparent hover:border-cyan-glow/20 hover:bg-cyan-glow/5 transition-all duration-300 font-mono text-xs"
                style={{ cursor: 'none' }}
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right: Stats Grid + Terminal */}
          <div className="hidden lg:flex flex-col gap-6">
            {/* Terminal block */}
            <div className="glass-card rounded-2xl p-6 glow-border relative overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/70 hover:bg-red-500 transition-colors cursor-none" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70 hover:bg-yellow-500 transition-colors cursor-none" />
                  <div className="w-3 h-3 rounded-full bg-emerald-glow/70 hover:bg-emerald-glow transition-colors cursor-none" />
                </div>
                <span className="font-mono text-[10px] text-[#5A7A99] bg-white/3 rounded px-2 py-0.5">sumit@portfolio:~</span>
              </div>
              <div className="font-mono text-sm space-y-2">
                <div>
                  <span className="text-cyan-glow">→</span>
                  <span className="text-[#5A7A99]"> cat profile.json</span>
                </div>
                <div className="text-[#5A7A99] pl-2">{`{`}</div>
                <div className="pl-6">
                  <span className="text-violet-glow">"name"</span>
                  <span className="text-[#5A7A99]">: </span>
                  <span className="text-emerald-glow">"Sumit Sharma"</span>
                  <span className="text-[#5A7A99]">,</span>
                </div>
                <div className="pl-6">
                  <span className="text-violet-glow">"role"</span>
                  <span className="text-[#5A7A99]">: </span>
                  <span className="text-emerald-glow">"Enterprise Developer"</span>
                  <span className="text-[#5A7A99]">,</span>
                </div>
                <div className="pl-6">
                  <span className="text-violet-glow">"primary"</span>
                  <span className="text-[#5A7A99]">: </span>
                  <span className="text-emerald-glow">"Java + Spring Boot"</span>
                  <span className="text-[#5A7A99]">,</span>
                </div>
                <div className="pl-6">
                  <span className="text-violet-glow">"focus"</span>
                  <span className="text-[#5A7A99]">: [</span>
                  <span className="text-emerald-glow">"AI"</span>
                  <span className="text-[#5A7A99]">, </span>
                  <span className="text-emerald-glow">"MCP"</span>
                  <span className="text-[#5A7A99]">, </span>
                  <span className="text-emerald-glow">"Microservices"</span>
                  <span className="text-[#5A7A99]">]</span>
                  <span className="text-[#5A7A99]">,</span>
                </div>
                <div className="pl-6">
                  <span className="text-violet-glow">"location"</span>
                  <span className="text-[#5A7A99]">: </span>
                  <span className="text-emerald-glow">"Indore, India"</span>
                  <span className="text-[#5A7A99]">,</span>
                </div>
                <div className="pl-6">
                  <span className="text-violet-glow">"status"</span>
                  <span className="text-[#5A7A99]">: </span>
                  <span className="text-emerald-glow">"open_to_work"</span>
                </div>
                <div className="text-[#5A7A99] pl-2">{`}`}</div>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-cyan-glow">→</span>
                  <span className="text-white/50">_</span>
                  <span className="inline-block w-2 h-4 bg-cyan-glow/80 animate-pulse" />
                </div>
              </div>

              {/* Subtle corner glow */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(ellipse, rgba(0,229,255,0.08) 0%, transparent 70%)' }}
              />
            </div>

            {/* Stats row */}
            <div ref={statsRef} className="grid grid-cols-3 gap-4">
              {[
                { num: '1+', label: 'Year Experience', icon: '⚡' },
                { num: '20+', label: 'Projects Built', icon: '🚀' },
                { num: '15+', label: 'Tech Mastered', icon: '🛠' },
              ].map(({ num, label, icon }) => (
                <div
                  key={label}
                  className="glass-card rounded-xl p-5 text-center hover:border-cyan-glow/30 transition-all duration-300 opacity-0 group cursor-none"
                  style={{ border: '1px solid rgba(0,229,255,0.08)' }}
                >
                  <div className="text-lg mb-1">{icon}</div>
                  <div
                    className="font-display font-black text-3xl mb-1"
                    style={{
                      background: 'linear-gradient(135deg, #00E5FF, #A855F7)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {num}
                  </div>
                  <div className="font-mono text-[10px] tracking-wider uppercase text-[#5A7A99]">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        ref={scrollHintRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
      >
        <div className="w-6 h-9 rounded-full border border-[#5A7A99]/40 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-cyan-glow/60 animate-bounce" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#5A7A99]">Scroll</span>
      </div>
    </section>
  )
}
