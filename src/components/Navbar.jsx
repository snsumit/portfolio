import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
    )

    const onScroll = () => {
      setScrolled(window.scrollY > 50)

      // Active section tracking
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact']
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050B14]/92 backdrop-blur-xl border-b border-cyan-glow/10 shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleLink(e, '#hero')}
          className="font-display font-black text-xl tracking-tight group flex items-center gap-1"
          style={{ cursor: 'none' }}
        >
          <span className="w-7 h-7 rounded-md bg-cyan-glow/10 border border-cyan-glow/30 flex items-center justify-center text-cyan-glow text-xs font-mono group-hover:bg-cyan-glow/20 transition-colors duration-300">SS</span>
          <span className="text-cyan-glow">.</span>
        </a>

        {/* Desktop Links — centered */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map(({ label, href }) => {
            const isActive = activeSection === href.replace('#', '')
            return (
              <li key={label}>
                <a
                  href={href}
                  onClick={(e) => handleLink(e, href)}
                  className={`font-mono text-xs tracking-[0.2em] uppercase px-4 py-2 rounded-md transition-all duration-300 relative group ${
                    isActive
                      ? 'text-cyan-glow bg-cyan-glow/8'
                      : 'text-[#5A7A99] hover:text-cyan-glow hover:bg-cyan-glow/5'
                  }`}
                  style={{ cursor: 'none' }}
                >
                  {label}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-glow" />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right: Status + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-glow/20 bg-emerald-glow/5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow animate-pulse" />
            <span className="font-mono text-[10px] tracking-widest text-emerald-glow uppercase">Available</span>
          </div>
          <a
            href="#contact"
            onClick={(e) => handleLink(e, '#contact')}
            className="px-5 py-2.5 rounded-md font-body font-semibold text-sm text-[#050B14] bg-cyan-glow hover:bg-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] active:scale-95"
            style={{ cursor: 'none' }}
          >
            Hire Me →
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-md hover:bg-white/5 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ cursor: 'none' }}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-cyan-glow transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-6 h-0.5 bg-cyan-glow transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`w-6 h-0.5 bg-cyan-glow transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-400 overflow-hidden ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-[#050B14]/97 backdrop-blur-xl border-t border-cyan-glow/10 px-6 py-6 flex flex-col gap-2">
          {links.map(({ label, href }) => {
            const isActive = activeSection === href.replace('#', '')
            return (
              <a
                key={label}
                href={href}
                onClick={(e) => handleLink(e, href)}
                className={`font-mono text-sm tracking-widest uppercase py-3 px-4 rounded-lg transition-all duration-300 ${
                  isActive ? 'text-cyan-glow bg-cyan-glow/8' : 'text-[#5A7A99] hover:text-cyan-glow hover:bg-white/4'
                }`}
                style={{ cursor: 'none' }}
              >
                {label}
              </a>
            )
          })}
          <div className="pt-4 border-t border-white/5">
            <a
              href="#contact"
              onClick={(e) => handleLink(e, '#contact')}
              className="w-full py-3 rounded-lg font-body font-semibold text-sm text-[#050B14] bg-cyan-glow text-center block"
              style={{ cursor: 'none' }}
            >
              Hire Me →
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
