import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current

    let posX = 0, posY = 0
    let ringX = 0, ringY = 0

    const onMove = (e) => {
      posX = e.clientX
      posY = e.clientY
      gsap.to(dot, { x: posX, y: posY, duration: 0.1, ease: 'power2.out' })
    }

    const lerp = () => {
      ringX += (posX - ringX) * 0.1
      ringY += (posY - ringY) * 0.1
      gsap.set(ring, { x: ringX, y: ringY })
      requestAnimationFrame(lerp)
    }
    lerp()

    const onEnter = () => {
      dot.classList.add('active')
      ring.classList.add('active')
    }
    const onLeave = () => {
      dot.classList.remove('active')
      ring.classList.remove('active')
    }

    window.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    // Observe future DOM additions
    const observer = new MutationObserver(() => {
      document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
