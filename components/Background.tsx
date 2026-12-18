import styles from './Background.module.css'

/* calm desktop wallpaper: pure CSS, no JS, no animation loop */
export default function Background() {
  return <div className={styles.wallpaper} aria-hidden="true" />
}
