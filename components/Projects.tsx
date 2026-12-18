'use client'
import { useEffect, useRef, useState } from 'react'
import styles from './Projects.module.css'
import ProjectIcon from './ProjectIcons'
import { projects, type Project } from '@/lib/data'
import { BEST_PROJECT, metaFor, splitDesc } from '@/lib/projectMeta'
import { playSound } from '@/lib/os'
import { closeWin, openWin } from '@/lib/windows'
import { useIsMobile } from '@/lib/useMedia'
import { setSkillFocus, useSkillFocus } from '@/lib/skillFocus'

type View = 'grid' | 'list'

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')
const ROOT = '~/abhyuday_os/projects/'
const MAX_CHIPS = 4

function Links({ p, fill }: { p: Project; fill?: boolean }) {
  const m = metaFor(p.title)
  const cls = `${styles.btn} ${fill ? styles.btnFill : ''}`
  return (
    <>
      {p.link && (
        <a className={cls} href={p.link} target="_blank" rel="noopener noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
      {m.live && (
        <a className={`${styles.btn} ${fill ? '' : styles.btnFill}`} href={m.live} target="_blank" rel="noopener noreferrer">
          Live <span aria-hidden="true">↗</span>
        </a>
      )}
    </>
  )
}

export default function Projects({ initial, popped }: { initial?: string; popped?: boolean }) {
  const [view, setView] = useState<View>('grid')
  const [open, setOpen] = useState<string | null>(initial || null)
  const mobile = useIsMobile()
  const focus = useSkillFocus() // a skill picked in the skills window lights up the projects that use it

  const rootRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const lastOpened = useRef<string | null>(null)
  const fromSheet = !!initial // opened straight into a detail sheet (phone)

  const current = open ? projects.filter((p) => p.title === open)[0] : undefined

  /* open a project: inline on desktop, as a full-screen sheet on a phone */
  const openProject = (title: string) => {
    playSound('click')
    lastOpened.current = title
    if (mobile && !popped) openWin('projects', title)
    else setOpen(title)
  }
  const goBack = () => {
    playSound('click')
    if (fromSheet) closeWin('projects')
    else setOpen(null)
  }

  /* keyboard: Enter on a card moves focus into the detail; ← back returns focus to that card */
  useEffect(() => {
    if (current) {
      const t = setTimeout(() => backRef.current?.focus({ preventScroll: true }), 0)
      const root = rootRef.current
      if (root) {
        if (popped) {
          if (root.parentElement) root.parentElement.scrollTop = 0
        } else {
          const sec = root.closest('section')
          if (sec && sec.getBoundingClientRect().top < 30) sec.scrollIntoView({ block: 'start' })
        }
      }
      return () => clearTimeout(t)
    }
    const back = lastOpened.current && cardRefs.current[lastOpened.current]
    lastOpened.current = null
    if (back) back.focus()
  }, [current, popped])

  return (
    <div className="section" ref={rootRef}>
      <div className={`sec-header ${styles.head}`}>
        <div className="sec-eyebrow">
          <span className="sec-num">03</span>
          <div className="sec-line" />
          <span className="sec-tag">Selected Work</span>
        </div>
        <h2 className="sec-title">Things I&apos;ve <span className="ac2">Built</span></h2>
      </div>

      <div className={styles.fm}>
        {current ? (
          <Detail p={current} backRef={backRef} onBack={goBack} />
        ) : (
          <>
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
                          <button
                            type="button"
                            className={styles.open}
                            ref={(el) => { cardRefs.current[p.title] = el }}
                            onClick={() => openProject(p.title)}
                          >
                            {p.title}
                          </button>
                        </h3>
                        <span className={styles.type}>{p.num} · {m.type}</span>
                      </div>
                      {m.line && <p className={styles.line}>{m.line}</p>}
                      <div className={styles.chips}>
                        {p.stack.slice(0, MAX_CHIPS).map((s) => <span key={s} className="stk">{s}</span>)}
                        {extra > 0 && <span className="stk">+{extra}</span>}
                      </div>
                      <div className={styles.actions}><Links p={p} /></div>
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
          </>
        )}
      </div>
    </div>
  )
}

function Detail({
  p,
  backRef,
  onBack,
}: {
  p: Project
  backRef: React.RefObject<HTMLButtonElement>
  onBack: () => void
}) {
  const m = metaFor(p.title)
  const { built, features } = splitDesc(p.desc)
  const pos = projects.indexOf(p) + 1
  return (
    <>
      <div className={styles.bar}>
        <button type="button" className={`${styles.tbtn} ${styles.backBtn}`} ref={backRef} onClick={onBack}>
          <span aria-hidden="true">←</span> back
        </button>
        <span className={styles.path} aria-hidden="true">{ROOT}{slug(p.title)}/</span>
      </div>

      <article className={styles.detail}>
        <header className={styles.dHead}>
          <div className={styles.dIcon}><ProjectIcon kind={m.icon} size={72} /></div>
          <div>
            <p className={styles.type}>{p.num} / {String(projects.length).padStart(2, '0')} · {m.type}</p>
            <h3 className={styles.dTitle}>{p.title}</h3>
            {m.line && <p className={styles.dLine}>{m.line}</p>}
            <div className={styles.dActions}><Links p={p} fill /></div>
          </div>
        </header>

        <section className={styles.dSec}>
          <h4 className={styles.dLabel}>what i built</h4>
          <p className={styles.dText}>{built}</p>
        </section>

        {features.length > 0 && (
          <section className={styles.dSec}>
            <h4 className={styles.dLabel}>key features</h4>
            <ul className={styles.feat}>
              {features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </section>
        )}

        {m.nums.length > 0 && (
          <section className={styles.dSec}>
            <h4 className={styles.dLabel}>by the numbers</h4>
            <ul className={styles.nums}>
              {m.nums.map((n) => (
                <li key={n.l} className={styles.numBox}>
                  <span className={styles.numV}>{n.v}</span>
                  <span className={styles.numL}>{n.l}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={styles.dSec}>
          <h4 className={styles.dLabel}>stack</h4>
          <div className={styles.chips}>
            {p.stack.map((s) => <span key={s} className="stk">{s}</span>)}
          </div>
        </section>
      </article>
    </>
  )
}
