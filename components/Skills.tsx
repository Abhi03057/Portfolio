import styles from './Skills.module.css'
import { skillGroups } from '@/lib/data'

export default function Skills() {
  return (
    <div className="section tinted">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">04</span>
          <div className="sec-line" />
          <span className="sec-tag">Skills &amp; Stack</span>
        </div>
        <h2 className="sec-title">My <span className="ac">Toolkit</span></h2>
      </div>

      <div className={styles.grid}>
        {skillGroups.map((g) => (
          <div key={g.cat}>
            <div className={styles.cat}>{g.cat}</div>
            {g.skills.map((s) => (
              <div key={s} className={styles.row}>
                <span className={styles.name}>{s}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
