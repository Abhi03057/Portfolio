'use client'
import { useEffect, useRef, useState } from 'react'
import styles from './BootScreen.module.css'
import { setReady } from '@/lib/os'
import { profile, projects } from '@/lib/data'

type Line = { text: string; status?: 'ok' | 'warn' | 'fail'; label?: string }

const LINES: Line[] = [
  { text: 'abhyuday_os bios v2.6.1 (c) 2026' },
  { text: 'cpu: chai-powered x4 @ 3.2ghz', status: 'warn', label: 'needs refill' },
  { text: 'memory: 16384mb, 14 stackoverflow tabs', status: 'ok' },
  { text: 'detecting coffee... only chai found', status: 'ok' },
  { text: 'loading mascot "kadak"', status: 'ok' },
  { text: `mounting /projects (${projects.length} found)`, status: 'ok', label: '3 compile' },
  { text: 'installing bugs... 0 (all features)', status: 'ok' },
  { text: 'sleep.exe', status: 'fail', label: 'not found' },
  { text: `cgpa ${profile.cgpa} verified`, status: 'ok', label: `dont ask about the ${(10 - profile.cgpa).toFixed(2)}` },
  { text: 'starting desktop...' },
]

const SEEN_KEY = 'abhyuday_os_booted'
const CHARS_PER_TICK = 2
const TICK_MS = 14

type Phase = 'checking' | 'booting' | 'fading' | 'done'

export default function BootScreen() {
  // 'checking' = covers the page (solid black) until we know if boot was already seen
  const [phase, setPhase] = useState<Phase>('checking')
  const [done, setDone] = useState<Line[]>([])
  const [typing, setTyping] = useState('')
  const phaseRef = useRef<Phase>('checking')

  const go = (p: Phase) => {
    phaseRef.current = p
    setPhase(p)
  }

  const finish = () => {
    if (phaseRef.current === 'fading' || phaseRef.current === 'done') return
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* ignore */
    }
    go('fading')
    setReady()
  }

  /* decide: boot or skip straight to desktop */
  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === '1'
    } catch {
      /* ignore */
    }
    if (seen) {
      go('fading')
      setReady()
      return
    }
    go('booting')
  }, [])

  /* lock page scroll while the boot screen is up */
  useEffect(() => {
    if (phase !== 'booting') return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [phase])

  /* typewriter */
  useEffect(() => {
    if (phase !== 'booting') return
    let cancelled = false
    let timer: ReturnType<typeof setTimeout>

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setDone(LINES)
      timer = setTimeout(finish, 900)
      return () => clearTimeout(timer)
    }

    let li = 0
    let ci = 0
    const step = () => {
      if (cancelled) return
      const line = LINES[li]
      if (!line) {
        timer = setTimeout(finish, 550)
        return
      }
      if (ci < line.text.length) {
        ci = Math.min(ci + CHARS_PER_TICK, line.text.length)
        setTyping(line.text.slice(0, ci))
        timer = setTimeout(step, TICK_MS)
      } else {
        // pause a beat, then lock the line in with its status tag
        timer = setTimeout(() => {
          if (cancelled) return
          setDone((d) => d.concat(line))
          setTyping('')
          li += 1
          ci = 0
          step()
        }, line.status ? 170 : 60)
      }
    }
    step()

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  /* any key / click / tap skips */
  useEffect(() => {
    if (phase !== 'booting') return
    const skip = () => finish()
    window.addEventListener('keydown', skip)
    window.addEventListener('pointerdown', skip)
    return () => {
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  /* unmount after the fade-out */
  useEffect(() => {
    if (phase !== 'fading') return
    const t = setTimeout(() => go('done'), 320)
    return () => clearTimeout(t)
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      className={`${styles.boot} ${phase === 'fading' ? styles.fade : ''}`}
      aria-hidden={phase === 'fading'}
      role="presentation"
    >
      {phase === 'booting' && (
        <>
          <pre className={styles.log}>
            {done.map((l, i) => (
              <div key={i}>
                <span className={styles.prompt}>&gt;</span> {l.text}
                {l.status && (
                  <span className={`${styles.tag} ${styles[l.status]}`}>
                    {' '}
                    [{l.label ?? l.status}]
                  </span>
                )}
              </div>
            ))}
            {typing && (
              <div>
                <span className={styles.prompt}>&gt;</span> {typing}
                <span className={styles.cursor} />
              </div>
            )}
          </pre>
          <p className={styles.skip}>
            press any key to skip <span className={styles.cursor} />
          </p>
        </>
      )}
    </div>
  )
}
