import type { ReactNode } from 'react'
import s from '@/components/Terminal.module.css'
import { prefillMail } from './mailDraft'
import { certs, contact, experience, plain, profile, projects, skillGroups } from './data'
import { kadakReact, unlock } from './os'
import { projectHref } from './routes'

/* ─────────────────────────────────────────────
   terminal command registry.
   all portfolio content comes from lib/data.ts.
   ───────────────────────────────────────────── */

export type Ctx = {
  print: (node: ReactNode) => void
  clear: () => void
  /** run `fn` after `ms` (cancelled automatically if the terminal unmounts) */
  later: (ms: number, fn: () => void) => void
  /** block input while a scripted sequence plays */
  setBusy: (busy: boolean) => void
  /** red panic flicker on the window */
  panic: (on: boolean) => void
}

export type Command = {
  name: string
  desc: string
  /** hidden commands are not listed in `help` and not tab-completed */
  hidden?: boolean
  run: (args: string[], rest: string, ctx: Ctx) => void
}

/* ── tiny render helpers ── */
const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className={s.link} href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)
const Dim = ({ children }: { children: ReactNode }) => <span className={s.dim}>{children}</span>
const Hl = ({ children }: { children: ReactNode }) => <span className={s.hl}>{children}</span>
const Title = ({ children }: { children: ReactNode }) => <div className={s.title}>{children}</div>

function istDate(): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(new Date())
  const get = (t: string) => parts.filter((p) => p.type === t)[0]?.value ?? ''
  return `${get('weekday')} ${get('month')} ${get('day')} ${get('year')} ${get('hour')}:${get('minute')}:${get('second')} IST`
}

function reducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function scrollToContact() {
  const el = document.getElementById('contact')
  if (el) el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' })
}

function openResume() {
  const a = document.createElement('a')
  a.href = profile.resume
  a.target = '_blank'
  a.rel = 'noopener noreferrer'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

/* ── public commands ── */
const PUBLIC: Command[] = [
  {
    name: 'help',
    desc: 'show this list',
    run: (_a, _r, ctx) => {
      ctx.print(
        <div>
          <Title>available commands</Title>
          {commandList().map((c) => (
            <div key={c.name} className={s.helpRow}>
              <span className={s.cmd}>{c.name}</span>
              <span>{c.desc}</span>
            </div>
          ))}
          <div className={s.gap}>
            <Dim>tab completes, up/down browses history. a few commands aren&apos;t listed. good luck.</Dim>
          </div>
        </div>
      )
    },
  },
  {
    name: 'about',
    desc: 'the short story',
    run: (_a, _r, ctx) => {
      ctx.print(
        <div>
          {profile.about.map((p) => (
            <p key={p} className={s.para}>
              {plain(p)}
            </p>
          ))}
        </div>
      )
    },
  },
  {
    name: 'whoami',
    desc: 'who is this',
    run: (_a, _r, ctx) => {
      ctx.print(
        <div>
          <div>
            <Hl>{profile.name.toLowerCase()}</Hl>
          </div>
          <div>
            {profile.degree.toLowerCase()} @ {profile.school.toLowerCase()} · {profile.years} · cgpa {profile.cgpa}
          </div>
          <div>{profile.role.toLowerCase()}. runs on chai.</div>
          <div className={s.gap}>
            <Dim>(you are guest@abhyuday_os. he is the employable one.)</Dim>
          </div>
        </div>
      )
    },
  },
  {
    name: 'projects',
    desc: 'things i built  (try: projects 1)',
    run: (args, _r, ctx) => {
      if (args.length) {
        const q = args.join(' ').toLowerCase()
        const idx = parseInt(q, 10)
        const p =
          !isNaN(idx) && String(idx) === q
            ? projects[idx - 1]
            : projects.filter((x) => x.title.toLowerCase().indexOf(q) >= 0)[0]
        if (!p) {
          ctx.print(<span className={s.err}>projects: no project matches &quot;{q}&quot;. try plain `projects`.</span>)
          return
        }
        ctx.print(
          <div>
            <Title>
              {p.num} · {p.title}
            </Title>
            <p className={s.para}>{p.desc}</p>
            <div>
              <Dim>stack:</Dim> {p.stack.join(' · ')}
            </div>
            {p.link && (
              <div>
                <Dim>code:</Dim> <A href={p.link}>{p.link.replace('https://', '')}</A>
              </div>
            )}
            <div className={s.gap}>
              <Dim>opening {projectHref(p)} ...</Dim>
            </div>
          </div>
        )
        ctx.setBusy(true)
        ctx.later(900, () => window.location.assign(projectHref(p)))
        return
      }
      ctx.print(
        <div>
          <Title>~/projects ({projects.length})</Title>
          {projects.map((p) => (
            <div key={p.num} className={s.listRow}>
              <Dim>{p.num}</Dim>
              <span>
                {p.link ? <A href={p.link}>{p.title}</A> : p.title}
                <br />
                <Dim>{p.stack.slice(0, 4).join(' · ')}</Dim>
              </span>
            </div>
          ))}
          <div className={s.gap}>
            <Dim>details: projects &lt;number or name&gt;</Dim>
          </div>
        </div>
      )
    },
  },
  {
    name: 'skills',
    desc: 'what i work with',
    run: (_a, _r, ctx) => {
      ctx.print(
        <div>
          {skillGroups.map((g) => (
            <div key={g.cat} className={s.gap}>
              <Title>{g.cat.toLowerCase()}</Title>
              <div className={s.skillList}>{g.skills.join(' · ')}</div>
            </div>
          ))}
        </div>
      )
    },
  },
  {
    name: 'experience',
    desc: 'where i have worked',
    run: (_a, _r, ctx) => {
      ctx.print(
        <div>
          {experience.map((j) => (
            <div key={j.role + j.company}>
              <Title>{j.role.toLowerCase()}</Title>
              <div>
                {j.company} <Dim>· {j.period}</Dim>
              </div>
              <div>
                <Dim>{j.focus}</Dim>
              </div>
              {j.bullets.map((b) => (
                <div key={b} className={s.bullet}>
                  <Dim>-</Dim>
                  <span>{plain(b)}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )
    },
  },
  {
    name: 'certs',
    desc: 'proof i did the homework',
    run: (_a, _r, ctx) => {
      ctx.print(
        <div>
          <Title>~/trophies ({certs.length})</Title>
          {certs.map((c, i) => (
            <div key={c.title} className={s.listRow}>
              <Dim>{String(i + 1).padStart(2, '0')}</Dim>
              <span>
                <A href={c.link}>{c.title}</A>
                <br />
                <Dim>
                  {c.issuer} · {c.sub}
                </Dim>
              </span>
            </div>
          ))}
        </div>
      )
    },
  },
  {
    name: 'resume',
    desc: 'open the resume (pdf)',
    run: (_a, _r, ctx) => {
      openResume()
      ctx.print(
        <span>
          opening resume.pdf in a new tab... <Dim>(blocked? </Dim>
          <A href={profile.resume}>click here</A>
          <Dim>)</Dim>
        </span>
      )
    },
  },
  {
    name: 'contact',
    desc: 'ways to reach me',
    run: (_a, _r, ctx) => {
      ctx.print(
        <div>
          <Title>contact</Title>
          {contact.links.map((l) => (
            <div key={l.label} className={s.listRow}>
              <Dim>→</Dim>
              <A href={l.href}>{l.label}</A>
            </div>
          ))}
          <div className={s.gap}>
            <Dim>or write to me in mail.app at the bottom of the page.</Dim>
          </div>
        </div>
      )
    },
  },
  {
    name: 'clear',
    desc: 'wipe the screen (ctrl+l too)',
    run: (_a, _r, ctx) => ctx.clear(),
  },
  {
    name: 'date',
    desc: 'what time is it (IST)',
    run: (_a, _r, ctx) => ctx.print(istDate()),
  },
  {
    name: 'echo',
    desc: 'say it back',
    run: (_a, rest, ctx) => {
      const t = rest.replace(/^(["'])(.*)\1$/, '$2')
      ctx.print(t === '' ? ' ' : t)
    },
  },
]

/* ── hidden easter eggs ── */
const CUP = `     ( (
      ) )
   .--------.
   | ^    ^ |]
   |   __   |]
    '------'`

const HIDDEN: Command[] = [
  {
    name: 'sudo',
    desc: '',
    hidden: true,
    run: (_a, _r, ctx) => {
      unlock('sudo')
      kadakReact('sudo')
      ctx.print(<span className={s.err}>nice try. this incident will be reported to kadak.</span>)
    },
  },
  {
    name: 'chai',
    desc: '',
    hidden: true,
    run: (_a, _r, ctx) => {
      unlock('chai')
      kadakReact('chai')
      ctx.print(
        <div>
          <pre className={s.pre}>{CUP}</pre>
          <div>
            <Hl>kadak:</Hl> &quot;CHAI?! where?! i&apos;m ready. i was born ready.&quot;
          </div>
        </div>
      )
    },
  },
  {
    name: 'rm',
    desc: '',
    hidden: true,
    run: (args, _r, ctx) => {
      const flags = args.filter((a) => a.charAt(0) === '-').join('').toLowerCase()
      const recursive = flags.indexOf('r') >= 0
      const wipesRoot = args.some((a) => a === '/' || a === '/*')
      if (!(recursive && wipesRoot)) {
        ctx.print(<span className={s.err}>rm: refusing to delete anything. i like my files.</span>)
        return
      }

      ctx.setBusy(true)
      ctx.panic(true)
      const steps: Array<[number, ReactNode]> = [
        [0, <span key="0">rm: you really typed that, huh.</span>],
        [450, <span key="1">removing /projects ......... <span className={s.ok}>done</span></span>],
        [350, <span key="2">removing /skills ........... <span className={s.ok}>done</span></span>],
        [350, <span key="3">removing /resume.pdf ....... <span className={s.ok}>done</span></span>],
        [350, <span key="4">removing /kadak ............ <span className={s.err}>kadak is staring at you</span></span>],
        [450, <span key="5" className={s.err}>!! kernel panic: abhyuday_os ran out of things to delete !!</span>],
      ]
      let at = 0
      steps.forEach(([gap, node]) => {
        at += gap
        ctx.later(at, () => ctx.print(node))
      })
      ctx.later(at + 1300, () => {
        ctx.panic(false)
        unlock('rmrf')
        ctx.print(
          <div>
            <Hl>jk.</Hl> nothing here is load-bearing. everything is restored from a backup of chai.
          </div>
        )
        ctx.setBusy(false)
      })
    },
  },
  {
    name: 'hire',
    desc: '',
    hidden: true,
    run: (args, _r, ctx) => {
      if (args.length && args[0].toLowerCase().indexOf('abhyuday') === 0) {
        unlock('hire')
        kadakReact('hire')
        ctx.print(
          <div>
            excellent taste. drafting your offer letter... <Dim>(salary field left blank, for you to fill generously)</Dim>
            <br />
            opening mail.app, subject pre-filled.
          </div>
        )
        prefillMail('hire this man')
        ctx.later(900, scrollToContact)
      } else {
        ctx.print(
          <span>
            hire who? i only know one person worth hiring here. <Dim>(his name is the first word of the title.)</Dim>
          </span>
        )
      }
    },
  },
]

/* ── lookup ── */
const ALL: Command[] = PUBLIC.concat(HIDDEN)

export function commandList(): Command[] {
  return PUBLIC
}

/** names offered to tab completion (hidden ones stay hidden) */
export function completionNames(): string[] {
  return PUBLIC.map((c) => c.name)
}

function distance(a: string, b: string): number {
  const dp: number[][] = []
  for (let i = 0; i <= a.length; i++) dp[i] = [i]
  for (let j = 1; j <= b.length; j++) dp[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)
      )
  return dp[a.length][b.length]
}

let lastError = -1
function unknown(cmd: string): ReactNode {
  const shown = cmd.length > 40 ? cmd.slice(0, 40) + '…' : cmd
  const lines = [
    `command not found: ${shown}. try 'help'. it's the only thing i guarantee.`,
    `${shown}: no such command. my developer ships features, not that one.`,
    `bash: ${shown}: not found. have you tried turning it off and on again?`,
    `${shown}? never heard of it. neither has stackoverflow.`,
    `error 404: '${shown}' not found. like sleep.`,
  ]
  let i = Math.floor(Math.random() * lines.length)
  if (i === lastError) i = (i + 1) % lines.length
  lastError = i
  const close = completionNames()
    .map((n) => ({ n, d: distance(cmd.toLowerCase(), n) }))
    .filter((x) => x.d <= 2)
    .sort((a, b) => a.d - b.d)[0]
  return (
    <div>
      <span className={s.err}>{lines[i]}</span>
      {close && (
        <div>
          <Dim>did you mean &apos;{close.n}&apos;?</Dim>
        </div>
      )}
    </div>
  )
}

export function runLine(line: string, ctx: Ctx) {
  const trimmed = line.trim()
  if (!trimmed) return
  const parts = trimmed.split(/\s+/)
  const name = parts[0].toLowerCase()
  const rest = trimmed.slice(parts[0].length).trim()
  const cmd = ALL.filter((c) => c.name === name)[0]
  if (!cmd) {
    ctx.print(unknown(parts[0]))
    return
  }
  cmd.run(parts.slice(1), rest, ctx)
}
