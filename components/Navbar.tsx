'use client'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        <span className={styles.logoDot} />
        ASP.DEV
      </div>
      <ul className={styles.links}>
        {['About', 'Experience', 'Projects', 'Skills', 'Certs', 'Contact'].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
      <a href="/AbhyudaySinghPanwarResume.pdf" target="_blank" rel="noopener" className={styles.resumeBtn}>
        Resume ↗
      </a>
    </nav>
  )
}