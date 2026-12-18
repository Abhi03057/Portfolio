'use client'
import { useState } from 'react'
import Link from 'next/link'
import styles from './Projects.module.css'
import ProjectIcon from './ProjectIcons'
import { ProjectLinks } from './ProjectDetail'
import { projects } from '@/lib/data'
import { BEST_PROJECT, metaFor } from '@/lib/projectMeta'
import { playSound } from '@/lib/os'
import { projectHref } from '@/lib/routes'
import { setSkillFocus, useSkillFocus } from '@/lib/skillFocus'

type View = 'grid' | 'list'

const ROOT = '~/abhyuday_os/projects/'
const MAX_CHIPS = 4

/** the projects/ folder. each card links to its own page, /projects/[slug] */
export default function Projects() {
  const [view, setView] = useState<View>('grid')
  const focus = useSkillFocus() // a skill picked in the skills window lights up the projects that use it

  return (
    <div className="section">
      <div className={`sec-header ${styles.head}`}>
        <div className="sec-eyebrow">
          <span className="sec-num">03</span>
          <div className="sec-line" />
          <span className="sec-tag">Selected Work</span>
        </div>
        <h2 className="sec-title">Things I&apos;ve <span className="ac2">Built</span></h2>
      </div>

      <div className={styles.fm}>
            <div className={styles.bar}>
              <span className={styles.where}>
                <svg width="16" height="16" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                  <path d="M3 9a2 2 0 0 1 2-2h8l3 3.500h11a2 2 0 0 1 2 2V25a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#ffb000" stroke="#1b1810" strokeWidth="2" strokeLinejoin="round" />
                </svg>
                <b>projects/</b>
                <span className={styles.dim}>— {projects.length} items</span>
              </span>
              <span className={styles.path} aria-hidden="true">{ROOT}</span>
              {focus && (
                <button type="button" className={styles.hlChip} onClick={() => setSkillFocus(null)} title="clear highlight">
                  uses: {focus.skill.replace(/\s*\(.*\)\s*$/, '')} <span aria-hidden="true">✕</span>
                  <span className={styles.srOnly}> — clear highlight</span>
                </button>
              )}
              <div className={styles.toggle} role="group" aria-label="view">
                <button
                  type="button"
                  className={styles.tbtn}
                  aria-pressed={view === 'grid'}
                  onClick={() => { playSound('click'); setView('grid') }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                    <path d="M1 1h4v4H1zM7 1h4v4H7zM1 7h4v4H1zM7 7h4v4H7z" fill="currentColor" />
                  </svg>
                  grid
                </button>
                <button
                  type="button"
                  className={styles.tbtn}
                  aria-pressed={view === 'list'}
                  onClick={() => { playSound('click'); setView('list') }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                    <path d="M1 2h10v2H1zM1 5h10v2H1zM1 8h10v2H1z" fill="currentColor" />
                  </svg>
                  list
                </button>
              </div>
            </div>

            <ul className={`${styles.grid} ${view === 'list' ? styles.list : ''}`}>
              {projects.map((p) => {
                const m = metaFor(p.title)
                const extra = p.stack.length - MAX_CHIPS
                return (
                  <li key={p.title} className={styles.cell}>
                    {p.title === BEST_PROJECT && (
                      <span className={styles.note}>
                        my favourite — start here
                        <svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true" focusable="false">
                          <path d="M3 3C16 1 27 7 27 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          <path d="M21 17l6 7 6-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    )}
                    <article
                      className={`${styles.card} ${
                        focus ? (focus.projects.indexOf(p.title) >= 0 ? styles.hit : styles.dimmed) : ''
                      }`}
                    >
                      <div className={styles.icon}><ProjectIcon kind={m.icon} size={46} /></div>
                      <div className={styles.cardHead}>
                        <h3 className={styles.name}>
                          <Link href={projectHref(p)} className={styles.open} onClick={() => playSound('click')}>
                            {p.title}
                          </Link>
                        </h3>
                        <span className={styles.type}>{p.num} · {m.type}</span>
                      </div>
                      {m.line && <p className={styles.line}>{m.line}</p>}
                      <div className={styles.chips}>
                        {p.stack.slice(0, MAX_CHIPS).map((s) => <span key={s} className="stk">{s}</span>)}
                        {extra > 0 && <span className="stk">+{extra}</span>}
                      </div>
                      <div className={styles.actions}><ProjectLinks p={p} /></div>
                    </article>
                  </li>
                )
              })}

              <li className={styles.cell}>
                <div className={`${styles.card} ${styles.ghostCard}`}>
                  <div className={styles.icon}><ProjectIcon kind="ghost" size={46} /></div>
                  <div className={styles.cardHead}>
                    <h3 className={styles.name}><span className={styles.ghostName}>untitled_project.exe</span></h3>
                    <span className={styles.type}>— · empty slot</span>
                  </div>
                  <p className={styles.line}>
                    coming soon. probably at 3am.<span className={styles.cursor} aria-hidden="true">_</span>
                  </p>
                </div>
              </li>
            </ul>
      </div>
    </div>
  )
}
