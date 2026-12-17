import { useEffect, useState } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import Hero from './components/Hero'
import Pills from './components/Pills'
import Gallery from './components/Gallery'
import { About, ResearchProjects, Publications, People, Collaborations, JoinUs } from './components/Panels'
import { tabs, contact } from './data/content'

const panels = {
  about: About,
  research: ResearchProjects,
  publications: Publications,
  people: People,
  collaborations: Collaborations,
  gallery: Gallery,
  join: JoinUs,
}

// Old links (#robotics) land on the merged Research & Projects pill.
const aliases = { robotics: 'research', news: 'join' }

const fromHash = () => {
  const raw = window.location.hash.slice(1)
  const h = aliases[raw] || raw
  return tabs.some(t => t.id === h) ? h : 'about'
}

export default function App() {
  const [active, setActive] = useState(fromHash)

  useEffect(() => {
    const onHash = () => setActive(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const change = id => {
    if (id === active) return
    history.pushState(null, '', `#${id}`)
    setActive(id)
    const bar = document.querySelector('.coai .pillbar')
    if (bar && bar.getBoundingClientRect().top < 0) bar.scrollIntoView({ behavior: 'smooth' })
  }

  const Panel = panels[active]

  return (
    <MotionConfig reducedMotion="user">
      <div className="coai">
        <Hero />
        <Pills active={active} onChange={change} />
        <main className="wrap">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <Panel />
            </motion.div>
          </AnimatePresence>
        </main>
        <footer className="site">
          <div className="wrap">
            <div className="cols">
              <div>
                <h3>Contact</h3>
                {contact.lines.map(l => <div key={l}>{l}</div>)}
              </div>
              <div>
                <h3>Links</h3>
                {contact.links.map(l => (
                  <div key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></div>
                ))}
              </div>
            </div>
            <p className="closing">{contact.closing}</p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}
