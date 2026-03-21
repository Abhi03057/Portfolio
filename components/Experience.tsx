import styles from './Experience.module.css'

export default function Experience() {
  return (
    <section className="section tinted" id="experience">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">02</span>
          <div className="sec-line" />
          <span className="sec-tag">Experience</span>
        </div>
        <h2 className="sec-title">Where I&apos;ve <span className="ac">Worked</span></h2>
      </div>

      <div className={styles.card}>
        <div className={styles.accent} />
        <div className={styles.top}>
          <div>
            <div className={styles.role}>Web Developer Intern</div>
            <div className={styles.company}>Fusion Business Solutions Pvt. Ltd.</div>
          </div>
          <span className={styles.period}>Jun 2025 – Jul 2025</span>
        </div>
        <ul className={styles.bullets}>
          <li>Developed and deployed <strong>Merakli</strong> — a full-stack React + Firebase platform with secure authentication and real-time data updates.</li>
          <li>Designed a modular React architecture with <strong>Firestore-backed dynamic rendering</strong> for scalable content management.</li>
          <li>Built a fully responsive UI ensuring consistent experience across all device sizes.</li>
        </ul>
      </div>
    </section>
  )
}
