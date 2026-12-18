'use client'
import { useEffect } from 'react'
import styles from './Dock.module.css'
import DockIcon from './DockIcons'
import { APPS, DOCK_ORDER, SECTION_TO_APP, type AppId } from '@/lib/apps'
import { playSound, setApp, useOS } from '@/lib/os'
import { useActiveApp } from '@/lib/windows'
import { profile } from '@/lib/data'

/** which section is in view -> the OS's "current app" (menu bar and dock both read it) */
function useScrollSpy() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const app = SECTION_TO_APP[e.target.id]
          if (app) setApp(app)
        })
      },
      { rootMargin: '-35% 0px -60% 0px' }
    )
    Object.keys(SECTION_TO_APP).forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
}

export default function Dock() {
  const { ready } = useOS()
  const active = useActiveApp()
  useScrollSpy()

  const go = (e: React.MouseEvent, app: AppId) => {
    const section = APPS[app].section
    if (!section) return // resume: let the link open the pdf
    playSound('click')
    const el = document.getElementById(section)
    if (!el) return // on a project / certificate page: let the link go to the home page section
    e.preventDefault()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <nav className={`${styles.wrap} ${ready ? styles.in : ''}`} aria-label="dock">
      <ul className={styles.dock}>
        {DOCK_ORDER.map((app) => {
          const info = APPS[app]
          const isResume = app === 'resume'
          const isActive = active === app
          return (
            <li key={app} className={isResume ? styles.afterSep : undefined}>
              <a
                className={`${styles.item} ${isActive ? styles.active : ''}`}
                href={isResume ? profile.resume : `/#${info.section}`}
                target={isResume ? '_blank' : undefined}
                rel={isResume ? 'noopener noreferrer' : undefined}
                aria-current={isActive ? 'true' : undefined}
                aria-label={isResume ? `${info.label} (opens in a new tab)` : info.label}
                onClick={(e) => go(e, app)}
              >
                <span className={styles.tile}>
                  <DockIcon app={app} />
                </span>
                <span className={styles.label}>{info.label}</span>
                <span className={styles.dot} aria-hidden="true" />
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
