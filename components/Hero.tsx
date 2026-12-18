'use client'
import { useState } from 'react'
import Image from 'next/image'
import styles from './Hero.module.css'
import Counter from './Counter'
import DesktopIcons from './DesktopIcons'
import StickyNote from './StickyNote'
import Mascot from './Mascot'
import Tagline from './Tagline'
import { useOS } from '@/lib/os'
import { stats } from '@/lib/data'

/** stagger index consumed by the reveal animation in Hero.module.css */
const step = (n: number) => ({ '--i': n } as React.CSSProperties)

export default function Hero() {
  const { ready } = useOS()
  const [touched, setTouched] = useState(false)

  return (
    <section className={styles.hero} id="hero" data-desktop data-ready={ready}>
      <DesktopIcons />

      <div className={styles.inner}>
        {/* ── LEFT: words ── */}
        <div className={styles.left}>
          <p className={`${styles.prompt} ${styles.r}`} style={step(0)}>
            <span className={styles.user}>guest@abhyuday_os</span>
            <span className={styles.dim}>:</span>
            <span className={styles.path}>~</span>
            <span className={styles.dim}>$ </span>
            whoami
            <span className={styles.name}> → abhyuday singh panwar</span>
          </p>

          <h1 className={`${styles.h1} ${styles.r}`} style={step(1)}>
            <span className={styles.srOnly}>abhyuday singh panwar: </span>
            <span className={styles.ink}>i build</span>
            <span className={styles.amber}>full-stack</span>
            <span className={styles.ink}>+ ai stuff</span>
            <span className={styles.amber}>that mostly</span>
            <span className={styles.ink}>
              works<span className={styles.cursor} aria-hidden="true" />
            </span>
          </h1>

          <div className={styles.r} style={step(2)}>
            <Tagline />
          </div>

          <p className={`${styles.bio} ${styles.r}`} style={step(3)}>
            cse (ai &amp; ml) student at srmist, building{' '}
            <span className={styles.squig}>full-stack and ai-powered apps</span>, from react–firebase
            platforms to multimodal deep-learning systems that combine nlp and computer vision.
          </p>

          <ul className={`${styles.stats} ${styles.r}`} style={step(4)}>
            {stats.map((s) => (
              <li key={s.key} className={styles.stat}>
                <b className={styles.num}>
                  <Counter to={s.n} decimals={s.decimals} suffix={s.suffix} start={ready} />
                </b>
                <span className={styles.label}>{s.label.toLowerCase()}</span>
              </li>
            ))}
          </ul>

          <div className={`${styles.actions} ${styles.r}`} style={step(5)}>
            <a href="#projects" className="btn-fire">view my work</a>
            <a href="#contact" className="btn-ghost">get in touch</a>
            <span className={styles.status}>
              <span className={styles.statusDot} />
              available for hire
            </span>
          </div>
        </div>

        {/* ── RIGHT: the desk ── */}
        <div className={`${styles.stage} ${styles.r}`} style={step(2)}>
          <figure className={styles.window}>
            <figcaption className={styles.titlebar}>
              <span className={styles.lights} aria-hidden="true">
                <i className={styles.lRed} />
                <i className={styles.lAmber} />
                <i className={styles.lGreen} />
              </span>
              <span className={styles.fname}>me.jpeg</span>
            </figcaption>
            <Image
              src="/profile.jpeg"
              alt="Abhyuday Singh Panwar"
              width={380}
              height={480}
              className={styles.photo}
              priority
            />
          </figure>

          <div className={styles.noteSlot}>
            <StickyNote />
          </div>

          <div className={styles.mascotSlot}>
            <div className={`${styles.label} ${touched ? styles.labelGone : ''}`} aria-hidden="true">
              <span className={styles.labelText}>
                meet kadak!
                <small>poke or drag him</small>
              </span>
              <svg className={styles.arrow} viewBox="0 0 110 46">
                <path
                  d="M6 6 C 30 0, 70 6, 98 34"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M84 36 L99 36 L95 21"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <Mascot onTouched={() => setTouched(true)} />
          </div>
        </div>
      </div>
    </section>
  )
}
