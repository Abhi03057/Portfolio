'use client'
import { useEffect, useRef, useState } from 'react'
import styles from './Mascot.module.css'
import { playSound, unlock, useOS, type KadakReaction } from '@/lib/os'

/* kadak: a little cup of chai with opinions */
const LINES = [
  'careful, i am hot. (the chai, not me)',
  'have you tried adding more chai?',
  'abhyuday says it works on his machine.',
  'sip sip... compiling.',
  '404: sleep not found.',
  'psst. the ??? icon is probably not a virus.',
  'hire him. my tea is getting cold.',
  'i am 90% chai and 10% css.',
  'no, you cannot have a sip.',
  'git push --force? bold. i like you.',
]
const DIZZY = 'ok ok ok i am dizzy now x_x'

/* what kadak says when the terminal pokes him */
const REACTIONS: Record<KadakReaction, string> = {
  chai: 'did someone say CHAI?! *happy slurping*',
  sudo: 'incident report received. filed under: lol.',
  hire: 'he is hireable. i vouch. (i am a cup.)',
}

const DRAG_THRESHOLD = 5 // px of movement before a press counts as a drag

export default function Mascot({ onTouched }: { onTouched?: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [held, setHeld] = useState(false)
  const [bubble, setBubble] = useState<string | null>(null)
  const [bubbleKey, setBubbleKey] = useState(0)
  const [hop, setHop] = useState(false)
  const { kadak } = useOS()
  const pokes = useRef(0)
  const lastLine = useRef(-1)
  const bubbleTimer = useRef<ReturnType<typeof setTimeout>>()
  const drag = useRef<{
    sx: number
    sy: number
    ox: number
    oy: number
    minX: number
    maxX: number
    minY: number
    maxY: number
    moved: boolean
  } | null>(null)

  const say = (text: string) => {
    setBubble(text)
    setBubbleKey((k) => k + 1)
    clearTimeout(bubbleTimer.current)
    bubbleTimer.current = setTimeout(() => setBubble(null), 3200)
  }

  /* react to terminal commands: speech bubble + a little hop */
  useEffect(() => {
    if (!kadak) return
    say(REACTIONS[kadak.kind])
    setHop(true)
    playSound('pop')
    const t = setTimeout(() => setHop(false), 520)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kadak?.id])

  const poke = () => {
    pokes.current += 1
    onTouched?.()
    playSound('pop')
    if (pokes.current % 5 === 0) {
      say(DIZZY)
      unlock('poke')
      return
    }
    let i = Math.floor(Math.random() * LINES.length)
    if (i === lastLine.current) i = (i + 1) % LINES.length
    lastLine.current = i
    say(LINES[i])
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    el.setPointerCapture(e.pointerId)
    const me = el.getBoundingClientRect()
    // the mascot may roam inside the whole "desktop" (hero) area
    const desk = (el.closest('[data-desktop]') as HTMLElement | null)?.getBoundingClientRect()
    const b = desk ?? { left: 0, right: window.innerWidth, top: 0, bottom: window.innerHeight }
    drag.current = {
      sx: e.clientX,
      sy: e.clientY,
      ox: pos.x,
      oy: pos.y,
      minX: pos.x + (b.left - me.left),
      maxX: pos.x + (b.right - me.right),
      minY: pos.y + (b.top - me.top),
      maxY: pos.y + (b.bottom - me.bottom),
      moved: false,
    }
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.sx
    const dy = e.clientY - d.sy
    if (!d.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return
    if (!d.moved) {
      d.moved = true
      setHeld(true)
      setBubble(null)
      onTouched?.()
      unlock('carry')
    }
    setPos({
      x: Math.min(Math.max(d.ox + dx, d.minX), d.maxX),
      y: Math.min(Math.max(d.oy + dy, d.minY), d.maxY),
    })
  }

  const endDrag = () => {
    const d = drag.current
    drag.current = null
    if (!d) return
    if (d.moved) {
      setHeld(false)
      playSound('click')
    } else {
      poke()
    }
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      poke()
    }
  }

  return (
    <div
      ref={ref}
      className={`${styles.mascot} ${held ? styles.held : ''}`}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={onKeyDown}
      role="button"
      tabIndex={0}
      aria-label="kadak the chai cup mascot. click for a line, drag to move"
    >
      {bubble && (
        <div key={bubbleKey} className={styles.bubble} aria-live="polite">
          {bubble}
        </div>
      )}

      <div className={hop ? styles.hop : undefined}>
      <div className={styles.bob}>
        <svg className={styles.svg} viewBox="0 0 130 150" aria-hidden="true">
          {/* steam */}
          <g className={styles.steam} fill="none" stroke="#a39b86" strokeWidth="3" strokeLinecap="round">
            <path className={styles.s1} d="M44 30 q-7 -8 0 -16 q7 -8 0 -14" />
            <path className={styles.s2} d="M64 28 q-7 -8 0 -16 q7 -8 0 -14" />
            <path className={styles.s3} d="M84 30 q-7 -8 0 -16 q7 -8 0 -14" />
          </g>

          {/* handle (behind the cup) */}
          <path
            d="M96 62 q26 -2 26 20 q0 22 -24 22"
            fill="none"
            stroke="#1b1810"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M96 62 q26 -2 26 20 q0 22 -24 22"
            fill="none"
            stroke="#f6f1e4"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* feet */}
          <rect x="40" y="132" width="16" height="10" rx="4" fill="#1b1810" />
          <rect x="74" y="132" width="16" height="10" rx="4" fill="#1b1810" />

          {/* body */}
          <path
            d="M22 44 L108 44 L98 124 Q96 136 84 136 L46 136 Q34 136 32 124 Z"
            fill="#f6f1e4"
          />
          {/* blue band */}
          <path d="M29 100 L101 100 L98.5 116 L31.5 116 Z" fill="#1d3f9c" />
          {/* chai surface */}
          <ellipse cx="65" cy="44" rx="43" ry="9" fill="#9a5418" />
          <ellipse cx="55" cy="42" rx="18" ry="3.5" fill="#c98a45" opacity="0.8" />
          {/* outline */}
          <path
            d="M22 44 L108 44 L98 124 Q96 136 84 136 L46 136 Q34 136 32 124 Z"
            fill="none"
            stroke="#1b1810"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <ellipse cx="65" cy="44" rx="43" ry="9" fill="none" stroke="#1b1810" strokeWidth="4" />

          {/* face */}
          <g className={styles.eyes}>
            <ellipse cx="50" cy="78" rx="5" ry="7.5" fill="#1b1810" />
            <ellipse cx="80" cy="78" rx="5" ry="7.5" fill="#1b1810" />
            <circle cx="52" cy="75" r="1.8" fill="#f6f1e4" />
            <circle cx="82" cy="75" r="1.8" fill="#f6f1e4" />
          </g>
          <circle cx="40" cy="90" r="5" fill="#d1301f" opacity="0.45" />
          <circle cx="90" cy="90" r="5" fill="#d1301f" opacity="0.45" />
          <path className={styles.smile} d="M57 90 Q65 98 73 90" fill="none" stroke="#1b1810" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse className={styles.oh} cx="65" cy="94" rx="5" ry="6" fill="#1b1810" />
        </svg>
      </div>
      </div>
      <div className={styles.shadow} />
    </div>
  )
}
