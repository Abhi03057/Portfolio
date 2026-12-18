'use client'
import { useEffect, useState } from 'react'
import styles from './Navbar.module.css'
import {
  hydrateOS,
  playSound,
  toggleSfx,
  unlock,
  useOS,
  SECRETS_TOTAL,
} from '@/lib/os'
import { appLabel } from '@/lib/apps'
import { useActiveApp } from '@/lib/windows'

const clockFmt = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })

export default function Navbar() {
  const { sfx, secrets } = useOS()
  const active = useActiveApp()
  const [time, setTime] = useState('--:--:--')

  /* restore sfx + secrets from localStorage */
  useEffect(() => {
    hydrateOS()
  }, [])

  /* live IST clock */
  useEffect(() => {
    const fmt = clockFmt()
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <nav className={styles.bar} aria-label="menu bar">
      <div className={styles.left}>
        <button
          type="button"
          className={styles.os}
          onClick={() => {
            playSound('click')
            unlock('logo')
          }}
          title="abhyuday_os"
        >
          <span className={styles.dot} aria-hidden="true" />
          abhyuday_os
        </button>
        <span className={styles.app} aria-live="polite">
          {appLabel(active)}
        </span>
      </div>

      <div className={styles.right}>
        <button
          type="button"
          className={styles.item}
          onClick={toggleSfx}
          aria-pressed={sfx}
          title={sfx ? 'sound effects on' : 'sound effects off'}
        >
          <svg className={styles.icon} viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 6h3l4-3v10L5 10H2z" fill="currentColor" />
            {sfx ? (
              <path d="M11 5.5c1.2 1.4 1.2 3.6 0 5M13 3.5c2 2.4 2 6.6 0 9" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            ) : (
              <path d="M11 6l4 4M15 6l-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            )}
          </svg>
          <span className={styles.hideSm}>sfx {sfx ? 'on' : 'off'}</span>
        </button>
        <span className={styles.item} title="easter eggs found">
          secrets <b className={styles.count}>{secrets.length}/{SECRETS_TOTAL}</b>
        </span>
        <span className={`${styles.item} ${styles.clock}`} title="Asia/Kolkata">
          {time} <span className={styles.hideSm}>ist</span>
        </span>
      </div>
    </nav>
  )
}
