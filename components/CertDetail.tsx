import styles from './Certificates.module.css'
import Trophy from './TrophyIcons'
import { certs, type Cert } from '@/lib/data'
import { hostOf, kindFor, typeFor } from '@/lib/certMeta'

/** the full view of one certificate, shown on /certs/[slug] */
export default function CertDetail({ c }: { c: Cert }) {
  const kind = kindFor(c)
  const host = c.link ? hostOf(c.link) : ''
  const index = certs.indexOf(c) + 1
  return (
    <article className={styles.detail}>
      <header className={styles.dHead}>
        <div className={`${styles.dMedal} ${styles[kind]}`}><Trophy kind={kind} size={92} /></div>
        <div className={styles.dTitleBox}>
          <p className={styles.eyebrow}>
            {String(index).padStart(2, '0')} / {String(certs.length).padStart(2, '0')} · {typeFor(c)}
          </p>
          <h1 className={styles.dTitle}>{c.title}</h1>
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
          <h2 className={styles.dLabel}>skills it covered</h2>
          <div className={styles.chips}>
            {c.skills.map((s) => <span key={s} className="stk">{s}</span>)}
          </div>
        </section>
      )}
    </article>
  )
}
