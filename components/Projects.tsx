import styles from './Projects.module.css'
import { projects } from '@/lib/data'

export default function Projects() {
  return (
    <div className="section">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">03</span>
          <div className="sec-line" />
          <span className="sec-tag">Selected Work</span>
        </div>
        <h2 className="sec-title">Things I&apos;ve <span className="ac2">Built</span></h2>
      </div>

      <div className={styles.grid}>
        {projects.map((p) => (
          <div key={p.title} className={styles.card}>
            <div className={styles.glow} />
            <div className={styles.top}>
              <span className={styles.num}>{p.num}</span>
              <a href={p.link} target="_blank" rel="noopener" className={styles.arrow}>↗</a>
            </div>
            <h3 className={styles.title}>{p.title}</h3>
            <p className={styles.desc}>{p.desc}</p>
            <div className={styles.stack}>
              {p.stack.map(s => <span key={s} className="stk">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}