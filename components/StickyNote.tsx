'use client'
import { useState } from 'react'
import styles from './StickyNote.module.css'
import { playSound, unlock } from '@/lib/os'

const TODOS = [
  'fix one bug (create three more)',
  'chai. again.',
  'push to main. what could go wrong',
  'sleep (404 not found)',
  'get hired  <- important',
]

export default function StickyNote() {
  const [checked, setChecked] = useState<boolean[]>(TODOS.map(() => false))

  const toggle = (i: number) => {
    const next = checked.map((c, j) => (j === i ? !c : c))
    setChecked(next)
    playSound('click')
    if (next.every(Boolean)) unlock('todo')
  }

  return (
    <aside className={styles.note} aria-label="sticky note: todo list">
      <span className={styles.tape} aria-hidden="true" />
      <h3 className={styles.title}>todo:</h3>
      <ul className={styles.list}>
        {TODOS.map((t, i) => (
          <li key={t}>
            <label className={`${styles.row} ${checked[i] ? styles.done : ''}`}>
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => toggle(i)}
                className={styles.input}
              />
              <span className={styles.box} aria-hidden="true" />
              <span className={styles.text}>{t}</span>
            </label>
          </li>
        ))}
      </ul>
    </aside>
  )
}
