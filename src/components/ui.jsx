import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate, useReducedMotion } from 'framer-motion'

export const asset = p => import.meta.env.BASE_URL + p

const ease = [0.22, 1, 0.36, 1]

/** Fades + rises children once when scrolled into view. */
export function Reveal({ children, delay = 0, y = 18, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      {...rest}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </M>
  )
}

/** Grid whose direct <Item> children fade up in sequence. */
export function Stagger({ children, className }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
    >
      {children}
    </motion.div>
  )
}

export function Item({ children, className, hover = true, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } } }}
      whileHover={hover ? { y: -4 } : undefined}
      {...rest}
    >
      {children}
    </M>
  )
}

/** Counts from 0 to `to` once visible. */
export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduce) return setN(to)
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: v => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to, reduce])
  return <b ref={ref}>{n}{suffix}</b>
}

/** Image that tries each candidate path, then falls back to a labelled placeholder. */
export function Img({ srcs, alt, label, className, style }) {
  const list = Array.isArray(srcs) ? srcs : [srcs]
  const [i, setI] = useState(0)
  const failed = i >= list.length
  return (
    <div className={`ph ${className || ''}`} style={style}>
      {failed ? (
        <span>{label || alt}</span>
      ) : (
        <img src={asset(list[i])} alt={alt} loading="lazy" onError={() => setI(i + 1)} />
      )}
    </div>
  )
}

/** Candidate paths for an image with unknown extension. */
export const anyExt = base => ['jpg', 'jpeg', 'webp', 'png'].map(e => `${base}.${e}`)

export function SectionHead({ kicker, title, children }) {
  return (
    <Reveal className="section-head">
      {kicker && <div className="kicker">{kicker}</div>}
      <h2>{title}</h2>
      {children && <p className="lead" style={{ marginTop: 12 }}>{children}</p>}
    </Reveal>
  )
}
