'use client'
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import styles from './WindowLayer.module.css'
import frame from './OsWindow.module.css'
import { APPS, type WindowApp } from '@/lib/apps'
import { blurWins, closeTop, closeWin, focusWin, moveWin, useWindows, type PopWin } from '@/lib/windows'
import { useIsMobile } from '@/lib/useMedia'
import About from './About'
import Experience from './Experience'
import Projects from './Projects'
import Skills from './Skills'
import Certificates from './Certificates'
import Contact from './Contact'
import Terminal from './Terminal'

/* what each window shows (a fresh instance; the page keeps its own) */
const CONTENT: Record<WindowApp, (w: PopWin) => ReactNode> = {
  terminal: () => <Terminal chrome={false} />,
  about: () => <About />,
  career: () => <Experience />,
  projects: () => <Projects />,
  skills: () => <Skills />,
  trophies: () => <Certificates />,
  mail: () => <Contact />,
}

type Drag = { sx: number; sy: number; ox: number; oy: number }

function PopWindow({ win, isFront, mobile }: { win: PopWin; isFront: boolean; mobile: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const info = APPS[win.app]

  // keyboard users land in the window when it opens
  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [])

  const onBarDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mobile || (e.target as HTMLElement).closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { sx: e.clientX, sy: e.clientY, ox: win.x, oy: win.y }
  }
  const onBarMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    const el = ref.current
    if (!d || !el) return
    // keep the title bar reachable: never drag fully off-screen
    const x = Math.min(Math.max(d.ox + e.clientX - d.sx, 80 - el.offsetWidth), window.innerWidth - 80)
    const y = Math.min(Math.max(d.oy + e.clientY - d.sy, 30), window.innerHeight - 40)
    moveWin(win.app, x, y)
  }
  const onBarUp = () => {
    drag.current = null
  }

  return (
    <div
      ref={ref}
      data-popwin
      role="dialog"
      aria-label={info.label}
      tabIndex={-1}
      className={`${styles.pop} ${isFront ? styles.front : ''}`}
      style={{ left: win.x, top: win.y, zIndex: win.z }}
      onPointerDown={() => focusWin(win.app)}
    >
      <div
        className={`${frame.bar} ${styles.dragBar}`}
        onPointerDown={onBarDown}
        onPointerMove={onBarMove}
        onPointerUp={onBarUp}
        onPointerCancel={onBarUp}
      >
        <span className={frame.dots}>
          <button
            type="button"
            className={`${frame.dot} ${frame.red} ${frame.dotBtn} ${styles.closeDot}`}
            onClick={() => closeWin(win.app)}
            aria-label={`close ${info.label}`}
            title="close"
          >
            <span aria-hidden="true">✕</span>
          </button>
          <i className={`${frame.dot} ${frame.amber}`} aria-hidden="true" />
          <i className={`${frame.dot} ${frame.green}`} aria-hidden="true" />
        </span>
        <span className={frame.title}>{info.title}</span>
        <button
          type="button"
          className={`${frame.closeBtn} ${styles.closeText}`}
          onClick={() => closeWin(win.app)}
          title="close (Esc)"
        >
          <span aria-hidden="true">✕</span> close
        </button>
      </div>
      <div className={styles.body}>{CONTENT[win.app](win)}</div>
    </div>
  )
}

export default function WindowLayer() {
  const { wins } = useWindows()
  const mobile = useIsMobile()

  /* Esc closes the front-most window */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && closeTop()) e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  /* clicking the page (outside any window) un-focuses windows, so the menu bar goes back to the section in view */
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest('[data-popwin]')) blurWins()
    }
    window.addEventListener('pointerdown', onDown)
    return () => window.removeEventListener('pointerdown', onDown)
  }, [])

  /* on a phone a window is a full-screen sheet: freeze the page behind it */
  useEffect(() => {
    if (!mobile || wins.length === 0) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobile, wins.length])

  const frontZ = wins.reduce((m, w) => Math.max(m, w.z), 0)

  return (
    <>
      {wins.map((w) => (
        <PopWindow key={w.app} win={w} isFront={w.z === frontZ} mobile={mobile} />
      ))}
    </>
  )
}
