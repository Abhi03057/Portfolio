'use client'
import { useEffect, useId, useRef, useState } from 'react'
import styles from './Contact.module.css'
import { contact, profile } from '@/lib/data'
import { playSound, showToast } from '@/lib/os'
import { useMailDraft } from '@/lib/mailDraft'

/* ─────────────────────────────────────────────
   mail.app — a compose window.
   HOW IT SENDS: there is no server and no third-party form service. "send" builds a
   mailto: link (to your address, with subject + message) and hands it to the visitor's mail app.
   A browser can't confirm that a mailto message was actually sent, so the success state says
   "opened in your mail app", and if nothing seems to open, the failure state shows your address.
   ───────────────────────────────────────────── */

const PRESETS = ['job opportunity', 'collab', 'just saying hi', 'hire this man']
const DEFAULT_SUBJECT = 'hello from your portfolio'
const MAX_MAILTO = 1900 // keep the whole link under what browsers / mail apps reliably accept
const WAIT_MS = 2500 // how long we wait for a mail app to take over before calling it a failure

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type Status = 'idle' | 'sending' | 'sent' | 'failed'
type Errors = { email?: string; message?: string }

/* attachments: only what lib/data.ts has */
type Attach = { file: string; sub: string; href: string; external: boolean; label: string }
const baseName = (p: string) => p.split('/').filter(Boolean).pop() || p
const ATTACH: Attach[] = [
  contact.email && { file: 'email.eml', sub: contact.email, href: `mailto:${contact.email}`, external: false, label: 'email' },
  contact.github && { file: 'github.url', sub: contact.github, href: `https://${contact.github}`, external: true, label: 'GitHub' },
  contact.linkedin && { file: 'linkedin.url', sub: contact.linkedin, href: `https://${contact.linkedin}`, external: true, label: 'LinkedIn' },
  profile.resume && { file: 'resume.pdf', sub: baseName(profile.resume), href: profile.resume, external: true, label: 'resume' },
].filter(Boolean) as Attach[]

function Clip() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M11 4.500v6a3 3 0 0 1-6 0V4a2 2 0 0 1 4 0v6.200a1 1 0 0 1-2 0V5" fill="none" stroke="currentColor" strokeWidth="1.400" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** copy text; falls back to a hidden textarea for older / non-secure contexts */
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fall through */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const done = document.execCommand('copy')
    document.body.removeChild(ta)
    return done
  } catch {
    return false
  }
}

export default function Contact() {
  const uid = useId()
  const [from, setFrom] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [failWhy, setFailWhy] = useState<'none' | 'long'>('none')

  const fromRef = useRef<HTMLInputElement>(null)
  const msgRef = useRef<HTMLTextAreaElement>(null)
  const cleanup = useRef<(() => void) | null>(null)

  /* the terminal's `hire abhyuday` asks for a subject; each instance only reacts to NEW requests */
  const draft = useMailDraft()
  const seen = useRef(draft.id)
  useEffect(() => {
    if (draft.id !== seen.current) {
      seen.current = draft.id
      setSubject(draft.subject)
    }
  }, [draft])

  useEffect(() => () => cleanup.current?.(), [])

  const copyEmail = async () => {
    playSound('click')
    const done = await copyText(contact.email)
    if (done) showToast('copied!', `${contact.email} is on your clipboard.`)
    else showToast('copy failed', `select it by hand: ${contact.email}`)
  }

  const validate = (): Errors => {
    const e: Errors = {}
    const f = from.trim()
    if (!f) e.email = "no return address? kadak can't reply to thin air."
    else if (!EMAIL_RE.test(f)) e.email = 'that email looks off. it needs an @ and a dot (like you@mail.com).'
    if (!message.trim()) e.message = "empty message. even a 'hi' counts."
    return e
  }

  const send = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (status === 'sending') return
    const e = validate()
    setErrors(e)
    if (e.email) return void fromRef.current?.focus()
    if (e.message) return void msgRef.current?.focus()

    const subj = subject.trim() || DEFAULT_SUBJECT
    const body = `${message.trim()}\n\n— ${from.trim()}`
    const url = `mailto:${contact.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`
    if (url.length > MAX_MAILTO) {
      setFailWhy('long')
      setStatus('failed')
      playSound('pop')
      return
    }

    setFailWhy('none')
    setStatus('sending')
    playSound('click')
    cleanup.current?.()

    /* a mail app taking over shows up as the page losing focus / being hidden */
    let opened = false
    let timer = 0
    const finish = (okay: boolean) => {
      cleanup.current?.()
      setStatus(okay ? 'sent' : 'failed')
      playSound(okay ? 'unlock' : 'pop')
    }
    const onAway = () => {
      if (document.visibilityState === 'hidden' || !document.hasFocus()) {
        opened = true
        window.clearTimeout(timer)
        timer = window.setTimeout(() => finish(true), 400)
      }
    }
    window.addEventListener('blur', onAway)
    document.addEventListener('visibilitychange', onAway)
    timer = window.setTimeout(() => finish(opened), WAIT_MS)
    cleanup.current = () => {
      window.clearTimeout(timer)
      window.removeEventListener('blur', onAway)
      document.removeEventListener('visibilitychange', onAway)
      cleanup.current = null
    }

    const a = document.createElement('a')
    a.href = url
    a.rel = 'noopener'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const busy = status === 'sending'
  const idFrom = `${uid}-from`
  const idSubj = `${uid}-subj`
  const idMsg = `${uid}-msg`
  const errFrom = `${uid}-efrom`
  const errMsg = `${uid}-emsg`

  return (
    <div className="section">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">06</span>
          <div className="sec-line" />
          <span className="sec-tag">Contact</span>
        </div>
        <h2 className="sec-title">Let&apos;s <span className="ac">Build</span> Together</h2>
      </div>

      <form className={styles.fm} onSubmit={send} noValidate aria-label="compose a message to abhyuday">
        <div className={styles.bar}>
          <span className={styles.where}>
            <svg width="16" height="16" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
              <rect x="3" y="7" width="26" height="18" rx="2" fill="#f6f1e4" stroke="#1b1810" strokeWidth="2" />
              <path d="M4 9l12 9 12-9" fill="none" stroke="#1b1810" strokeWidth="2" strokeLinejoin="round" />
            </svg>
            <b>new message</b>
            <span className={styles.dim}>— draft · unsent</span>
          </span>
          <span className={styles.note} aria-hidden="true">replies faster than my code compiles</span>
        </div>

        <div className={styles.fields}>
          <div className={styles.row}>
            <label className={styles.lab} htmlFor={`${uid}-to`}>To:</label>
            <input id={`${uid}-to`} className={`${styles.in} ${styles.ro}`} value="abhyuday" readOnly />
            <span className={styles.addr}>&lt;{contact.email}&gt;</span>
          </div>

          <div className={`${styles.row} ${errors.email ? styles.bad : ''}`}>
            <label className={styles.lab} htmlFor={idFrom}>From:</label>
            <input
              id={idFrom}
              ref={fromRef}
              className={styles.in}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@email.com (so I can reply)"
              value={from}
              onChange={(e) => { setFrom(e.target.value); if (errors.email) setErrors({ ...errors, email: undefined }) }}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? errFrom : undefined}
              aria-required="true"
            />
          </div>
          {errors.email && <p id={errFrom} className={styles.err} role="alert">{errors.email}</p>}

          <div className={styles.row}>
            <label className={styles.lab} htmlFor={idSubj}>Subject:</label>
            <input
              id={idSubj}
              className={styles.in}
              type="text"
              placeholder="pick one below, or write your own"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              autoComplete="off"
            />
          </div>
          <div className={styles.chips} role="group" aria-label="subject presets">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                className={styles.chip}
                aria-pressed={subject === p}
                onClick={() => { playSound('click'); setSubject(p) }}
              >
                {p}
              </button>
            ))}
          </div>

          <div className={`${styles.bodyBox} ${errors.message ? styles.bad : ''}`}>
            <label className={styles.srOnly} htmlFor={idMsg}>Message</label>
            <textarea
              id={idMsg}
              ref={msgRef}
              className={styles.body}
              rows={7}
              placeholder="tell me about the role, the idea, or just say hi…"
              value={message}
              onChange={(e) => { setMessage(e.target.value); if (errors.message) setErrors({ ...errors, message: undefined }) }}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? errMsg : undefined}
              aria-required="true"
            />
          </div>
          {errors.message && <p id={errMsg} className={styles.err} role="alert">{errors.message}</p>}
        </div>

        <div className={styles.attach}>
          <p className={styles.attachHead}><Clip /> attachments ({ATTACH.length})</p>
          <ul className={styles.files}>
            {ATTACH.map((a) => (
              <li key={a.file}>
                <a
                  className={styles.file}
                  href={a.href}
                  {...(a.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={`${a.label}: ${a.sub}${a.external ? ' (opens in a new tab)' : ''}`}
                >
                  <span className={styles.fileIco}><Clip /></span>
                  <span className={styles.fileTxt}>
                    <b>{a.file}</b>
                    <i>{a.sub}</i>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.foot}>
          <div className={styles.state} role="status" aria-live="polite">
            {status === 'sending' && <span className={styles.dim}>opening your mail app…</span>}
            {status === 'sent' && (
              <span className={styles.good}>
                ✓ opened in your mail app. hit send there — kadak is brewing a reply.
              </span>
            )}
          </div>
          {status === 'failed' && (
            <p className={styles.fail} role="alert">
              ✗ {failWhy === 'long' ? 'that message is too long for a mail link.' : 'no mail app answered.'} no stress, email me
              directly: <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          )}
          <div className={styles.btns}>
            <button type="button" className={styles.ghost} onClick={copyEmail}>
              copy email
            </button>
            <button type="submit" className={styles.send} disabled={busy} aria-busy={busy}>
              {busy ? 'opening…' : status === 'sent' ? 'send again ↗' : 'send ↗'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
