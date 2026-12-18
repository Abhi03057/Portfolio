import Link from 'next/link'
import type { ReactNode } from 'react'
import frame from './OsWindow.module.css'
import styles from './FilePage.module.css'
import Background from './Background'
import Navbar from './Navbar'
import Toaster from './Toaster'
import Dock from './Dock'
import Footer from './Footer'
import PageReady from './PageReady'
import type { AppId } from '@/lib/apps'

type PagerLink = { href: string; label: string }

type Props = {
  app: AppId
  /** text in the window title bar, e.g. "projects/debateforge" */
  title: string
  /** where "back" and the red close dot go, e.g. "/#projects" */
  backHref: string
  /** e.g. "projects/" */
  backLabel: string
  prev?: PagerLink
  next?: PagerLink
  children: ReactNode
}

/**
 * A full page that looks like one big open file in abhyuday_os:
 * menu bar on top, a large window in the middle, prev / next links, the dock at the bottom.
 * Used by /projects/[slug], /certs/[slug] and the 404 page. No boot screen here.
 */
export default function FilePage({ app, title, backHref, backLabel, prev, next, children }: Props) {
  return (
    <>
      <PageReady app={app} />
      <Background />
      <Navbar />
      <Toaster />
      <main className={styles.main}>
        <Link href={backHref} className={styles.back}>
          <span aria-hidden="true">←</span> back to {backLabel}
        </Link>

        <div className={`${frame.win} ${styles.win}`}>
          <div className={frame.bar}>
            <span className={frame.dots}>
              <Link
                href={backHref}
                className={`${frame.dot} ${frame.red} ${frame.dotBtn}`}
                aria-label={`close this file and go back to ${backLabel}`}
                title="close"
              />
              <i className={`${frame.dot} ${frame.amber}`} aria-hidden="true" />
              <i className={`${frame.dot} ${frame.green}`} aria-hidden="true" />
            </span>
            <span className={frame.title}>{title}</span>
          </div>
          <div className={styles.body}>{children}</div>
        </div>

        {(prev || next) && (
          <nav className={styles.pager} aria-label="more files">
            {prev ? (
              <Link href={prev.href} className={styles.pageLink} rel="prev">
                <span className={styles.pageDir}>
                  <span aria-hidden="true">←</span> prev
                </span>
                <span className={styles.pageName}>{prev.label}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={next.href} className={`${styles.pageLink} ${styles.pageNext}`} rel="next">
                <span className={styles.pageDir}>
                  next <span aria-hidden="true">→</span>
                </span>
                <span className={styles.pageName}>{next.label}</span>
              </Link>
            )}
          </nav>
        )}
      </main>
      <Footer />
      <Dock />
    </>
  )
}
