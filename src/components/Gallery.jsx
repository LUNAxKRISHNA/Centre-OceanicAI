import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import photos from 'virtual:gallery'
import { galleryCategories } from '../data/content'
import { asset, SectionHead } from './ui'

// Caption from filename: "dhruva-pool-trial-01.jpg" -> "Dhruva pool trial"
const caption = f =>
  f.split('/').pop().replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/\s*\d+$/, '').replace(/^./, c => c.toUpperCase())

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null) // index into `shown`

  // Only show chips for categories that actually contain photos.
  const cats = galleryCategories.filter(c => photos.some(p => p.category === c.id))
  const shown = useMemo(() => (filter === 'all' ? photos : photos.filter(p => p.category === filter)), [filter])

  const step = useCallback(d => setOpen(i => (i + d + shown.length) % shown.length), [shown.length])

  useEffect(() => {
    if (open === null) return
    const onKey = e => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, step])

  return (
    <section className="section">
      <SectionHead kicker="Gallery" title="Moments from the field, lab and sea" />

      {photos.length === 0 ? (
        <div className="empty">
          <h3>Photos coming soon</h3>
          <p style={{ marginTop: 8 }}>
            Drop images into <code>public/images/gallery/&lt;category&gt;/</code> and they appear here automatically.
          </p>
        </div>
      ) : (
        <>
          <div className="chips" role="tablist">
            {[{ id: 'all', label: 'All' }, ...cats].map(c => (
              <button key={c.id} className={`chip ${filter === c.id ? 'active' : ''}`} onClick={() => setFilter(c.id)}>
                {c.label}
              </button>
            ))}
          </div>

          <motion.div layout className="gallery">
            <AnimatePresence mode="popLayout">
              {shown.map((p, i) => (
                <motion.button
                  layout
                  key={p.file}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setOpen(i)}
                  aria-label={`Open ${caption(p.file)}`}
                >
                  <motion.img layoutId={`g-${p.file}`} src={asset(p.file)} alt={caption(p.file)} loading="lazy" />
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}

      <AnimatePresence>
        {open !== null && shown[open] && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <figure onClick={e => e.stopPropagation()}>
              <motion.img
                layoutId={`g-${shown[open].file}`}
                src={asset(shown[open].file)}
                alt={caption(shown[open].file)}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 80) step(info.offset.x < 0 ? 1 : -1) }}
              />
              <figcaption className="cap">{caption(shown[open].file)} · {open + 1} / {shown.length}</figcaption>
            </figure>
            {shown.length > 1 && (
              <>
                <button className="lb-btn lb-prev" aria-label="Previous" onClick={e => { e.stopPropagation(); step(-1) }}>‹</button>
                <button className="lb-btn lb-next" aria-label="Next" onClick={e => { e.stopPropagation(); step(1) }}>›</button>
              </>
            )}
            <button className="lb-btn lb-close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
