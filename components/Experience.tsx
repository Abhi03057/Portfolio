'use client'
import { useId, useState } from 'react'
import styles from './Experience.module.css'
import Rich from './Rich'
import { experience, plain, type Job } from '@/lib/data'
import { playSound } from '@/lib/os'

/* ─────────────────────────────────────────────
   career.log — each role is a log entry. everything is read from lib/data.ts;
   the level tag, filters and tech chips are DERIVED from that text, never added to it.
   ───────────────────────────────────────────── */

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
type YM = { y: number; m: number }

/** "April 2026 – June 2026" → start/end. an end of "Present" means the role is still running. */
function parsePeriod(period: string): { start: YM | null; end: YM | null; ongoing: boolean } {
  const [a, b = ''] = period.split(/\s[–—-]\s/)
  const one = (s: string): YM | null => {
    const m = s.match(/([A-Za-z]{3})[A-Za-z]*\.?\s+(\d{4})/)
    const i = m ? MONTHS.indexOf(m[1].toLowerCase()) : -1
    return m && i >= 0 ? { y: +m[2], m: i + 1 } : null
  }
  return { start: one(a), end: one(b), ongoing: /present|current|now|ongoing/i.test(b) }
}
const ym = (d: YM) => `${d.y}-${String(d.m).padStart(2, '0')}`

function stamp(period: string) {
  const p = parsePeriod(period)
  if (!p.start) return period // couldn't parse: show the text as written
  return `${ym(p.start)} → ${p.ongoing ? 'now' : p.end ? ym(p.end) : '?'}`
}

const levelOf = (role: string) =>
  /volunteer/i.test(role) ? 'VOLUNTEER'
  : /\b(lead|head|captain|president|founder)\b/i.test(role) ? 'LEAD'
  : /intern/i.test(role) ? 'INTERN'
  : /freelanc|contract/i.test(role) ? 'FREELANCE'
  : 'WORK'

/** "Full Stack Development, Backend Systems" → ["full-stack", "backend"] */
const areasOf = (focus: string) =>
  focus
    .split(',')
    .map((s) => s.toLowerCase().replace(/\b(development|systems|engineering)\b/g, '').trim().replace(/\s+/g, '-'))
    .filter(Boolean)

/** tech names that literally appear in this role's own bullets, in order of first mention */
const TECH: Array<[RegExp, string]> = [
  [/\bReact\b/, 'React'], [/\bNext\.js\b/, 'Next.js'], [/\bNode\.js\b/, 'Node.js'], [/\bTypeScript\b/, 'TypeScript'],
  [/\bPython\b/, 'Python'], [/\bFastAPI\b/, 'FastAPI'], [/\bFirebase\b/, 'Firebase'], [/\bFirestore\b/, 'Firestore'],
  [/\bPostgreSQL\b/, 'PostgreSQL'], [/\bRedis\b/, 'Redis'], [/\bDocker\b/, 'Docker'], [/\bREST API/, 'REST APIs'],
]
function techOf(job: Job): string[] {
  const text = job.bullets.map(plain).join(' ')
  return TECH.map(([re, label]) => ({ label, at: text.search(re) }))
    .filter((t) => t.at >= 0)
    .sort((a, b) => a.at - b.at)
    .map((t) => t.label)
}

type Entry = {
  job: Job
  id: string
  start: YM | null
  stamp: string
  level: string
  areas: string[]
  tech: string[]
  ongoing: boolean
}

const entries: Entry[] = experience
  .map((job, i) => {
    const p = parsePeriod(job.period)
    return {
      job,
      id: String(i),
      start: p.start,
      stamp: stamp(job.period),
      level: levelOf(job.role),
      areas: areasOf(job.focus),
      tech: techOf(job),
      ongoing: p.ongoing,
    }
  })
  // most recent first
  .sort((a, b) => (b.start ? b.start.y * 12 + b.start.m : 0) - (a.start ? a.start.y * 12 + a.start.m : 0))

/* filter bar: a level filter only if more than one level exists; always the focus areas that exist */
const levels = entries.map((e) => e.level).filter((l, i, a) => a.indexOf(l) === i)
const areas = entries.reduce<string[]>((acc, e) => acc.concat(e.areas.filter((x) => acc.indexOf(x) < 0)), [])
const FILTERS: Array<{ key: string; label: string; test: (e: Entry) => boolean }> = [
  { key: 'all', label: 'all', test: () => true },
  ...(levels.length > 1 ? levels.map((l) => ({ key: 'l:' + l, label: l.toLowerCase(), test: (e: Entry) => e.level === l })) : []),
  ...areas.map((a) => ({ key: 'a:' + a, label: a, test: (e: Entry) => e.areas.indexOf(a) >= 0 })),
]

export default function Experience() {
  const uid = useId()
  const [filter, setFilter] = useState('all')
  // the newest role starts expanded; the rest stay collapsed
  const [open, setOpen] = useState<Record<string, boolean>>(() => (entries[0] ? { [entries[0].id]: true } : {}))

  const active = FILTERS.filter((f) => f.key === filter)[0] || FILTERS[0]
  const shown = entries.filter(active.test)
  const newest = entries[0]

  const toggle = (id: string) => {
    playSound('click')
    setOpen((o) => ({ ...o, [id]: !o[id] }))
  }

  return (
    <div className="section tinted">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">02</span>
          <div className="sec-line" />
          <span className="sec-tag">Experience</span>
        </div>
        <h2 className="sec-title">Where I&apos;ve <span className="ac">Worked</span></h2>
      </div>

      <div className={styles.fm}>
        <div className={styles.cmd}>
          <span className={styles.ps}>$</span> tail -f career.log
        </div>

        <div className={styles.filters} role="group" aria-label="filter the log">
          <span className={styles.flab} aria-hidden="true">filter:</span>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={styles.fbtn}
              aria-pressed={filter === f.key}
              onClick={() => { playSound('click'); setFilter(f.key) }}
            >
              {f.label}
              <span className={styles.fcount}>{entries.filter(f.test).length}</span>
            </button>
          ))}
        </div>

        <p className={styles.meta} aria-live="polite">
          # showing {shown.length} of {entries.length} entries · newest first · click a line to expand or collapse
        </p>

        <ol className={styles.list}>
          {shown.map((e) => {
            const isOpen = !!open[e.id]
            const pid = `${uid}-${e.id}`
            return (
              <li key={e.id} className={`${styles.entry} ${isOpen ? styles.isOpen : ''}`}>
                <button
                  type="button"
                  className={styles.head}
                  aria-expanded={isOpen}
                  aria-controls={pid}
                  onClick={() => toggle(e.id)}
                >
                  <span className={styles.chev} aria-hidden="true">{isOpen ? '▾' : '▸'}</span>
                  <span className={styles.date}>[{e.stamp}]</span>
                  <span className={`${styles.lvl} ${styles['lvl' + e.level]}`}>[{e.level}]</span>
                  <span className={styles.title}>
                    <span className={styles.company}>{e.job.company}</span>
                    <span className={styles.sep}> · </span>
                    <span className={styles.role}>{e.job.role}</span>
                  </span>
                  {e === newest && (
                    <span className={`${styles.status} ${e.ongoing ? styles.running : styles.latest}`}>
                      <i className={styles.dot} aria-hidden="true" />
                      {e.ongoing ? 'running' : 'latest'}
                    </span>
                  )}
                </button>

                {isOpen && (
                  <div id={pid} role="region" aria-label={`${e.job.role}, ${e.job.company}`} className={styles.body}>
                    <p className={styles.focus}># focus: {e.job.focus}</p>
                    <ul className={styles.lines}>
                      {e.job.bullets.map((b, i) => (
                        <li key={b} className={styles.line}>
                          <span className={styles.tree} aria-hidden="true">
                            {i === e.job.bullets.length - 1 ? '└─' : '├─'}
                          </span>
                          <span className={styles.txt}><Rich text={b} /></span>
                        </li>
                      ))}
                    </ul>
                    {e.tech.length > 0 && (
                      <div className={styles.stack}>
                        <span className={styles.stackLab}>stack:</span>
                        {e.tech.map((t) => <span key={t} className="stk">{t}</span>)}
                      </div>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ol>

        <p className={styles.next}>
          <span className={styles.nextTag}>[next]</span> waiting for your offer letter... retrying at 3am
          <span className={styles.cursor} aria-hidden="true" />
        </p>
      </div>
    </div>
  )
}
