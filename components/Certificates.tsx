import styles from './Certificates.module.css'
import { certs } from '@/lib/data'

export default function Certificates() {
  return (
    <div className="section">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">05</span>
          <div className="sec-line" />
          <span className="sec-tag">Certifications</span>
        </div>
        <h2 className="sec-title">Proof of <span className="ac2">Mastery</span></h2>
      </div>

      <div className={styles.grid}>
        {certs.map((c) => (
          <a
            key={c.title}
            href={c.link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.card}
          >
            <div className={styles.stripe} />
            <div className={styles.icon}>{c.icon}</div>
            <div className={styles.issuer}>{c.issuer}</div>
            <h4 className={styles.title}>{c.title}</h4>
            <div className={styles.footer}>
              <span className={styles.sub}>{c.sub}</span>
              <span className={styles.view}>→ View</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
