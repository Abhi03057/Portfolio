'use client'
import { useEffect, useRef, useState } from 'react'
import styles from './Certificates.module.css'
import Trophy from './TrophyIcons'
import { certs, type Cert } from '@/lib/data'
import { hostOf, kindFor, slugOf, typeFor } from '@/lib/certMeta'
import { SECRETS_TOTAL, playSound, useOS } from '@/lib/os'
import { closeWin, openWin } from '@/lib/windows'
import { useIsMobile } from '@/lib/useMedia'

const ROOT = '~/abhyuday_os/trophies/'

/** hint text depends only on the COUNT, so it never says which secrets are missing */
function hintFor(n: number): string {
  if (n >= SECRETS_TOTAL) return 'all found. kadak is quietly proud.'
  if (n === 0) return 'hint: this site notices curious people. poke around.'
  return 'hint: keep poking. not everything here is clickable on purpose.'
}

function Pips({ n, total, cls }: { n: number; total: number; cls: string }) {
  return (
    <span className={cls} aria-hidden="true">
      {Array.from({ length: total }).map((_, i) => (
        <i key={i} className={i < n ? styles.on : ''} />
      ))}
    </span>
  )
}

export default function Certificates({ initial, popped }: { initial?: string; popped?: boolean }) {
  const [open, setOpen] = useState<string | null>(initial || null)
  const mobile = useIsMobile()
  const { secrets } = useOS()

  const rootRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const lastOpened = useRef<string | null>(null)
  const fromSheet = !!initial // opened straight into a detail sheet (phone)

  const current = open ? certs.filter((c) => c.title === open)[0] : undefined
  const unlocked = certs.length // every certificate in the data is earned; the locked slot is extra

  /* open a certificate: inline on desktop, as a full-screen sheet on a phone */
  const openCert = (title: string) => {
    playSound('click')
    lastOpened.current = title
    if (mobile && !popped) openWin('trophies', title)
    else setOpen(title)
  }
  const goBack = () => {
    playSound('click')
    if (fromSheet) closeWin('trophies')
    else setOpen(null)
  }

  /* keyboard: Enter on a card moves focus into the detail; back returns focus to that card */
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
          <span className="sec-num">05</span>
          <div className="sec-line" />
          <span className="sec-tag">Certifications</span>
        </div>
        <h2 className="sec-title">Proof of <span className="ac2">Mastery</span></h2>
      </div>

      <div className={styles.fm}>
        {current ? (
          <Detail c={current} index={certs.indexOf(current) + 1} backRef={backRef} onBack={goBack} />
        ) : (
          <>
            <div className={styles.bar}>
              <span className={styles.where}>
                <svg width="16" height="16" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
                  <path d="M18 8h28v16a14 14 0 0 1-28 0zM28 38h8v8h-8zM20 46h24l3 12H17z" fill="#ffb000" stroke="#1b1810" strokeWidth="4" strokeLinejoin="round" />
                </svg>
                <b>achievements</b>
                <span className={styles.dim}>— {unlocked}/{certs.length} unlocked</span>
              </span>
              <Pips n={unlocked} total={certs.length} cls={styles.pips} />
              <span className={styles.path} aria-hidden="true">{ROOT}</span>
            </div>

            <ul className={styles.shelf}>
              {certs.map((c, i) => {
                const kind = kindFor(c)
                return (
                  <li key={c.title} className={styles.cell}>
                    <article className={`${styles.card} ${styles[kind]}`}>
                      <div className={styles.plate}><Trophy kind={kind} size={62} /></div>
                      <p className={styles.eyebrow}>{String(i + 1).padStart(2, '0')} · {typeFor(c)}</p>
                      <h3 className={styles.name}>
                        <button
                          type="button"
                          className={styles.open}
                          ref={(el) => { cardRefs.current[c.title] = el }}
                          onClick={() => openCert(c.title)}
                        >
                          {c.title}
                        </button>
                      </h3>
                      <p className={styles.issuer}>{c.issuer}</p>
                      <p className={styles.sub}>
                        {c.sub}
                        {c.date ? ` · ${c.date}` : ''}
                      </p>
                      {c.link && (
                        <div className={styles.actions}>
                          <a className={styles.btn} href={c.link} target="_blank" rel="noopener noreferrer">
                            view <span aria-hidden="true">↗</span>
                            <span className={styles.srOnly}> {c.title} (opens in a new tab)</span>
                          </a>
                        </div>
                      )}
                    </article>
                  </li>
                )
              })}

              <li className={styles.cell}>
                <div className={`${styles.card} ${styles.locked}`}>
                  <div className={styles.plate}><Trophy kind="locked" size={62} /></div>
                  <p className={styles.eyebrow}>{String(certs.length + 1).padStart(2, '0')} · locked</p>
                  <h3 className={styles.name}><span className={styles.lockedName}>???</span></h3>
                  <p className={styles.sub}>
                    — locked. keep grinding.<span className={styles.cursor} aria-hidden="true">_</span>
                  </p>
                </div>
              </li>
            </ul>

            <div className={styles.hidden}>
              <span className={styles.hiddenHead}>
                hidden achievements: <b>{secrets.length}/{SECRETS_TOTAL}</b>
              </span>
              <Pips n={secrets.length} total={SECRETS_TOTAL} cls={styles.pips} />
              <span className={styles.hint}>{hintFor(secrets.length)}</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Detail({
  c,
  index,
  backRef,
  onBack,
}: {
  c: Cert
  index: number
  backRef: React.RefObject<HTMLButtonElement>
  onBack: () => void
}) {
  const kind = kindFor(c)
  const host = c.link ? hostOf(c.link) : ''
  return (
    <>
      <div className={styles.bar}>
        <button type="button" className={`${styles.tbtn} ${styles.backBtn}`} ref={backRef} onClick={onBack}>
          <span aria-hidden="true">←</span> back
        </button>
        <span className={styles.path} aria-hidden="true">{ROOT}{slugOf(c.title)}/</span>
      </div>

      <article className={styles.detail}>
        <header className={styles.dHead}>
          <div className={`${styles.dMedal} ${styles[kind]}`}><Trophy kind={kind} size={92} /></div>
          <div className={styles.dTitleBox}>
            <p className={styles.eyebrow}>{String(index).padStart(2, '0')} / {String(certs.length).padStart(2, '0')} · {typeFor(c)}</p>
            <h3 className={styles.dTitle}>{c.title}</h3>
            <p className={styles.dIssuer}>{c.issuer}</p>
            {c.link && (
              <div className={styles.dActions}>
                <a className={`${styles.btn} ${styles.btnFill}`} href={c.link} target="_blank" rel="noopener noreferrer">
                  view certificate <span aria-hidden="true">↗</span>
                  <span className={styles.srOnly}> (opens in a new tab)</span>
                </a>
                {host && <span className={styles.host}>opens {host}</span>}
              </div>
            )}
          </div>
        </header>

        <dl className={styles.facts}>
          <div>
            <dt>issued by</dt>
            <dd>{c.issuer}</dd>
          </div>
          <div>
            <dt>program</dt>
            <dd>{c.sub}</dd>
          </div>
          {c.date && (
            <div>
              <dt>date</dt>
              <dd>{c.date}</dd>
            </div>
          )}
        </dl>

        {c.skills && c.skills.length > 0 && (
          <section className={styles.dSec}>
            <h4 className={styles.dLabel}>skills it covered</h4>
            <div className={styles.chips}>
              {c.skills.map((s) => <span key={s} className="stk">{s}</span>)}
            </div>
          </section>
        )}
      </article>
    </>
  )
}
