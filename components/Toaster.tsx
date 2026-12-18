'use client'
import { useEffect, useState } from 'react'
import styles from './Toaster.module.css'
import { useOS } from '@/lib/os'

export default function Toaster() {
  const { toast } = useOS()
  const [shown, setShown] = useState(toast)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!toast) return
    setShown(toast)
    // mount closed, then open on the next frames so the slide-in actually transitions
    let r2 = 0
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setOpen(true))
    })
    const t = setTimeout(() => setOpen(false), 3600)
    return () => {
      cancelAnimationFrame(r1)
      cancelAnimationFrame(r2)
      clearTimeout(t)
    }
  }, [toast])

  if (!shown) return null

  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <div className={`${styles.toast} ${open ? styles.in : styles.out}`}>
        <div className={styles.title}>{shown.title}</div>
        <div className={styles.msg}>{shown.msg}</div>
      </div>
    </div>
  )
}
