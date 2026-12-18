'use client'
import Link from 'next/link'
import styles from './Certificates.module.css'
import Trophy from './TrophyIcons'
import { certs } from '@/lib/data'
import { kindFor, typeFor } from '@/lib/certMeta'
import { SECRETS_TOTAL, playSound, useOS } from '@/lib/os'
import { certHref } from '@/lib/routes'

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

/** the trophies/ shelf. each certificate links to its own page, /certs/[slug] */
export default function Certificates() {
  const { secrets } = useOS()
  const unlocked = certs.length // every certificate in the data is earned; the locked slot is extra

  return (
    <div className="section">
      <div className={`sec-header ${styles.head}`}>
        <div className="sec-eyebrow">
          <span className="sec-num">05</span>
          <div className="sec-line" />
          <span className="sec-tag">Certifications</span>
        </div>
        <h2 className="sec-title">Proof of <span className="ac2">Mastery</span></h2>
      </div>

      <div className={styles.fm}>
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
                        <Link href={certHref(c)} className={styles.open} onClick={() => playSound('click')}>
                          {c.title}
                        </Link>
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
      </div>
    </div>
  )
}
