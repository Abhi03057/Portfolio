import styles from './About.module.css'

const stats = [
  { n: '9.03', l: 'CGPA',       accent: '' },
  { n: '7+',   l: 'Projects',   accent: 'red' },
  { n: '1',    l: 'Internship', accent: 'gold' },
  { n: '5',    l: 'Certs',      accent: '' },
]

const chips = ['AI & ML', 'Full-Stack', 'Open Source', 'Deep Learning', 'Hackathons']

export default function About() {
  return (
    <section className="section" id="about">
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
          <p>Hey — I&apos;m <strong>Abhyuday Singh Panwar</strong>, a Computer Science (AI &amp; ML) undergrad at <strong>SRMIST Chennai</strong> with a CGPA of 9.03. I&apos;m focused on building full-stack and AI-powered applications.</p>
         <p>I love working across the full stack — engineering <strong>performant frontend experiences</strong> and building <strong>AI-powered backend systems</strong> that solve real problems at scale.</p>
          <p>When I&apos;m not shipping code, I&apos;m exploring LLM integrations, competing in hackathons, or brewing a strong cup of chai at midnight.</p>
          <div className={styles.chips}>
            {chips.map(c => <span key={c} className={styles.chip}>{c}</span>)}
          </div>
        </div>

        <div className={styles.statsGrid}>
          {stats.map(s => (
            <div key={s.l} className={styles.stat}>
              <div className={`${styles.bar} ${s.accent === 'red' ? styles.red : s.accent === 'gold' ? styles.gold : ''}`} />
              <span className={`${styles.num} ${s.accent === 'red' ? styles.red : s.accent === 'gold' ? styles.gold : ''}`}>{s.n}</span>
              <span className={styles.lbl}>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
