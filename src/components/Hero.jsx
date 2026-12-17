import { motion } from 'framer-motion'
import { hero } from '../data/content'

const ease = [0.22, 1, 0.36, 1]
const rise = (delay, y = 20) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
})

// Fixed particle positions (left %, top %, size px, delay s) so renders are stable.
const particles = [
  [8, 22, 3, 0], [15, 68, 2, 2.1], [23, 40, 2, 4.3], [31, 82, 3, 1.2], [38, 15, 2, 3.4],
  [47, 58, 2, 5.1], [55, 30, 3, 0.7], [62, 75, 2, 2.8], [70, 18, 2, 4.9], [77, 50, 3, 1.6],
  [84, 85, 2, 3.9], [91, 35, 2, 0.4], [96, 62, 3, 2.5], [4, 90, 2, 5.6], [52, 92, 2, 1.9],
]

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-deco" aria-hidden="true">
        <div className="rays">
          <span /><span /><span /><span /><span />
        </div>
        {particles.map(([l, t, s, d], i) => (
          <span key={i} className="mote" style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, animationDelay: `${d}s` }} />
        ))}
      </div>

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.span className="eyebrow" {...rise(0.25, 12)}>{hero.eyebrow}</motion.span>
          <motion.h1 {...rise(0.35, 22)}>{hero.title}</motion.h1>
          <motion.span className="hero-rule" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, ease, delay: 0.6 }} />
          <motion.p className="tagline" {...rise(0.5, 22)}>{hero.tagline}</motion.p>
        </div>
      </div>
    </header>
  )
}
