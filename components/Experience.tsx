import styles from './Experience.module.css'
import Rich from './Rich'
import { experience } from '@/lib/data'

export default function Experience() {
  return (
    <div className="section tinted">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">02</span>
          <div className="sec-line" />
          <span className="sec-tag">Experience</span>
        </div>
        <h2 className="sec-title">Where I&apos;ve <span className="ac">Worked</span></h2>
      </div>

      {experience.map((job) => (
        <div key={job.role + job.company} className={styles.card}>
          <div className={styles.accent} />
          <div className={styles.top}>
            <div>
              <div className={styles.role}>{job.role}</div>
              <div className={styles.company}>{job.company}</div>
            </div>
            <span className={styles.period}>{job.period}</span>
          </div>
          <div className={styles.focus}>{job.focus}</div>
          <ul className={styles.bullets}>
            {job.bullets.map((b) => (
              <li key={b}><Rich text={b} /></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
