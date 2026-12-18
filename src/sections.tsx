import { useEffect, useRef, useState, type ReactNode, type PointerEvent as RPointerEvent } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useInView,
  useMotionValue,
  animate,
} from 'motion/react'
import { profile, stats, expertise, timeline, projects, credentials, type Project, type Category, type Credential } from './data'

const ease = [0.22, 1, 0.36, 1] as const

/* ---------- small building blocks ---------- */

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  return (
    <motion.div style={{ x, y, display: 'inline-block' }} onPointerMove={onMove} onPointerLeave={() => (x.set(0), y.set(0))}>
      {children}
    </motion.div>
  )
}

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="section-head">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
    </Reveal>
  )
}

/* ---------- global chrome ---------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="progress" style={{ scaleX }} />
}

export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 })
  const sy = useSpring(y, { stiffness: 500, damping: 40 })
  const [hover, setHover] = useState(false)
  const [enabled] = useState(() => matchMedia('(pointer: fine)').matches)

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHover(!!(e.target as Element).closest?.('a, button, [data-hover]'))
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <motion.div className="cursor" style={{ x: sx, y: sy }} animate={{ scale: hover ? 2.4 : 1 }} transition={{ duration: 0.2 }} />
  )
}

const navLinks = [
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['journey', 'Journey'],
  ['work', 'Work'],
  ['credentials', 'Credentials'],
  ['contact', 'Contact'],
] as const

export function Nav({ theme, onTheme }: { theme: string; onTheme: () => void }) {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 40)
    addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => {
      removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <motion.header
      className={`nav ${scrolled ? 'nav--solid' : ''}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease, delay: 0.3 }}
    >
      <a href="#top" className="logo" aria-label="Back to top">
        DA<span>.</span>
      </a>
      <nav>
        {navLinks.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>
            {active === id && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 400, damping: 35 }} />}
            <span className="nav-label">{label}</span>
          </a>
        ))}
      </nav>
      <button className="theme-btn" onClick={onTheme} aria-label="Toggle colour theme">
        <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </motion.span>
      </button>
    </motion.header>
  )
}

/* ---------- hero ---------- */

function WaveCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext('2d')!
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const m = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }
    let w = 0
    let h = 0
    let raf = 0

    const resize = () => {
      w = c.clientWidth
      h = c.clientHeight
      c.width = w * dpr
      c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const onMove = (e: PointerEvent) => {
      m.tx = e.clientX / innerWidth
      m.ty = e.clientY / innerHeight
    }

    const LINES = 44
    const draw = (t: number) => {
      m.x += (m.tx - m.x) * 0.04
      m.y += (m.ty - m.y) * 0.04
      ctx.clearRect(0, 0, w, h)
      const light = document.documentElement.dataset.theme === 'light'
      for (let i = 0; i < LINES; i++) {
        const p = i / (LINES - 1)
        ctx.beginPath()
        for (let x = 0; x <= w + 8; x += 8) {
          const nx = x / w
          const base = h * (0.92 - 0.75 * nx)
          const wave = Math.sin(nx * 3.2 + t * 0.00035 + p * 1.4 + m.x * 1.5) * h * 0.11
          const spread = (p - 0.5) * h * (0.18 + 0.12 * Math.sin(nx * Math.PI * 1.5 + t * 0.00025 + m.y * 2))
          const y = base + wave + spread
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
        const a = (light ? 0.35 : 0.22) + 0.4 * Math.sin(p * Math.PI)
        ctx.strokeStyle = `hsla(${255 + p * 75}, 90%, ${light ? 55 : 65}%, ${a})`
        ctx.lineWidth = 1
        ctx.stroke()
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    resize()
    addEventListener('resize', resize)
    addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className="wave" aria-hidden />
}

function RotatingWords({ words }: { words: string[] }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2600)
    return () => clearInterval(id)
  }, [words.length])
  return (
    <span className="rotator">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.5, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function Hero() {
  const words = profile.name.split(' ')
  let n = 0
  return (
    <section className="hero" id="top">
      <WaveCanvas />
      <div className="hero-inner">
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <span className="dot" /> Open to AI PM & product internships
        </motion.p>
        <h1 className="hero-name" aria-label={profile.name}>
          {words.map((word) => (
            <span key={word} className="hero-word" aria-hidden>
              {word.split('').map((ch) => {
                const i = n++
                return (
                  <motion.span
                    key={i}
                    initial={{ y: '110%', rotate: 8 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ duration: 0.9, ease, delay: 0.35 + i * 0.035 }}
                  >
                    {ch}
                  </motion.span>
                )
              })}
            </span>
          ))}
        </h1>
        <motion.p className="hero-role" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8, ease }}>
          <em>{profile.roleLine}</em>, building <RotatingWords words={profile.rotating} />
        </motion.p>
        <motion.div className="hero-cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8, ease }}>
          <Magnetic>
            <a href="#work" className="btn btn--primary">See the work <Arrow /></a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="btn btn--ghost">Get in touch</a>
          </Magnetic>
        </motion.div>
      </div>
      <motion.a href="#about" className="scroll-cue" aria-label="Scroll down" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
        <span />
      </motion.a>
    </section>
  )
}

/* ---------- about + stats ---------- */

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const ctl = animate(0, to, { duration: 1.6, ease, onUpdate: (n) => setV(Math.round(n)) })
    return () => ctl.stop()
  }, [inView, to])
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  )
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="about-grid">
        {profile.photo && (
        <Reveal className="about-photo-wrap">
          <motion.figure className="about-photo" whileHover={{ rotate: -2, scale: 1.02 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }}>
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} loading="lazy" />
            <figcaption>
              <span className="dot" /> {profile.location}
            </figcaption>
          </motion.figure>
        </Reveal>
        )}
        <Reveal>
          <span className="kicker">About</span>
          <p className="about-lead">
            I study problems where they actually happen: a textile godown, a kirana counter, a skincare consultation. Then I ship the smallest AI product that proves the fix.
          </p>
          <p className="muted">{profile.intro}</p>
        </Reveal>
        <div className="stats about-stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="stat">
              <div className="stat-num">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="stat-label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- marquee ---------- */

const marqueeRows = [
  ['Claude API', 'MCP', 'AI agents', 'RAG', 'Sarvam AI', 'Gemini', 'Ollama', 'PydanticAI', 'n8n', 'Voice UX', 'Prompt engineering'],
  ['PRDs', 'MVP validation', 'Metric design', 'Next.js', 'React', 'Python', 'Streamlit', 'SQLite', 'Financial modelling', 'Import logistics', 'Bloomberg'],
]

export function Marquee() {
  return (
    <section className="marquee" aria-label="Tools and skills">
      {marqueeRows.map((row, i) => (
        <div key={i} className={`marquee-row ${i % 2 ? 'marquee-row--rev' : ''}`}>
          <div className="marquee-track">
            {[...row, ...row].map((t, j) => (
              <span key={j} className="marquee-item" aria-hidden={j >= row.length}>
                {t}
                <i className="marquee-star">✦</i>
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

/* ---------- expertise ---------- */

export function Expertise() {
  const onMove = (e: RPointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <section id="expertise" className="section">
      <SectionHead kicker="Expertise" title="Product sense, built by hand." />
      <div className="cards3">
        {expertise.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.1}>
            <article className="spot-card" onPointerMove={onMove}>
              <span className="card-index">0{i + 1}</span>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
              <div className="chips">
                {e.chips.map((c) => (
                  <span key={c} className="chip">{c}</span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- journey timeline ---------- */

export function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  return (
    <section id="journey" className="section">
      <SectionHead kicker="Journey" title="Where the instincts come from." />
      <div className="timeline" ref={ref}>
        <div className="tl-track" />
        <motion.div className="tl-fill" style={{ scaleY }} />
        {timeline.map((t, i) => (
          <motion.div
            key={t.title}
            className={`tl-item ${i % 2 ? 'tl-right' : 'tl-left'}`}
            initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease }}
          >
            <span className={`tl-node tl-node--${t.kind}`} />
            <div className="tl-card">
              <span className="tl-when">{t.when}</span>
              <h3>{t.title}</h3>
              <p className="tl-org">{t.org}</p>
              <ul>
                {t.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ---------- projects ---------- */

const filters: ('All' | Category)[] = ['All', 'AI Products', 'Business Systems', 'Strategy & Research']

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const rx = useSpring(0, { stiffness: 250, damping: 20 })
  const ry = useSpring(0, { stiffness: 250, damping: 20 })
  const onMove = (e: RPointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10)
  }
  const initials = p.name.split(/[\s:]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('')
  return (
    <motion.button
      layout
      className="proj"
      onClick={onOpen}
      onPointerMove={onMove}
      onPointerLeave={() => (rx.set(0), ry.set(0))}
      style={{ rotateX: rx, rotateY: ry, ['--h' as string]: p.hue }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.45, ease }}
    >
      <div className={`proj-cover ${p.image ? 'has-img' : ''}`}>
        {p.image ? (
          <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" />
        ) : p.logo ? (
          <img src={p.logo} alt={`${p.name} logo`} className="proj-logo" loading="lazy" />
        ) : (
          <span className="proj-mono">{initials}</span>
        )}
        <span className="proj-cat">{p.category}</span>
        {p.status && <span className="proj-status">{p.status}</span>}
        {p.links && (
          <span className="proj-live">
            {p.links.some((l) => l.label.startsWith('Live')) ? <><span className="dot" /> Live</> : 'Code'}
          </span>
        )}
      </div>
      <div className="proj-body">
        <h3>{p.name}</h3>
        <p className="proj-team">{p.team}</p>
        <p>{p.what}</p>
        <div className="chips chips--sm">
          {p.stack.map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>
      </div>
    </motion.button>
  )
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div className="modal-bg" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        className="modal"
        role="dialog"
        aria-modal
        aria-label={p.name}
        onClick={(e) => e.stopPropagation()}
        style={{ ['--h' as string]: p.hue }}
        initial={{ y: 60, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.45, ease }}
        data-lenis-prevent
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        {p.image && <img className="modal-shot" src={p.image} alt={`${p.name} screenshot`} />}
        <div className="modal-head">
          <span className="proj-cat">{p.category}</span>
          <h3>{p.name}</h3>
          <p className="modal-team">{p.team}{p.status ? ` · ${p.status}` : ''}</p>
          <p className="modal-what">{p.what}</p>
        </div>
        <div className="chips">
          {p.stack.map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>
        {p.links && (
          <div className="modal-links">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn--primary">
                {l.label} <Arrow />
              </a>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

export function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [open, setOpen] = useState<Project | null>(null)
  const shown = projects.filter((p) => filter === 'All' || p.category === filter)

  return (
    <section id="work" className="section">
      <SectionHead kicker="Selected work" title="Problems I couldn't leave alone." />
      <Reveal className="filters">
        {filters.map((f) => (
          <button key={f} className={`filter ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>
            {filter === f && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 400, damping: 35 }} />}
            <span>
              {f} <sup>{f === 'All' ? projects.length : projects.filter((p) => p.category === f).length}</sup>
            </span>
          </button>
        ))}
      </Reveal>
      <motion.div layout className="proj-grid">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ProjectCard key={p.id} p={p} onOpen={() => setOpen(p)} />
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>{open && <ProjectModal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}

/* ---------- credentials ---------- */

export function Credentials() {
  const [open, setOpen] = useState<Credential | null>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])
  const withImg = credentials.filter((c) => c.image)
  const textOnly = credentials.filter((c) => !c.image)
  return (
    <section id="credentials" className="section">
      <SectionHead kicker="Credentials" title="Certificates, not just claims." />
      <div className="cred-grid">
        {withImg.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.06}>
            <motion.button className="cred" onClick={() => setOpen(c)} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
              <div className="cred-img">
                <img src={c.image} alt={`${c.title} certificate`} loading="lazy" />
              </div>
              <div className="cred-body">
                <h3>{c.title}</h3>
                <p>{c.issuer}{c.date ? ` · ${c.date}` : ''}</p>
              </div>
            </motion.button>
          </Reveal>
        ))}
      </div>
      <Reveal className="cred-extra">
        {textOnly.map((c) => (
          <span key={c.title} className="chip chip--lg">{c.title}</span>
        ))}
      </Reveal>
      <AnimatePresence>
        {open && (
          <motion.div className="modal-bg" onClick={() => setOpen(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.figure
              className="lightbox"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
            >
              <img src={open.image} alt={`${open.title} certificate`} />
              <figcaption>
                <span>{open.title} · {open.issuer}</span>
                {open.href && (
                  <a href={open.href} target="_blank" rel="noreferrer" className="btn btn--primary">Verify <Arrow /></a>
                )}
              </figcaption>
              <button className="modal-close" onClick={() => setOpen(null)} aria-label="Close">×</button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ---------- contact + footer ---------- */

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <section id="contact" className="section contact">
      <Reveal>
        <span className="kicker">Contact</span>
        <h2 className="contact-title">
          Building an AI product?
          <br />
          <span className="grad">Let&apos;s talk.</span>
        </h2>
        <p className="muted contact-sub">Open to AI PM, product and AI-related internships and projects.</p>
      </Reveal>
      <Reveal delay={0.15} className="contact-actions">
        <Magnetic>
          <a className="btn btn--primary btn--lg" href={`mailto:${profile.email}`}>Email me <Arrow /></a>
        </Magnetic>
        <button className="btn btn--ghost btn--lg" onClick={copy}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={String(copied)} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>
              {copied ? 'Copied ✓' : 'Copy email'}
            </motion.span>
          </AnimatePresence>
        </button>
        <a className="btn btn--ghost btn--lg" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        {profile.linkedin && (
          <a className="btn btn--ghost btn--lg" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        )}
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span className="muted">
        Layout inspired by Yuji Sato&apos;s{' '}
        <a href="https://github.com/yujisatojr/react-portfolio-template" target="_blank" rel="noreferrer">react-portfolio-template</a>
      </span>
    </footer>
  )
}

/* ---------- icons ---------- */

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden className="arrow">
      <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
    </svg>
  )
}
function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" strokeLinejoin="round" />
    </svg>
  )
}
