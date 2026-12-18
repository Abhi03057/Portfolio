import styles from './Projects.module.css'
import ProjectIcon from './ProjectIcons'
import { projects, type Project } from '@/lib/data'
import { metaFor, splitDesc } from '@/lib/projectMeta'

/** GitHub / Live buttons (shared by the folder cards and the project page) */
export function ProjectLinks({ p, fill }: { p: Project; fill?: boolean }) {
  const m = metaFor(p.title)
  const cls = `${styles.btn} ${fill ? styles.btnFill : ''}`
  return (
    <>
      {p.link && (
        <a className={cls} href={p.link} target="_blank" rel="noopener noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
      {m.live && (
        <a className={`${styles.btn} ${fill ? '' : styles.btnFill}`} href={m.live} target="_blank" rel="noopener noreferrer">
          Live <span aria-hidden="true">↗</span>
        </a>
      )}
    </>
  )
}

/** the full write-up of one project, shown on /projects/[slug] */
export default function ProjectDetail({ p }: { p: Project }) {
  const m = metaFor(p.title)
  const { built, features } = splitDesc(p.desc)
  return (
    <article className={styles.detail}>
      <header className={styles.dHead}>
        <div className={styles.dIcon}><ProjectIcon kind={m.icon} size={72} /></div>
        <div>
          <p className={styles.type}>{p.num} / {String(projects.length).padStart(2, '0')} · {m.type}</p>
          <h1 className={styles.dTitle}>{p.title}</h1>
          {m.line && <p className={styles.dLine}>{m.line}</p>}
          <div className={styles.dActions}><ProjectLinks p={p} fill /></div>
        </div>
      </header>

      <section className={styles.dSec}>
        <h2 className={styles.dLabel}>what i built</h2>
        <p className={styles.dText}>{built}</p>
      </section>

      {features.length > 0 && (
        <section className={styles.dSec}>
          <h2 className={styles.dLabel}>key features</h2>
          <ul className={styles.feat}>
            {features.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </section>
      )}

      {m.nums.length > 0 && (
        <section className={styles.dSec}>
          <h2 className={styles.dLabel}>by the numbers</h2>
          <ul className={styles.nums}>
            {m.nums.map((n) => (
              <li key={n.l} className={styles.numBox}>
                <span className={styles.numV}>{n.v}</span>
                <span className={styles.numL}>{n.l}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={styles.dSec}>
        <h2 className={styles.dLabel}>stack</h2>
        <div className={styles.chips}>
          {p.stack.map((s) => <span key={s} className="stk">{s}</span>)}
        </div>
      </section>
    </article>
  )
}
