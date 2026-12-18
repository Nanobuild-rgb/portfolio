import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { About, Contact, Credentials, Marquee, Cursor, Expertise, Footer, Hero, Journey, Nav, ScrollProgress, Work } from './sections'

function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') ?? 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))] as const
}

export default function App() {
  const [theme, toggleTheme] = useTheme()

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1, anchors: true })
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    })
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <ScrollProgress />
      <Cursor />
      <Nav theme={theme} onTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Expertise />
        <Journey />
        <Work />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <div className="grain" aria-hidden />
    </>
  )
}
