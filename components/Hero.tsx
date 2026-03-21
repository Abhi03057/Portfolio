import styles from './Hero.module.css'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.inner}>

        {/* LEFT — text content */}
        <div className={styles.left}>
          <div className={styles.eyebrow}>
            <span className={styles.badge}>// CSE (AI &amp; ML) · Full-Stack Developer</span>
            <div className={styles.hline} />
          </div>
          <h1 className={styles.h1}>
            ABHYUDAY<br />
            <span className={styles.o1}>SINGH</span><br />
            <span className={styles.o2}>PANWAR</span>
          </h1>
          <p className={styles.role}>Full-Stack Developer &nbsp;·&nbsp; AI &amp; ML Enthusiast</p>
          <p className={styles.desc}>
            CS undergrad at <span className={styles.hl}>SRMIST</span> · CGPA 9.03 · building{' '}
            <span className={styles.hl}>full-stack</span> and{' '}
            <span className={styles.hl}>AI-powered</span> apps — from scalable SaaS platforms
            to multimodal deep-learning systems.
          </p>
          <div className={styles.actions}>
            <a href="#projects" className="btn-fire">View My Work</a>
            <a href="#contact" className="btn-ghost">Get In Touch</a>
            <div className={styles.status}>
              <span className={styles.statusDot} />
              Available for hire
            </div>
          </div>
        </div>

        {/* RIGHT — profile photo */}
        <div className={styles.right}>
          <div className={styles.imgWrap}>
            <div className={styles.imgGlow} />
            <Image
              src="/profile.jpeg"
              alt="Abhyuday Singh Panwar"
              width={380}
              height={480}
              className={styles.img}
              priority
            />
            <div className={styles.imgBorder} />
            <div className={styles.imgTag}>Abhyuday Singh Panwar</div>
          </div>
        </div>

      </div>

      <div className={styles.scroll}>
        <div className={styles.scrollTrack} />
        SCROLL
      </div>
    </section>
  )
}