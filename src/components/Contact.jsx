import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Replace these with your actual info
const CONTACT_INFO = {
  github: 'https://github.com/sumitsharma',     // ← Update with your GitHub URL
  linkedin: 'https://linkedin.com/in/sumitsharma', // ← Update with your LinkedIn URL
  email: "sn0779512@gmail.com",                    // ← Update with your email
  location: 'Indore, Madhya Pradesh, India',
}

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
)

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
)

const contactLinks = [
  {
    label: 'GitHub',
    value: 'github.com/sumitsharma',
    icon: <GitHubIcon />,
    href: CONTACT_INFO.github,
    color: '#00E5FF',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/sumitsharma',
    icon: <LinkedInIcon />,
    href: CONTACT_INFO.linkedin,
    color: '#A855F7',
  },
  {
    label: 'Email',
    value: CONTACT_INFO.email,
    icon: <EmailIcon />,
    href: `mailto:${CONTACT_INFO.email}`,
    color: '#10B981',
  },
  {
    label: 'Location',
    value: CONTACT_INFO.location,
    icon: <LocationIcon />,
    href: null,
    color: '#F59E0B',
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const headRef = useRef(null)
  const formRef = useRef(null)
  const leftRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [focused, setFocused] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    gsap.fromTo(headRef.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: headRef.current, start: 'top 80%' }
      }
    )
    gsap.fromTo(leftRef.current.children,
      { opacity: 0, x: -40 },
      {
        opacity: 1, x: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: leftRef.current, start: 'top 80%' }
      }
    )
    gsap.fromTo(formRef.current,
      { opacity: 0, x: 40 },
      {
        opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: formRef.current, start: 'top 85%' }
      }
    )
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_INFO.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject || `New Portfolio Message from ${form.name}`,
          message: form.message,
          _subject: `New Portfolio Message from ${form.name}`,
          _template: "table"
        })
      })

      if (response.ok) {
        gsap.to(formRef.current, {
          scale: 0.97, duration: 0.1, yoyo: true, repeat: 1, ease: 'power2.inOut',
          onComplete: () => {
            setSent(true)
            setForm({ name: '', email: '', subject: '', message: '' })
          }
        })
      } else {
        alert("Something went wrong. Please try again.")
      }
    } catch (error) {
      console.error(error)
      alert("Error sending message. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const inputClass = (field) => `
    w-full bg-white/3 border rounded-xl px-5 py-4 font-body text-sm text-[#E2F0FF] 
    placeholder-[#5A7A99] focus:outline-none transition-all duration-300 resize-none
    ${focused === field
      ? 'border-[#00E5FF]/50 bg-[#00E5FF]/5 shadow-[0_0_20px_rgba(0,229,255,0.08)] text-[#00E5FF]'
      : 'border-white/8 hover:border-white/15'
    }
  `

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 px-6 lg:px-12">
      {/* BG glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(0,229,255,0.05) 0%, transparent 70%)' }}
        />
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(168,85,247,0.04) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headRef} className="text-center mb-20">
          <div className="section-label mb-4">05 / Contact</div>
          <h2 className="font-display font-black text-5xl lg:text-7xl text-white leading-none mb-6">
            Let's{' '}
            <span style={{
              background: 'linear-gradient(135deg, #00E5FF, #A855F7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Connect
            </span>
          </h2>
          <p className="text-[#5A7A99] font-body text-lg max-w-lg mx-auto">
            Open to new opportunities, collaborations, and interesting conversations.
            Let's build something great together.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: Contact Links */}
          <div ref={leftRef} className="lg:col-span-2 space-y-4">
            <p className="font-mono text-xs tracking-widest uppercase text-[#3A5A7A] mb-6">— Reach out via</p>

            {contactLinks.map(({ label, value, icon, href, color }) => (
              <div
                key={label}
                className="glass-card rounded-2xl p-5 flex items-center gap-4 group transition-all duration-300 hover:translate-x-1"
                style={{ border: `1px solid ${color}12` }}
                data-cursor="true"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  style={{
                    background: `${color}12`,
                    color,
                    border: `1px solid ${color}20`,
                  }}
                >
                  {icon}
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] tracking-widest uppercase text-[#3A5A7A] mb-1">{label}</div>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noreferrer"
                      className="font-body text-sm transition-colors duration-300 truncate block"
                      style={{ color: '#C8DCF0', cursor: 'none' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = color}
                      onMouseLeave={(e) => e.currentTarget.style.color = '#C8DCF0'}
                    >
                      {value}
                    </a>
                  ) : (
                    <div className="font-body text-sm text-[#C8DCF0] truncate">{value}</div>
                  )}
                </div>
                {href && (
                  <div className="ml-auto flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5" style={{ color }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                )}
              </div>
            ))}

            {/* Availability card */}
            <div
              className="rounded-2xl p-6 mt-6"
              style={{
                background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(0,229,255,0.04))',
                border: '1px solid rgba(16,185,129,0.2)',
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-emerald-glow animate-pulse" />
                <span className="font-mono text-xs tracking-widest uppercase text-emerald-glow">Available for Work</span>
              </div>
              <p className="font-body text-sm text-[#5A7A99] leading-relaxed">
                Currently open to <span className="text-white/70">full-time roles</span>, freelance projects,
                and exciting collaborations. Response time: within 24 hours.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div ref={formRef} className="lg:col-span-3">
            {sent ? (
              <div
                className="rounded-2xl p-16 text-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,229,255,0.06), rgba(168,85,247,0.06))',
                  border: '1px solid rgba(0,229,255,0.2)',
                }}
              >
                <div className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl"
                  style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)' }}
                >
                  ✓
                </div>
                <h3 className="font-display font-black text-2xl text-white mb-3">Message Sent!</h3>
                <p className="text-[#5A7A99] font-body">Thank you for reaching out. I'll get back to you within 24 hours.</p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                  className="mt-6 font-mono text-xs text-[#5A7A99] hover:text-cyan-glow transition-colors"
                  style={{ cursor: 'none' }}
                >
                  Send another message →
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-8 space-y-5"
                style={{ border: '1px solid rgba(0,229,255,0.1)' }}
              >
                <div className="mb-6">
                  <h3 className="font-display font-bold text-xl text-white mb-1">Send a Message</h3>
                  <p className="font-body text-sm text-[#5A7A99]">Fill out the form and I'll get back to you shortly.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-[10px] tracking-widest uppercase text-[#5A7A99] block mb-2">
                      Name <span className="text-cyan-glow/60">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      placeholder="Your full name"
                      className={inputClass('name')}
                      style={{ cursor: 'none' }}
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] tracking-widest uppercase text-[#5A7A99] block mb-2">
                      Email <span className="text-cyan-glow/60">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      placeholder="your@email.com"
                      className={inputClass('email')}
                      style={{ cursor: 'none' }}
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[10px] tracking-widest uppercase text-[#5A7A99] block mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    onFocus={() => setFocused('subject')}
                    onBlur={() => setFocused(null)}
                    placeholder="What's this about?"
                    className={inputClass('subject')}
                    style={{ cursor: 'none' }}
                  />
                </div>

                <div>
                  <label className="font-mono text-[10px] tracking-widest uppercase text-[#5A7A99] block mb-2">
                    Message <span className="text-cyan-glow/60">*</span>
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    placeholder="Tell me about your project, opportunity, or just say hello..."
                    className={inputClass('message')}
                    style={{ cursor: 'none' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 rounded-xl font-display font-bold text-[#050B14] text-sm transition-all duration-300 flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-[0_0_40px_rgba(0,229,255,0.4)] hover:scale-[1.01] active:scale-[0.98]'
                    }`}
                  style={{
                    background: 'linear-gradient(135deg, #00E5FF, #00B8D9)',
                    cursor: loading ? 'wait' : 'none',
                  }}
                >
                  {loading ? 'Sending...' : (
                    <>
                      Send Message
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
