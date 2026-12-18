'use client'
import { useId, useState } from 'react'
import styles from './Skills.module.css'
import { MAIN_MIN_USES, SHELVES, SKILLS, UNUSED_LINE, type SkillInfo } from '@/lib/skillMatch'
import { setSkillFocus, useSkillFocus } from '@/lib/skillFocus'
import { playSound } from '@/lib/os'

/* ─────────────────────────────────────────────
   skills — an inventory. shelves = the categories in lib/data.ts, tiles = its skills.
   hover/focus: "used in …" (computed in lib/skillMatch.ts). click: highlight those projects.
   ───────────────────────────────────────────── */

type Sort = 'used' | 'az'

// one monogram colour per shelf: [background, letters]
const PALETTE: Array<[string, string]> = [
  ['#ffb000', '#1b1810'],
  ['#2f55c8', '#f6f1e4'],
  ['#39a853', '#0b1a10'],
  ['#d1301f', '#f6f1e4'],
  ['#7c5cd6', '#f6f1e4'],
  ['#d8cfb8', '#1b1810'],
]

function Monogram({ s }: { s: SkillInfo }) {
  const [bg, fg] = PALETTE[s.catIndex % PALETTE.length]
  const size = s.abbr.length <= 2 ? 15 : s.abbr.length === 3 ? 12 : 10
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="34" height="34" rx="8" fill={bg} />
      <path d="M4 12a8 8 0 0 1 8-8h14a8 8 0 0 1 8 8v1H4z" fill="#fff" opacity="0.14" />
      <rect x="2" y="2" width="34" height="34" rx="8" fill="none" stroke="#0b0b0c" strokeOpacity="0.45" strokeWidth="1.5" />
      <text
        x="19"
        y="19.5"
        textAnchor="middle"
        dominantBaseline="central"
        fill={fg}
        fontSize={size}
        fontWeight="800"
        style={{ fontFamily: 'var(--font-ui), monospace' }}
      >
        {s.abbr}
      </text>
    </svg>
  )
}

/** keep the tooltip inside the inventory box: nudge it sideways if it would spill out */
function placeTip(e: React.SyntheticEvent<HTMLElement>) {
  const cell = e.currentTarget.parentElement
  const tip = cell && cell.querySelector<HTMLElement>('[role="tooltip"]')
  const box = cell && cell.closest<HTMLElement>('[data-inv]')
  if (!tip || !box) return
  // it is display:none until shown, so lay it out invisibly just long enough to measure it
  tip.style.display = 'block'
  tip.style.visibility = 'hidden'
  tip.style.setProperty('--dx', '0px')
  const t = tip.getBoundingClientRect()
  const b = box.getBoundingClientRect()
  let dx = 0
  if (t.left < b.left + 6) dx = b.left + 6 - t.left
  else if (t.right > b.right - 6) dx = b.right - 6 - t.right
  tip.style.setProperty('--dx', dx + 'px')
  tip.style.display = ''
  tip.style.visibility = ''
}

export default function Skills() {
  const uid = useId()
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<Sort>('used')
  const focus = useSkillFocus()

  const query = q.trim().toLowerCase()
  const shelves = SHELVES.map((sh) => {
    const items = sh.items
      .filter((s) => !query || s.name.toLowerCase().indexOf(query) >= 0)
      .sort((a, b) =>
        sort === 'az' ? a.short.localeCompare(b.short) : b.uses.length - a.uses.length || a.order - b.order
      )
    return { ...sh, items }
  }).filter((sh) => sh.items.length > 0)
  const shown = shelves.reduce((n, sh) => n + sh.items.length, 0)

  const selected = focus ? SKILLS.filter((s) => s.name === focus.skill)[0] : undefined

  const pick = (s: SkillInfo) => {
    playSound('click')
    setSkillFocus(selected && selected.name === s.name ? null : { skill: s.name, projects: s.projectTitles })
  }
  const jump = () => {
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="section tinted">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">04</span>
          <div className="sec-line" />
          <span className="sec-tag">Skills &amp; Stack</span>
        </div>
        <h2 className="sec-title">My <span className="ac">Toolkit</span></h2>
      </div>

      <div className={styles.fm} data-inv>
        <div className={styles.bar}>
          <p className={styles.head} aria-live="polite">
            <b>inventory</b> — {query && shown !== SKILLS.length ? `${shown} of ${SKILLS.length}` : SKILLS.length} items
            <span className={styles.dim}> · sort:</span>
          </p>
          <div className={styles.sorts} role="group" aria-label="sort order">
            <button type="button" className={styles.sbtn} aria-pressed={sort === 'used'} onClick={() => { playSound('click'); setSort('used') }}>
              most used
            </button>
            <button type="button" className={styles.sbtn} aria-pressed={sort === 'az'} onClick={() => { playSound('click'); setSort('az') }}>
              A–Z
            </button>
          </div>
          <label className={styles.search}>
            <span className={styles.slab} aria-hidden="true">find:</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="type to filter…"
              aria-label="search skills"
              autoComplete="off"
              spellCheck={false}
            />
          </label>
        </div>

        {selected && (
          <div className={styles.sel} role="status">
            <span className={styles.selName}>▸ {selected.short}</span>
            {selected.uses.length === 0 ? (
              <span className={styles.selTxt}>{selected.note ? `used in ${selected.note}` : `${UNUSED_LINE}.`}</span>
            ) : (
              <span className={styles.selTxt}>
                used in {selected.uses.map((u) => u.name).join(', ')}
              </span>
            )}
            <span className={styles.selBtns}>
              {selected.projectTitles.length > 0 && (
                <button type="button" className={styles.link} onClick={jump}>
                  see {selected.projectTitles.length === 1 ? 'it' : `all ${selected.projectTitles.length}`} in projects/ ↑
                </button>
              )}
              <button type="button" className={styles.link} onClick={() => setSkillFocus(null)}>
                clear ✕
              </button>
            </span>
          </div>
        )}

        <div className={styles.body}>
          {shown === 0 && (
            <p className={styles.empty}>
              nothing in the inventory matches “{q}”. <span className={styles.dim}>(not listed = not claimed.)</span>
            </p>
          )}

          {shelves.map((sh) => (
            <section key={sh.cat} className={styles.shelf} aria-label={sh.cat}>
              <h3 className={styles.shelfHead}>
                <span>{sh.cat}</span>
                <span className={styles.shelfN}>{sh.items.length}</span>
              </h3>
              <ul className={styles.tiles}>
                {sh.items.map((s) => {
                  const tipId = `${uid}-${s.order}`
                  const on = !!selected && selected.name === s.name
                  return (
                    <li key={s.name} className={styles.cell}>
                      <button
                        type="button"
                        className={styles.tile}
                        aria-pressed={on}
                        aria-describedby={tipId}
                        onClick={() => pick(s)}
                        onMouseEnter={placeTip}
                        onFocus={placeTip}
                      >
                        <span className={styles.ico}><Monogram s={s} /></span>
                        <span className={styles.nm}>{s.short}</span>
                        {s.main && (
                          <>
                            <span className={styles.star} aria-hidden="true">★</span>
                            <span className={styles.sr}> (main skill)</span>
                          </>
                        )}
                      </button>
                      <span role="tooltip" id={tipId} className={styles.tip}>
                        <b className={styles.tipName}>{s.name}{s.main ? ' ★ main' : ''}</b>
                        {s.uses.length === 0 ? (
                          <span className={styles.tipTxt}>{s.note ? `used in: ${s.note}` : UNUSED_LINE}</span>
                        ) : (
                          <span className={styles.tipTxt}>used in: {s.uses.map((u) => u.name).join(', ')}</span>
                        )}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>

        <p className={styles.legend}>
          <span className={styles.legStar} aria-hidden="true">★</span> main = used in {MAIN_MIN_USES}+ projects or roles · click a tile to light up its projects
        </p>
      </div>
    </div>
  )
}
