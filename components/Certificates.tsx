import styles from './Certificates.module.css'

const certs = [
  {
    icon: '⬡',
    issuer: 'Deloitte Australia',
    title: 'Technology Job Simulation',
    sub: 'Forage',
    link: 'https://drive.google.com/file/d/1Tx4pPwG1eIVBbl57RiLZaQNf9knDSlEX/view?usp=drive_link',
  },
  {
    icon: '◈',
    issuer: 'Govt. of India',
    title: 'Smart India Hackathon — Participation',
    sub: 'SIH',
    link: 'https://drive.google.com/file/d/10OmiKVQaoF9Sm_R1UTjM4hJlaZT0pG58/view?usp=drive_link',
  },
  {
    icon: '▲',
    issuer: 'Udemy',
    title: 'The Complete Python Bootcamp',
    sub: '100 Days of Code',
    link: 'https://drive.google.com/file/d/1zr2lFzTvwKREqEf0amza9eGOdTIW21qy/view?usp=drive_link',
  },
  {
    icon: '☁',
    issuer: 'Coursera',
    title: 'Introduction to Databases',
    sub: 'Meta / Coursera',
    link: 'https://drive.google.com/file/d/1C3uHlpFGPBtQga0qLhw8V7gw0kT3ZMAI/view?usp=drive_link',
  },
  {
    icon: '◉',
    issuer: 'NPTEL',
    title: 'Programming in Java',
    sub: 'IIT Kharagpur',
    link: 'https://drive.google.com/file/d/1EDLeBLZ2kT0DnlPfBrLo-w2AtiMcwAtE/view?usp=drive_link',
  },
]

export default function Certificates() {
  return (
    <section className="section" id="certs">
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
    </section>
  )
}
