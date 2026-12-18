'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import styles from './Terminal.module.css'
import { completionNames, runLine, type Ctx } from '@/lib/terminal'
import { playSound, setFocusApp } from '@/lib/os'
import OsWindow from './OsWindow'

type Line = { id: number; node: ReactNode }

const MAX_LINES = 250

const Prompt = () => (
  <span className={styles.prompt}>
    <span className={styles.user}>guest@abhyuday_os</span>
    <span className={styles.dim}>:</span>
    <span className={styles.path}>~</span>
    <span className={styles.dim}>$</span>{' '}
  </span>
)

export default function Terminal({ chrome = true }: { chrome?: boolean }) {
  const [lines, setLines] = useState<Line[]>([
    { id: 1, node: <span>abhyuday_os terminal v1.0. type <span className={styles.cmd}>help</span> to get started.</span> },
  ])
  const [value, setValue] = useState('')
  const [busy, setBusy] = useState(false)
  const [panic, setPanic] = useState(false)
  const [focused, setFocused] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const outRef = useRef<HTMLDivElement>(null)
  const idRef = useRef(1)
  const history = useRef<string[]>([])
  const histIdx = useRef(-1) // -1 = not browsing history
  const draft = useRef('') // what was typed before pressing "up"
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const print = useCallback((node: ReactNode) => {
    setLines((l) => l.concat({ id: ++idRef.current, node }).slice(-MAX_LINES))
  }, [])

  const ctx: Ctx = {
    print,
    clear: () => setLines([]),
    later: (ms, fn) => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      timers.current.push(setTimeout(fn, reduced ? Math.min(ms, 60) : ms))
    },
    setBusy,
    panic: setPanic,
  }

  /* keep the newest output in view (scrolls only the terminal, never the page) */
  useEffect(() => {
    const el = outRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines, busy])

  useEffect(() => {
    const pending = timers.current
    return () => {
      pending.forEach(clearTimeout)
      setFocusApp(null)
    }
  }, [])

  const submit = () => {
    const line = value
    print(
      <div>
        <Prompt />
        {line}
      </div>
    )
    const t = line.trim()
    if (t && history.current[history.current.length - 1] !== t) history.current.push(t)
    histIdx.current = -1
    draft.current = ''
    setValue('')
    runLine(line, ctx)
  }

  const complete = () => {
    // only the command word is completed; arguments are left alone
    if (/\s/.test(value)) return
    const prefix = value.toLowerCase()
    const matches = completionNames().filter((n) => n.indexOf(prefix) === 0)
    if (!matches.length) return
    if (matches.length === 1) {
      setValue(matches[0] + ' ')
      return
    }
    // extend to the longest common prefix, and show the options
    let common = matches[0]
    matches.forEach((m) => {
      while (m.indexOf(common) !== 0) common = common.slice(0, -1)
    })
    if (common.length > prefix.length) setValue(common)
    print(
      <div>
        <Prompt />
        {value}
        <div className={styles.dim}>{matches.join('   ')}</div>
      </div>
    )
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (busy) {
      e.preventDefault()
      return
    }
    // typing sound (only audible if sfx is on)
    if (e.key === 'Enter') playSound('click')
    else if (e.key.length === 1 || e.key === 'Backspace') playSound('key')

    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    } else if (e.key === 'Tab') {
      e.preventDefault()
      complete()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const h = history.current
      if (!h.length) return
      if (histIdx.current === -1) {
        draft.current = value
        histIdx.current = h.length - 1
      } else if (histIdx.current > 0) {
        histIdx.current -= 1
      }
      setValue(h[histIdx.current])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const h = history.current
      if (histIdx.current === -1) return
      if (histIdx.current < h.length - 1) {
        histIdx.current += 1
        setValue(h[histIdx.current])
      } else {
        histIdx.current = -1
        setValue(draft.current)
      }
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault()
      setLines([])
    } else if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault()
      print(
        <div>
          <Prompt />
          {value}^C
        </div>
      )
      setValue('')
      histIdx.current = -1
    }
  }

  const focusInput = (e: React.MouseEvent) => {
    // let people click links and select/copy text without stealing focus
    if ((e.target as HTMLElement).closest('a')) return
    const sel = window.getSelection()
    if (sel && sel.toString()) return
    inputRef.current?.focus({ preventScroll: true })
  }

  const frameCls = `${focused ? styles.focused : ''} ${panic ? styles.panic : ''}`

  const screen = (
    <div className={styles.screen} ref={outRef} role="log" aria-live="polite" onClick={focusInput}>
      {lines.map((l) => (
        <div key={l.id} className={styles.line}>
          {l.node}
        </div>
      ))}

      <label className={`${styles.line} ${styles.inputRow}`}>
        <Prompt />
        <input
          ref={inputRef}
          className={styles.input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          onFocus={() => {
            setFocused(true)
            setFocusApp('terminal')
          }}
          onBlur={() => {
            setFocused(false)
            setFocusApp(null)
          }}
          readOnly={busy}
          aria-label="terminal input"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
        />
      </label>
    </div>
  )

  // inside a floating pop-out window the frame comes from the window itself
  if (!chrome) return <div className={frameCls}>{screen}</div>

  return (
    <OsWindow
      app="terminal"
      narrow
      frameClass={frameCls}
      above={
        <p className={styles.caption}>
          psst. this terminal actually works.
          <svg className={styles.arrow} viewBox="0 0 60 40" aria-hidden="true">
            <path d="M6 4 C 10 22, 28 30, 50 30" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M40 22 L52 30 L40 37" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </p>
      }
    >
      {screen}
    </OsWindow>
  )
}
