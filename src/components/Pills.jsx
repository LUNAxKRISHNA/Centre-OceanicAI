import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { tabs } from '../data/content'

export default function Pills({ active, onChange }) {
  const refs = useRef({})
  const bar = useRef(null)
  // Keep the active pill visible on narrow screens by scrolling only the pill row
  // (scrollIntoView would also scroll the host page).
  useEffect(() => {
    const el = refs.current[active], row = bar.current
    if (!el || !row) return
    const target = el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2
    row.scrollTo({ left: Math.max(0, target), behavior: 'smooth' })
  }, [active])

  return (
    <nav className="pillbar" aria-label="Centre sections">
      <div className="pills" role="tablist" ref={bar}>
        {tabs.map(t => (
          <button
            key={t.id}
            ref={el => (refs.current[t.id] = el)}
            role="tab"
            aria-selected={active === t.id}
            className={`pill ${active === t.id ? 'active' : ''}`}
            onClick={() => onChange(t.id)}
          >
            {active === t.id && (
              <motion.span layoutId="coai-pill" className="pill-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
            )}
            <span className="pill-label">{t.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
