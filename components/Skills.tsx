import styles from './Skills.module.css'

const skillGroups = [
  {
    cat: 'Languages',
    skills: [
      { name: 'Python', pct: 88 },
      { name: 'JavaScript', pct: 85 },
      { name: 'Java', pct: 62 },
      { name: 'C / C++', pct: 58 },
    ],
  },
  {
    cat: 'Frontend',
    skills: [
      { name: 'React.js', pct: 90 },
      { name: 'Next.js', pct: 82 },
      { name: 'Framer Motion', pct: 72 },
      { name: 'HTML / CSS', pct: 88 },
    ],
  },
  {
    cat: 'Backend & APIs',
    skills: [
      { name: 'Node.js / Express', pct: 82 },
      { name: 'FastAPI', pct: 72 },
      { name: 'REST APIs / JWT', pct: 80 },
      { name: 'PostgreSQL', pct: 70 },
      { name: 'Redis / BullMQ', pct: 55 },
      { name: 'Firebase', pct: 85 },
    ],
  },
  {
    cat: 'AI & ML',
    skills: [
      { name: 'PyTorch', pct: 75 },
      { name: 'Transformers (BERT)', pct: 68 },
      { name: 'LLM / Ollama', pct: 70 },
      { name: 'OpenCV / CNNs', pct: 72 },
    ],
  },
]

export default function Skills() {
  return (
    <section className="section tinted" id="skills">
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
              <div key={s.name} className={styles.row}>
                <span className={styles.name}>{s.name}</span>
                <div className={styles.track}>
                  <div className={styles.fill} style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
