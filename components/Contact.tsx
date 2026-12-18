import styles from './Contact.module.css'
import { contact } from '@/lib/data'

export default function Contact() {
  return (
    <div className="section tinted">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">06</span>
          <div className="sec-line" />
          <span className="sec-tag">Contact</span>
        </div>
        <h2 className="sec-title">Let&apos;s <span className="ac">Build</span> Together</h2>
      </div>

      <div className={styles.wrap}>
        <div className={styles.left}>
          <h3 className={styles.heading}>Open for great work</h3>
          <p className={styles.sub}>
            Whether you need a full-stack engineer, want to collaborate on an AI project,
            or just want to say hello — my inbox is always open.
          </p>
          <div className={styles.links}>
            {contact.links.map((l) => (
              <a key={l.label} href={l.href} className={styles.link} target="_blank" rel="noopener noreferrer">
                <span className={styles.arrow}>→</span>
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <form className={styles.form}>
          <div className={styles.row}>
            <div className={styles.group}>
              <label className={styles.label}>Name</label>
              <input className={styles.input} placeholder="Your name" />
            </div>
            <div className={styles.group}>
              <label className={styles.label}>Email</label>
              <input className={styles.input} placeholder="your@email.com" />
            </div>
          </div>
          <div className={styles.group}>
            <label className={styles.label}>Subject</label>
            <input className={styles.input} placeholder="Project inquiry, collab, internship..." />
          </div>
          <div className={styles.group}>
            <label className={styles.label}>Message</label>
            <textarea className={styles.input} rows={5} placeholder="Tell me about your idea or project..." />
          </div>
          <button type="submit" className="btn-fire">Send Message →</button>
        </form>
      </div>
    </div>
  )
}
