'use client'
import { useState } from 'react'
import styles from './DesktopIcons.module.css'
import { playSound, showToast, unlock } from '@/lib/os'

const PdfIcon = () => (
  <svg viewBox="0 0 48 56" aria-hidden="true">
    <path d="M6 2h26l10 10v40a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#f6f1e4" stroke="#1b1810" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M32 2v10h10" fill="#cfc7b2" stroke="#1b1810" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="4" y="28" width="30" height="13" rx="2" fill="#d1301f" stroke="#1b1810" strokeWidth="2" />
    <text x="19" y="38.3" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#f6f1e4" fontFamily="monospace">PDF</text>
    <path d="M12 18h16M12 22h10" stroke="#a39b86" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const FolderIcon = () => (
  <svg viewBox="0 0 56 48" aria-hidden="true">
    <path d="M4 8a3 3 0 0 1 3-3h14l5 6h23a3 3 0 0 1 3 3v26a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#e69a00" stroke="#1b1810" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M4 18h48v21a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#ffb000" stroke="#1b1810" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M26 24l2.2 4.4 4.8.7-3.5 3.4.8 4.8-4.3-2.3-4.3 2.3.8-4.8-3.5-3.4 4.8-.7z" fill="#ffe066" stroke="#1b1810" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
)

const MysteryIcon = () => (
  <svg viewBox="0 0 48 56" aria-hidden="true">
    <rect x="5" y="4" width="38" height="46" rx="4" fill="#1d3f9c" stroke="#1b1810" strokeWidth="2.5" />
    <path d="M5 14h38" stroke="#1b1810" strokeWidth="2.5" />
    <circle cx="11" cy="9" r="1.8" fill="#f6f1e4" />
    <circle cx="17" cy="9" r="1.8" fill="#f6f1e4" />
    <text x="24" y="42" textAnchor="middle" fontSize="28" fill="#ffe066" fontFamily="var(--font-permanent-marker), Impact, sans-serif">?</text>
  </svg>
)

export default function DesktopIcons() {
  const [shake, setShake] = useState(false)

  const openMystery = () => {
    playSound('click')
    setShake(true)
    setTimeout(() => setShake(false), 350)
    if (!unlock('mystery')) {
      showToast('???.exe', 'already opened. it is still empty. i checked twice.')
    }
  }

  return (
    <div className={styles.icons} role="list" aria-label="desktop icons">
      <a
        className={styles.icon}
        href="/AbhyudaySinghPanwarResume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        role="listitem"
        onClick={() => playSound('click')}
      >
        <PdfIcon />
        <span>resume.pdf</span>
      </a>

      <a className={styles.icon} href="#certs" role="listitem" onClick={() => playSound('click')}>
        <FolderIcon />
        <span>trophies/</span>
      </a>

      <button
        type="button"
        className={`${styles.icon} ${shake ? styles.shake : ''}`}
        role="listitem"
        onClick={openMystery}
      >
        <MysteryIcon />
        <span>???</span>
      </button>
    </div>
  )
}
