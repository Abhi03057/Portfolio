'use client'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import styles from './OsWindow.module.css'
import { APPS, type WindowApp } from '@/lib/apps'
import { openWin } from '@/lib/windows'
import { playSound } from '@/lib/os'

type Props = {
  app: WindowApp
  children: ReactNode
  /** narrower frame (the terminal) */
  narrow?: boolean
  /** extra class on the window frame itself (state styling from the content) */
  frameClass?: string
  /** rendered above the frame, inside the section (e.g. a handwritten caption) */
  above?: ReactNode
}

/**
 * The page-level window frame: title bar, 3 dots, subtle shadow, and an
 * open animation the first time it scrolls into view. It also carries the
 * section id that the dock scrolls to. The green dot (or "pop out") opens the
 * same content as a floating window.
 */
export default function OsWindow({ app, children, narrow, frameClass, above }: Props) {
  const info = APPS[app]
  const ref = useRef<HTMLElement>(null)
  const [pre, setPre] = useState(false) // true = waiting below the fold, drawn "closed"

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    // only windows that start below the fold animate in; everything else is simply there
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
    setPre(true)
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPre(false)
          io.disconnect()
        }
      },
      { threshold: 0.04 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const popOut = () => {
    playSound('pop')
    openWin(app)
  }

  return (
    <section id={info.section} ref={ref} className={`${styles.wrap} ${narrow ? styles.narrow : ''}`} aria-label={info.label}>
      {above}
      <div className={`${styles.win} ${pre ? styles.pre : ''} ${frameClass ?? ''}`}>
        <div className={styles.bar}>
          <span className={styles.dots}>
            <i className={`${styles.dot} ${styles.red}`} aria-hidden="true" />
            <i className={`${styles.dot} ${styles.amber}`} aria-hidden="true" />
            <button
              type="button"
              className={`${styles.dot} ${styles.green} ${styles.dotBtn}`}
              onClick={popOut}
              aria-label={`pop out ${info.label} as a floating window`}
              title="pop out"
            />
          </span>
          <span className={styles.title}>{info.title}</span>
          <button type="button" className={styles.popBtn} onClick={popOut}>
            pop out ↗
          </button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </section>
  )
}
