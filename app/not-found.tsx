import Link from 'next/link'
import FilePage from '@/components/FilePage'
import styles from './not-found.module.css'

export default function NotFound() {
  return (
    <FilePage app="terminal" title="error.log" backHref="/" backLabel="the desktop">
      <div className={styles.box}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>file not found. kadak looked everywhere.</h1>
        <pre className={styles.log}>
{`$ open ./this-page
error: no such file or directory
hint: it was probably never written. or it was written at 3am and lost.`}
        </pre>
        <div className={styles.actions}>
          <Link href="/" className="btn-fire">back to the desktop</Link>
          <Link href="/#projects" className="btn-ghost">browse projects/</Link>
        </div>
      </div>
    </FilePage>
  )
}
