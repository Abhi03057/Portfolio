import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copy}>© 2026 ABHYUDAY SINGH PANWAR — SRMIST · CSE (AI &amp; ML)</span>
      <div className={styles.avail}>
        <span className={styles.dot} />
        AVAILABLE FOR HIRE
      </div>
    </footer>
  )
}
