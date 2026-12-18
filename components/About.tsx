import Image from 'next/image'
import type { ReactNode } from 'react'
import styles from './About.module.css'
import Rich from './Rich'
import { profile, stats } from '@/lib/data'

/* ─────────────────────────────────────────────
   about.txt, drawn as a page of a text file in a notebook.
   every fact comes from lib/data.ts; this file only lays it out.
   ───────────────────────────────────────────── */

type Note = { text: string }
type Line =
  | { kind: 'head'; text: string }
  | { kind: 'blank' }
  | { kind: 'kv'; k: string; v: string; note?: Note }
  | { kind: 'para'; text: string; note?: Note }
  | { kind: 'tags' }

const tag = (c: string) => '#' + c.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, '-')
const classOf = profile.years.split('–').pop()!.trim() // "2027", straight from "2023 – 2027"
const [fromYear] = profile.years.split('–')

const lines: Line[] = [
  { kind: 'head', text: '# about.txt' },
  { kind: 'blank' },
  { kind: 'kv', k: 'name', v: profile.name },
  { kind: 'kv', k: 'degree', v: profile.degree },
  { kind: 'kv', k: 'school', v: profile.school, note: { text: `class of ${classOf}` } },
  { kind: 'kv', k: 'years', v: `${fromYear.trim()} – ${classOf}` },
  { kind: 'kv', k: 'cgpa', v: profile.cgpa.toFixed(2), note: { text: 'not a typo' } },
  { kind: 'kv', k: 'role', v: profile.role },
  { kind: 'blank' },
  { kind: 'head', text: '## bio' },
  ...profile.about.flatMap<Line>((text, i) => {
    const para: Line = { kind: 'para', text }
    if (/chai/i.test(text)) para.note = { text: 'the real fuel' }
    return i === 0 ? [para] : [{ kind: 'blank' }, para]
  }),
  { kind: 'blank' },
  { kind: 'tags' },
]

/** the footer count is the number of numbered lines in the gutter, so the two always agree */
export const ABOUT_LINES = lines.length

function Arrow() {
  return (
    <svg className={styles.arrow} width="30" height="16" viewBox="0 0 30 16" aria-hidden="true" focusable="false">
      <path d="M28 9C20 2 10 2 4 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 3.500L3.500 8.200 9.500 13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Row({ n, className, children, note }: { n: number; className?: string; children?: ReactNode; note?: Note }) {
  return (
    <div className={`${styles.row} ${className || ''}`}>
      <span className={styles.ln} aria-hidden="true">{n}</span>
      <div className={styles.text}>
        {children}
        {note && (
          <span className={styles.note}>
            <Arrow />
            {note.text}
          </span>
        )}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <div className="section">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">01</span>
          <div className="sec-line" />
          <span className="sec-tag">About Me</span>
        </div>
        <h2 className="sec-title">
          The Dev Behind<br />the <span className="ac">Code</span>
        </h2>
      </div>

      <div className={styles.fm}>
        <div className={styles.sheet}>
          <div className={styles.main}>
            {lines.map((l, i) => {
              const n = i + 1
              switch (l.kind) {
                case 'blank':
                  return <Row key={i} n={n} />
                case 'head':
                  return <Row key={i} n={n} className={styles.head}>{l.text}</Row>
                case 'kv':
                  return (
                    <Row key={i} n={n} className={styles.kv} note={l.note}>
                      <span className={styles.k}>{l.k}</span>
                      <span className={styles.eq}>=</span>
                      <span className={styles.v}>{l.v}</span>
                    </Row>
                  )
                case 'para':
                  return (
                    <Row key={i} n={n} className={styles.para} note={l.note}>
                      <Rich text={l.text} />
                    </Row>
                  )
                case 'tags':
                  return (
                    <Row key={i} n={n} className={styles.kv}>
                      <span className={styles.k}>tags</span>
                      <span className={styles.eq}>=</span>
                      <ul className={styles.tags}>
                        {profile.chips.map((c) => (
                          <li key={c} className={styles.tag}>{tag(c)}</li>
                        ))}
                      </ul>
                    </Row>
                  )
              }
            })}
          </div>

          <aside className={styles.aside}>
            <figure className={styles.photo}>
              <i className={`${styles.tape} ${styles.tapeL}`} aria-hidden="true" />
              <i className={`${styles.tape} ${styles.tapeR}`} aria-hidden="true" />
              <Image
                src="/profile.jpeg"
                alt={`Photo of ${profile.name}`}
                width={360}
                height={360}
                sizes="(max-width: 760px) 160px, 240px"
                className={styles.img}
              />
              <figcaption className={styles.cap}>the human behind the commits</figcaption>
            </figure>

            <ul className={styles.badges}>
              {stats.map((s, i) => (
                <li key={s.key} className={`${styles.badge} ${styles['b' + i]}`}>
                  <b className={styles.bn}>{s.n.toFixed(s.decimals)}{s.suffix}</b>
                  <span className={styles.bl}>{s.label}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <p className={styles.status}>
          about.txt — {ABOUT_LINES} lines · last edited: 3am · utf-8 · chai-encoded
        </p>
      </div>
    </div>
  )
}
