'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './Tagline.module.css'
import { playSound, unlock, useOS } from '@/lib/os'

/* ─────────────────────────────────────────────
   the hero tagline with two tiny pure-CSS/SVG toys:
   "ship"  → a pirate ship that bobs on a wavy line and sails across the line under the tagline
   "think" → a brain that breathes; neurons light up, thought bubbles pop, a bulb flickers on
   Space is reserved up-front (a fixed-height "sea" lane under the text and an inline slot for the
   brain), so nothing here moves the layout. Each auto-plays once per visit; after that: hover / tap.
   prefers-reduced-motion: static icons only (no auto-play, no triggers).
   ───────────────────────────────────────────── */

const SHIP_MS = 5500 // sail 4.2s + speech bubble 1.3s (keep in sync with Tagline.module.css)
const THINK_MS = 3300
const FLAG = 'abhyuday_os_tagline_played'
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function ShipSvg() {
  return (
    <svg viewBox="0 0 44 38" width="100%" height="100%" aria-hidden="true" focusable="false">
      {/* flag */}
      <path d="M22 1.500l9 2.600-9 2.600z" fill="#d1301f" stroke="#1b1810" strokeWidth="1" strokeLinejoin="round" />
      {/* mast */}
      <path d="M22 1v26" stroke="#1b1810" strokeWidth="2.400" strokeLinecap="round" />
      <path d="M22 1v26" stroke="#7a5230" strokeWidth="1" strokeLinecap="round" />
      {/* jib */}
      <path d="M20 8L7 24h13z" fill="#d8d0b8" stroke="#1b1810" strokeWidth="1.200" strokeLinejoin="round" />
      {/* main sail + skull */}
      <path d="M24 7q14 6 11 18H24z" fill="#f6f1e4" stroke="#1b1810" strokeWidth="1.200" strokeLinejoin="round" />
      <circle cx="29.500" cy="14.500" r="3.300" fill="#1b1810" />
      <rect x="27.700" y="17" width="3.600" height="2.400" rx=".6" fill="#1b1810" />
      <circle cx="28.200" cy="14.300" r=".9" fill="#f6f1e4" />
      <circle cx="30.800" cy="14.300" r=".9" fill="#f6f1e4" />
      {/* hull */}
      <path d="M3 26h38l-5 9.500H8z" fill="#7a5230" stroke="#1b1810" strokeWidth="1.600" strokeLinejoin="round" />
      <path d="M5.500 29.500h33" stroke="#ffb000" strokeWidth="1.400" />
      <circle cx="14" cy="32" r="1.100" fill="#1b1810" />
      <circle cx="22" cy="32" r="1.100" fill="#1b1810" />
      <circle cx="30" cy="32" r="1.100" fill="#1b1810" />
    </svg>
  )
}

/* neurons: [cx, cy, delay]; segments connect them in the same order */
const NODES: Array<[number, number]> = [[10.500, 10.500], [13, 17.500], [21, 12], [22.500, 18.500], [16, 21]]
const LINKS: Array<[number, number]> = [[0, 1], [1, 4], [4, 3], [3, 2], [2, 0]]

function BrainSvg() {
  return (
    <svg className={styles.brain} viewBox="0 0 32 28" width="100%" height="100%" aria-hidden="true" focusable="false">
      <path
        d="M16 4C13 1 8 2 7 6 3 6 2 11 4 13c-2 2-1 7 3 8 1 4 6 5 9 3 3 2 8 1 9-3 4-1 5-6 3-8 2-2 1-7-3-7-1-4-6-5-9-2z"
        fill="rgba(255,176,0,0.10)"
        stroke="#ffb000"
        strokeWidth="1.700"
        strokeLinejoin="round"
      />
      <path d="M16 4.500v19" stroke="#ffb000" strokeWidth="1" strokeDasharray="2 2" opacity=".55" />
      {LINKS.map(([a, b], i) => (
        <g key={i}>
          <path d={`M${NODES[a][0]} ${NODES[a][1]}L${NODES[b][0]} ${NODES[b][1]}`} stroke="#ffb000" strokeWidth=".9" opacity=".5" />
          <path
            className={styles.spark}
            style={{ '--d': `${i * 0.28}s` } as React.CSSProperties}
            d={`M${NODES[a][0]} ${NODES[a][1]}L${NODES[b][0]} ${NODES[b][1]}`}
            pathLength={1}
            stroke="#ff8fb1"
            strokeWidth="1.600"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ))}
      {NODES.map(([x, y], i) => (
        <circle
          key={i}
          className={styles.node}
          style={{ '--d': `${i * 0.28}s` } as React.CSSProperties}
          cx={x}
          cy={y}
          r="1.700"
          fill="#ffb000"
        />
      ))}
    </svg>
  )
}

function BulbSvg() {
  return (
    <svg viewBox="0 0 16 20" width="100%" height="100%" aria-hidden="true" focusable="false">
      <path d="M8 1.500a5.500 5.500 0 0 0-3 10.100V14h6v-2.400A5.500 5.500 0 0 0 8 1.500z" fill="#ffd34d" stroke="#1b1810" strokeWidth="1.200" strokeLinejoin="round" />
      <path d="M5.500 16h5M6.500 18h3" stroke="#a39b86" strokeWidth="1.400" strokeLinecap="round" />
      <path d="M6.500 6.500a2.600 2.600 0 0 1 2-1.400" stroke="#fff6cf" strokeWidth="1.200" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export default function Tagline() {
  const { ready } = useOS()
  const [sailing, setSailing] = useState(false)
  const [thinking, setThinking] = useState(false)
  const [hop, setHop] = useState(false)
  const [flipShip, setFlipShip] = useState(false) // not enough room to the right of the ship: bubble goes left
  const [flipThink, setFlipThink] = useState(false)

  const boxRef = useRef<HTMLDivElement>(null)
  const shipWordRef = useRef<HTMLButtonElement>(null)
  const brainRef = useRef<HTMLSpanElement>(null)
  const shipRef = useRef<HTMLDivElement>(null)
  const sailingNow = useRef(false)
  const thinkingNow = useRef(false)
  const timers = useRef<number[]>([])
  const honks = useRef({ n: 0, at: 0 })

  const later = (fn: () => void, ms: number) => {
    const t = window.setTimeout(fn, ms)
    timers.current.push(t)
    return t
  }

  /* where the ship rests (under the word "ship"), and which way the speech bubbles should open */
  const measure = useCallback(() => {
    const box = boxRef.current
    const word = shipWordRef.current
    const brain = brainRef.current
    const ship = shipRef.current
    if (!box || !word || !brain || !ship) return
    const b = box.getBoundingClientRect()
    const w = word.getBoundingClientRect()
    const br = brain.getBoundingClientRect()
    const sw = ship.offsetWidth
    const x = Math.max(0, Math.min(w.left - b.left + w.width / 2 - sw / 2, b.width - sw))
    box.style.setProperty('--x', `${x}px`)
    box.style.setProperty('--W', `${b.width}px`)
    setFlipShip(b.right - (b.left + x + sw) < 100)
    setFlipThink(window.innerWidth - br.right < 190) // thought bubbles need ~190px to the right of the brain
  }, [])

  const sail = useCallback(() => {
    if (sailingNow.current || reduced()) return
    measure() // make sure the ship starts from exactly where the word is right now
    sailingNow.current = true
    setSailing(true)
    playSound('horn')
    try { sessionStorage.setItem(FLAG, '1') } catch { /* private mode: fine */ }
    later(() => {
      sailingNow.current = false
      setSailing(false)
    }, SHIP_MS)
  }, [measure])

  const ponder = useCallback(() => {
    if (thinkingNow.current || reduced()) return
    thinkingNow.current = true
    setThinking(true)
    later(() => playSound('ding'), 900) // as the bulb flickers on
    later(() => {
      thinkingNow.current = false
      setThinking(false)
    }, THINK_MS)
  }, [])

  useEffect(() => {
    measure()
    const box = boxRef.current
    const ro = typeof ResizeObserver !== 'undefined' && box ? new ResizeObserver(measure) : null
    // the words move when the web font swaps in, so watch them as well as the box
    if (ro && box) {
      ro.observe(box)
      if (shipWordRef.current) ro.observe(shipWordRef.current)
      if (brainRef.current) ro.observe(brainRef.current)
    }
    // the web font can shift the words without resizing any box, so re-check a few times while things settle
    const settle = [120, 450, 1000].map((ms) => window.setTimeout(measure, ms))
    window.addEventListener('load', measure)
    const fonts = document.fonts
    if (fonts && fonts.ready) void fonts.ready.then(measure)
    fonts?.addEventListener?.('loadingdone', measure)
    window.addEventListener('resize', measure)
    return () => {
      ro?.disconnect()
      settle.forEach((t) => window.clearTimeout(t))
      window.removeEventListener('load', measure)
      fonts?.removeEventListener?.('loadingdone', measure)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  useEffect(() => {
    if (ready) measure() // the desktop just appeared: positions are final
  }, [ready, measure])

  /* auto-play once per visit: ship ~1s after the desktop appears, then the mind */
  useEffect(() => {
    if (!ready || reduced()) return
    let played = false
    try { played = sessionStorage.getItem(FLAG) === '1' } catch { /* ignore */ }
    if (played) return
    const t1 = window.setTimeout(sail, 1000)
    const t2 = window.setTimeout(ponder, 1000 + SHIP_MS + 300)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [ready, sail, ponder])

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  /* click the ship: it honks; 3 quick honks unlock the secret. (it does NOT sail off, so you can hit it again) */
  const honk = () => {
    if (reduced()) return
    const now = Date.now()
    const h = honks.current
    h.n = now - h.at > 2500 ? 1 : h.n + 1
    h.at = now
    setHop(true)
    later(() => setHop(false), 450)
    playSound('horn')
    if (h.n >= 3) {
      h.n = 0
      unlock('captain')
    }
  }

  return (
    <div
      ref={boxRef}
      className={styles.tag}
      data-sailing={sailing}
      data-thinking={thinking}
      data-flip-ship={flipShip}
      data-flip-think={flipThink}
    >
      <p className={styles.line}>
        I build full-stack products that actually{' '}
        <span className={styles.nw}>
          <button ref={shipWordRef} type="button" className={styles.word} onMouseEnter={sail} onClick={sail}>
            ship
          </button>
          ,
        </span>{' '}
        and AI systems that actually{' '}
        <span className={styles.nw}>
          <button type="button" className={styles.word} onMouseEnter={ponder} onClick={ponder}>
            think
            <span ref={brainRef} className={styles.slot} aria-hidden="true">
              <BrainSvg />
              <span className={styles.bulb}><BulbSvg /></span>
              <span className={`${styles.tb} ${styles.tb1}`}>...</span>
              <span className={`${styles.tb} ${styles.tb2}`}>💡</span>
              <span className={`${styles.tb} ${styles.tb3}`}>O(n log n)?</span>
            </span>
          </button>
          .
        </span>
      </p>

      <div className={styles.sea} aria-hidden="true">
        <div className={styles.waves} />
        <div ref={shipRef} className={styles.ship} data-hop={hop} onClick={honk}>
          <span className={styles.wake} />
          <span className={styles.hull}><ShipSvg /></span>
          <span className={styles.bubble}>⚓ shipped!</span>
        </div>
      </div>
    </div>
  )
}
