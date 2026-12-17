import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  about, research, projects, vehicles, competitions, publications,
  people, teams, partners, outreach, news, joinUs, contact,
} from '../data/content'
import { Reveal, Stagger, Item, Counter, Img, anyExt, asset, SectionHead } from './ui'
import { Icon } from './icons'

/* ---------------- About ---------------- */
function Timeline() {
  // Visibility is tracked on the container: zero-sized (scaled-to-0) children
  // never intersect, so they can't trigger whileInView themselves.
  const n = about.timeline.length
  const step = i => 0.3 + (1.3 * i) / n
  return (
    <motion.div
      className="timeline"
      style={{ '--n': n }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
    >
      <div className="tl-track" aria-hidden="true">
        <motion.div
          className="tl-fill"
          variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { duration: 1.6, ease: 'easeInOut' } } }}
        />
      </div>
      <ol className="tl-list">
        {about.timeline.map((t, i) => (
          <li key={t.year} className="tl-item">
            <motion.span
              className="tl-dot"
              variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: 'spring', stiffness: 380, damping: 18, delay: step(i) } } }}
            />
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: step(i) + 0.05 } } }}
            >
              <div className="tl-year">{t.year}</div>
              <p>{t.text}</p>
            </motion.div>
          </li>
        ))}
      </ol>
    </motion.div>
  )
}

export function About() {
  return (
    <>
      <section className="section center">
        <SectionHead kicker="About the Centre" title="Turning ocean data into timely action">
          {about.intro}
        </SectionHead>
      </section>

      <section className="section glance">
        <Stagger className="stats">
          {about.stats.map(s => (
            <Item key={s.label} className="stat" hover={false}>
              <Counter to={s.value} suffix={s.suffix} />
              <motion.span
                className="stat-bar"
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6, delay: 0.25 } } }}
              />
              <span className="stat-label">{s.label}</span>
            </Item>
          ))}
        </Stagger>
      </section>

      <section className="section vision">
        <Reveal>
          <div className="kicker">Vision</div>
          <p className="vision-text">
            <span className="vq" aria-hidden="true">“</span>{about.vision}<span className="vq" aria-hidden="true">”</span>
          </p>
        </Reveal>
      </section>

      <section className="section mission">
        <Reveal><div className="kicker">Mission</div></Reveal>
        <Stagger className="mission-list">
          {about.mission.map((m, i) => (
            <Item key={m} as="div" className="mission-item" hover={false}>
              <motion.span
                className="mission-line"
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6, ease: 'easeOut' } } }}
              />
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <p>{m}</p>
            </Item>
          ))}
        </Stagger>
      </section>

      <section className="section center">
        <SectionHead kicker="Our story" title="From the Arctic to Kerala" />
        <Timeline />
      </section>

      <section className="section">
        <Reveal as="figure" className="message">
          <span className="message-icon"><Icon name="quote" /></span>
          <blockquote>{about.message.quote}</blockquote>
          <figcaption>
            <Img className="message-avatar" srcs={anyExt('images/people/anupama-jims')} alt={about.message.name} label="" />
            <span><b>{about.message.name}</b><br />{about.message.role}</span>
          </figcaption>
        </Reveal>
      </section>

      <section className="section">
        <SectionHead kicker="News" title="Latest from the Centre" />
        <div className="bulletin">
          <Reveal as="article" className="bulletin-lead">
            <span className="bulletin-badge">Latest</span>
            <div className="bulletin-date">{news[0].date}</div>
            <h3>{news[0].title}</h3>
            <p>{news[0].text}</p>
          </Reveal>
          <Stagger className="bulletin-list">
            {news.slice(1).map(n => (
              <Item key={n.title} as="article" className="bulletin-row" hover={false}>
                <div className="bulletin-date">{n.date}</div>
                <div>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}

/* ---------------- Research ---------------- */
function Platform({ p }) {
  const [open, setOpen] = useState(false)
  return (
    <Item className="card hover platform">
      <Img className="thumb" srcs={anyExt(`images/platforms/${p.id}`)} alt={p.name} label={p.name} />
      <div className="body">
        <span className="tag">{p.tag}</span>
        <h3 style={{ marginTop: 10 }}>{p.name}</h3>
        <p>{p.summary}</p>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              className="bullets"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{ overflow: 'hidden' }}
            >
              {p.points.map(pt => <li key={pt}>{pt}</li>)}
            </motion.ul>
          )}
        </AnimatePresence>
        <button className="more" onClick={() => setOpen(o => !o)} aria-expanded={open}>
          {open ? 'Show less ↑' : 'Read more ↓'}
        </button>
      </div>
    </Item>
  )
}


/* ---------------- Projects & Robotics ---------------- */
function Vehicle({ v }) {
  const [open, setOpen] = useState(false)
  const id = `specs-${v.id}`
  return (
    <Item className="card hover vehicle">
      <div className="media" style={{ background: v.bg }}>
        <Img srcs={anyExt(`images/vehicles/${v.id}/cover`)} alt={v.name} label={`${v.name} photo`} />
      </div>
      <div className="body">
        <h3 className="vehicle-name">{v.name}</h3>
        <div className="vehicle-sub">{v.subtitle}</div>
        <p>{v.blurb}</p>
        <button className="specs-toggle" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls={id}>
          {open ? 'Hide specs' : 'View specs'}
          <motion.span className="chev" animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
            <Icon name="chevron" />
          </motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              id={id}
              className="specs"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {v.specs.map((sp, i) => (
                <motion.li
                  key={sp}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                >
                  {sp}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </Item>
  )
}
export function ResearchProjects() {
  return (
    <>
      <section className="section">
        <SectionHead kicker="Marine robotics" title="Designed and built in-house">
          Every vehicle carries onboard AI and the Centre&rsquo;s own tendon-driven three-finger gripper.
        </SectionHead>
        <Stagger className="grid g3 vehicles">
          {vehicles.map(v => <Vehicle key={v.id} v={v} />)}
        </Stagger>
        <Reveal className="card tint" style={{ marginTop: 20 }}>
          <h3>Competitions</h3>
          <ul className="bullets">{competitions.map(c => <li key={c}>{c}</li>)}</ul>
          <p style={{ marginTop: 10, fontSize: 14 }}>All teams mentored by Dr. Anupama Jims.</p>
        </Reveal>
      </section>

      <section className="section">
        <SectionHead kicker="Thematic areas" title="Six research themes">
          Each theme combines field data, AI models and, where needed, purpose-built hardware.
        </SectionHead>
        <Stagger className="grid g3">
          {research.themes.map(t => (
            <Item key={t.title} className="card hover">
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </Item>
          ))}
        </Stagger>
      </section>

      <section className="section">
        <SectionHead kicker="Flagship AI platforms" title="Built in India, for Indian waters" />
        <Stagger className="grid g3">
          {research.platforms.map(p => <Platform key={p.id} p={p} />)}
        </Stagger>
      </section>

      <section className="section">
        <SectionHead kicker="Projects" title="Ongoing and funded work">
          More than six projects, two or more with external funding.
        </SectionHead>
        <Stagger className="proj">
          {projects.map(p => (
            <Item key={p.title} className="proj-row" hover={false}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <span className="tag">{p.partner}</span>
            </Item>
          ))}
        </Stagger>
      </section>
    </>
  )
}

/* ---------------- Publications & Awards ---------------- */
export function Publications() {
  return (
    <>
      <section className="section">
        <SectionHead kicker="Intellectual property" title="Granted patent" />
        <Reveal className="pt-cert">
          <div className="pt-badge">
            <div className="pt-seal" aria-hidden="true"><Icon name="patent" /></div>
            <div className="pt-label">Indian Patent No.</div>
            <div className="pt-number">{publications.patent.number}</div>
            <div className="pt-stamp">Granted</div>
          </div>
          <div className="pt-body">
            <div className="kicker" style={{ color: 'var(--gold)' }}>Government of India · Patent Office</div>
            <h3>{publications.patent.title}</h3>
            <p>{publications.patent.text}</p>
            <ul className="pt-features">
              {publications.patent.features.map(f => <li key={f}>{f}</li>)}
            </ul>
            <dl className="pt-facts">
              {publications.patent.facts.map(f => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      <section className="section">
        <SectionHead kicker="Peer-reviewed publications" title="Research papers" />
        <Stagger className="grid g3">
          {publications.papers.map(p => (
            <Item key={p.doi} className="card hover paper">
              <span className="tag">{p.year}</span>
              <h3 className="paper-title">{p.title}</h3>
              <p className="authors">{p.authors}</p>
              <div className="venue">{p.venue}</div>
              <p className="finding">{p.finding}</p>
              <a className="doi" href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer">
                DOI: {p.doi}
              </a>
            </Item>
          ))}
        </Stagger>
      </section>

      <section className="section">
        <SectionHead kicker="Awards & recognition" title="Milestones" />
        <Stagger className="milestones">
          {publications.awards.map((a, i) => (
            <Item key={a.title} className={`ms-item ${i % 2 ? 'ms-right' : 'ms-left'}`}>
              <div className="ms-medal" aria-hidden="true"><Icon name={a.icon} /></div>
              <div className="ms-body">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </section>
    </>
  )
}

/* ---------------- People ---------------- */
const initials = n => n.replace(/^Dr\.?\s*/, '').split(/\s+/).filter(w => /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join('')
const slugify = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function TeamCard({ t }) {
  return (
    <Item className="card team" hover={false}>
      <div className="team-head">
        <div>
          <h3>{t.name}</h3>
          <div className="role">{t.kind}</div>
        </div>
        {t.members.length > 0 && <span className="tag">{t.members.length} members</span>}
      </div>
      {t.blurb && <p>{t.blurb}</p>}
      {t.members.length ? (
        <ul className="team-members">
          {t.members.map(m => (
            <li key={m.name} className={m.lead ? 'is-lead' : undefined}>
              <Img className="member-avatar" srcs={anyExt(`images/teams/${t.id}/${slugify(m.name)}`)} alt={m.name} label={initials(m.name)} />
              <b>{m.name}</b>
              {m.linkedin && (
                <a className="member-linkedin" href={m.linkedin} target="_blank" rel="noreferrer" aria-label={`${m.name} on LinkedIn`}>
                  <Icon name="linkedin" />
                </a>
              )}
              {m.lead && <span className="tag gold">Team Lead</span>}
              {m.role && <small>{m.role}</small>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="team-empty">Team members will be listed here soon.</p>
      )}
    </Item>
  )
}

function ProfileLinks({ p }) {
  return (
    <div className="profile-links">
      {p.resume && (
        <a className="btn-resume" href={asset(p.resume)} target="_blank" rel="noreferrer">
          <Icon name="resume" /> Resume
        </a>
      )}
      {p.linkedin && (
        <a className="btn-linkedin" href={p.linkedin} target="_blank" rel="noreferrer" aria-label={`${p.name} on LinkedIn`}>
          <Icon name="linkedin" /> LinkedIn
        </a>
      )}
    </div>
  )
}

function Profile({ p, size }) {
  return (
    <article className={`profile profile-${size}`}>
      <Img className="profile-photo" srcs={[...anyExt(`images/people/${p.id}-portrait`), ...anyExt(`images/people/${p.id}`)]} alt={p.name} label="Photo" />
      <div className="profile-body">
        <h3 className="profile-name">{p.name}</h3>
        <div className="role">{p.role}</div>
        <p className="profile-bio">{p.bio}</p>
        <ProfileLinks p={p} />
      </div>
    </article>
  )
}

export function People() {
  const [head, ...fellows] = people
  return (
    <>
      <section className="section">
        <SectionHead kicker="People" title="Our team" />
        <Reveal><Profile p={head} size="lg" /></Reveal>
      </section>

      <section className="section">
        <Reveal><div className="kicker">Research fellows</div></Reveal>
        <Stagger className="fellows">
          {fellows.map(p => (
            <Item key={p.id} hover={false}><Profile p={p} size="sm" /></Item>
          ))}
        </Stagger>
      </section>

      <section className="section">
        <SectionHead kicker="Student teams" title="Building the Centre's vehicles">
          Student teams mentored by Dr. Anupama Jims.
        </SectionHead>
        <Stagger className="teams">
          {teams.map(t => <TeamCard key={t.id} t={t} />)}
        </Stagger>
      </section>
    </>
  )
}

/* ---------------- Collaborations & Outreach ---------------- */
function PartnerCard({ p }) {
  const [logo, setLogo] = useState(true)
  const slug = p.name.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="card partner">
      {logo && <img src={`${import.meta.env.BASE_URL}images/partners/${slug}.png`} alt="" onError={() => setLogo(false)} />}
      <b>{p.name}</b>
      <small>{p.full}</small>
      <small style={{ color: 'var(--teal)' }}>{p.role}</small>
    </div>
  )
}

export function Collaborations() {
  const loop = [...partners, ...partners] // duplicated for seamless marquee
  return (
    <>
      <section className="section">
        <SectionHead kicker="Collaborations" title="Ocean problems are too big for one institution" />
        <Reveal className="marquee">
          <div className="marquee-track">
            {loop.map((p, i) => <PartnerCard key={i} p={p} />)}
          </div>
        </Reveal>
      </section>

      <section className="section">
        <SectionHead kicker="Academics & outreach" title="Learning by doing" />
        <Stagger className="grid g3">
          <Item className="card hover">
            <h3>Courses</h3>
            <ul className="bullets">{outreach.courses.map(c => <li key={c}>{c}</li>)}</ul>
          </Item>
          <Item className="card hover">
            <h3>Training & internships</h3>
            <ul className="bullets">{outreach.training.map(c => <li key={c}>{c}</li>)}</ul>
          </Item>
          <Item className="card hover">
            <h3>IEEE OES Student Chapter</h3>
            <p>{outreach.chapter}</p>
            <p>{outreach.events}</p>
          </Item>
        </Stagger>
      </section>
    </>
  )
}

/* ---------------- Join Us ---------------- */
export function JoinUs() {
  return (
    <>
      <section className="section">
        <SectionHead kicker="Join us" title="Build intelligence for the ocean with us" />
        <Stagger className="grid g4">
          {joinUs.map(j => (
            <Item key={j.title} className="card hover tint">
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </Item>
          ))}
        </Stagger>
        <Reveal>
          <p style={{ marginTop: 20 }}>
            To explore an opportunity, write to the Centre at the address below.
          </p>
        </Reveal>
      </section>
    </>
  )
}

export { contact }
