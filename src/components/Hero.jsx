import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { hero } from '../data/content'
import { asset } from './ui'

const ease = [0.22, 1, 0.36, 1]
const rise = (delay, y = 20) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
})

// Faint bathymetry-style contour lines (static).
const contours = [
  'M-50 380 C200 330 420 420 700 360 S1150 300 1500 350',
  'M-50 430 C240 380 460 470 740 410 S1180 350 1500 400',
  'M-50 480 C260 430 500 520 780 460 S1210 400 1500 450',
]

// Background video only when the visitor hasn't asked for reduced motion or data saving.
function useVideoAllowed() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = navigator.connection?.saveData
    setOk(!reduce && !saveData)
  }, [])
  return ok
}

function HeroVideo() {
  const allowed = useVideoAllowed()
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  return (
    <div className="hero-media" aria-hidden="true">
      <img className="hero-poster" src={asset('video/hero-poster.jpg')} alt="" onError={e => (e.currentTarget.style.display = 'none')} />
      {allowed && !failed && (
        <video
          className={`hero-video ${ready ? 'is-ready' : ''}`}
          autoPlay muted loop playsInline preload="auto"
          onCanPlay={() => setReady(true)}
          onError={() => setFailed(true)}
        >
          <source src={asset('video/hero.webm')} type="video/webm"/>
          <source src={asset('video/hero.mp4')} type="video/mp4" onError={() => setFailed(true)} />
        </video>
      )}
    </div>
  )
}

export default function Hero() {
  return (
    <header className="hero">
      <HeroVideo />
      <div className="hero-deco" aria-hidden="true">
        <svg className="contours" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice">
          {contours.map(d => <path key={d} d={d} />)}
        </svg>
        <div className="sonar">
          <span className="ring r1" />
          <span className="ring r2" />
          <span className="ring r3" />
          <span className="ring r4" />
          <span className="ping" />
          <span className="ping p2" />
        </div>
      </div>

      <div className="wrap hero-inner">
        <motion.span className="eyebrow" {...rise(0, 12)}>{hero.eyebrow}</motion.span>
        <motion.h1 {...rise(0.1, 24)}>{hero.title}</motion.h1>
        <motion.span className="hero-rule" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, ease, delay: 0.35 }} />
        <motion.p className="tagline" {...rise(0.25, 24)}>{hero.tagline}</motion.p>
      </div>
    </header>
  )
}
