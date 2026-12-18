import styles from './About.module.css'
import Rich from './Rich'
import { profile, stats } from '@/lib/data'

const accents = ['', 'red', 'gold', ''] // visual accent per stat tile

export default function About() {
  return (
    <div className="section">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">01</span>
          <div className="sec-line" />
          <span className="sec-tag">About Me</span>
        </div>
        <h2 className="sec-title">
          The Dev Behind<br />the <span className="ac">Code</span>
        </h2>
      </div>

      <div className={styles.grid}>
        <div className={styles.body}>
          {profile.about.map((p) => (
            <p key={p}><Rich text={p} /></p>
          ))}
          <div className={styles.chips}>
            {profile.chips.map(c => <span key={c} className={styles.chip}>{c}</span>)}
          </div>
        </div>

        <div className={styles.statsGrid}>
          {stats.map((s, i) => (
            <div key={s.key} className={styles.stat}>
              <div className={`${styles.bar} ${accents[i] === 'red' ? styles.red : accents[i] === 'gold' ? styles.gold : ''}`} />
              <span className={`${styles.num} ${accents[i] === 'red' ? styles.red : accents[i] === 'gold' ? styles.gold : ''}`}>{s.n.toFixed(s.decimals)}{s.suffix}</span>
              <span className={styles.lbl}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
