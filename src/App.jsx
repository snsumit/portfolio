import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import ThreeBackground from './components/ThreeBackground'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    // Smooth scroll config for ScrollTrigger
    ScrollTrigger.defaults({ markers: false })

    // Lenis smooth scroll (optional — basic fallback)
    const handleScroll = () => ScrollTrigger.update()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      ScrollTrigger.killAll()
    }
  }, [])

  return (
    <div className="relative min-h-screen noise-overlay">
      {/* 3D Background */}
      <ThreeBackground />

      {/* Custom Cursor */}
      <Cursor />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
