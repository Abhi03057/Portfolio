import { experience, plain, projects, skillGroups, usedIn } from './data'

/* ─────────────────────────────────────────────
   skills inventory logic. the skills themselves come ONLY from lib/data.ts (skillGroups).
   "used in" is COMPUTED: each skill is matched against every project's stack + description
   and every job's bullets. nothing is added to the skill list.
   ───────────────────────────────────────────── */

export type Use = { kind: 'project' | 'job'; name: string }

export type SkillInfo = {
  name: string // exactly as written in data.ts
  short: string // name without the "(…)" part, for the tile label
  abbr: string // monogram letters
  cat: string
  catIndex: number
  order: number // position in data.ts, used as a stable tiebreak
  uses: Use[] // everything it was found in, in data.ts order
  projectTitles: string[]
  /** the usedIn override from data.ts; only set when nothing matched (so it never competes with a computed match) */
  note: string | null
  /** how many projects/jobs name it directly (links don't count); drives the "main" star */
  strong: number
  main: boolean
}

/**
 * match terms per skill, when the skill's own name isn't what the projects write.
 * - plain terms are matched as whole words, case-insensitive, in a project's stack + description / a job's bullets
 * - "@link:x" matches a project's repo link (so Git / GitHub count the repos they live in)
 * - the Python / JavaScript / HTML families list frameworks that are, by definition, that language
 */
const ALIASES: Record<string, string[]> = {
  Python: ['python', 'fastapi', 'pytorch', 'tensorflow', 'keras', 'librosa', 'deepface'],
  JavaScript: ['javascript', 'react', 'next.js', 'node.js', 'express'],
  HTML: ['html', 'react', 'next.js'],
  CSS: ['css'],
  'React.js': ['react'],
  'Express.js': ['express'],
  'REST APIs': ['rest api'],
  'JWT Authentication': ['jwt'],
  Firebase: ['firebase', 'firestore'],
  'BullMQ (Queue Systems)': ['bullmq'],
  'Transformers (BERT, RoBERTa)': ['bert', 'distilbert', 'roberta', 'transformer'],
  CNNs: ['cnn'],
  'LLM Integration (LLaMA 3, Ollama)': ['llm', 'llama', 'ollama'],
  Git: ['@link:github.com'],
  GitHub: ['github', '@link:github.com'],
  'Clerk OAuth': ['clerk'],
  'Web Speech API': ['web speech'],
}

const ABBR: Record<string, string> = {
  Python: 'Py', C: 'C', 'C++': 'C++', Java: 'Ja', JavaScript: 'JS',
  'React.js': 'Re', 'Next.js': 'Nx', 'Framer Motion': 'Fm', HTML: 'H5', CSS: 'CSS',
  'Node.js': 'No', 'Express.js': 'Ex', FastAPI: 'Fa', 'REST APIs': 'API', 'JWT Authentication': 'JWT',
  PostgreSQL: 'Pg', Redis: 'Rd', Firebase: 'Fb', 'BullMQ (Queue Systems)': 'Bq',
  PyTorch: 'Pt', 'Transformers (BERT, RoBERTa)': 'Tf', CNNs: 'CNN', 'LLM Integration (LLaMA 3, Ollama)': 'LLM', OpenCV: 'Cv',
  Git: 'Git', GitHub: 'GH', 'Clerk OAuth': 'Ck', 'Web Speech API': 'Ws',
}

/** tile label: the name without its "(…)" part; a couple of long words get a shorter label (the tooltip keeps the full name) */
const SHORT: Record<string, string> = { 'JWT Authentication': 'JWT Auth' }
const shortName = (n: string) => SHORT[n] || n.replace(/\s*\(.*\)\s*$/, '').trim()

function abbrOf(name: string): string {
  if (ABBR[name]) return ABBR[name]
  const words = shortName(name).split(/[\s.\-/]+/).filter(Boolean)
  if (words.length > 1) return words.slice(0, 3).map((w) => w[0].toUpperCase()).join('')
  const w = words[0] || name
  return w.charAt(0).toUpperCase() + w.slice(1, 2).toLowerCase()
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** whole-word match that also understands names like "c++" and "next.js" */
const termRe = (t: string) => new RegExp('(^|[^a-z0-9+#])' + esc(t) + '($|[^a-z0-9+#])')

const companyShort = (c: string) => c.replace(/\s+(Pvt\.?\s*Ltd\.?|LLC|Inc\.?|Ltd\.?)$/i, '').trim()

type Item = { use: Use; text: string; link: string }
const items: Item[] = [
  ...projects.map((p) => ({
    use: { kind: 'project' as const, name: p.title },
    text: (p.stack.join(' · ') + ' \n ' + p.desc).toLowerCase(),
    link: (p.link || '').toLowerCase(),
  })),
  ...experience.map((j) => ({
    use: { kind: 'job' as const, name: `${companyShort(j.company)} (${/intern/i.test(j.role) ? 'intern' : 'work'})` },
    text: (j.role + ' \n ' + j.focus + ' \n ' + j.bullets.map(plain).join(' \n ')).toLowerCase(),
    link: '',
  })),
]

function matchSkill(name: string): { uses: Use[]; strong: number } {
  const terms = ALIASES[name] || [shortName(name).toLowerCase()]
  const textRes = terms.filter((t) => t.indexOf('@link:') !== 0).map(termRe)
  const linkTerms = terms.filter((t) => t.indexOf('@link:') === 0).map((t) => t.slice(6))
  const uses: Use[] = []
  let strong = 0
  items.forEach((it) => {
    const viaText = textRes.some((re) => re.test(it.text))
    const viaLink = !!it.link && linkTerms.some((t) => it.link.indexOf(t) >= 0)
    if (viaText) strong += 1
    if (viaText || viaLink) uses.push(it.use)
  })
  return { uses, strong }
}

/**
 * the amber "main" star = a skill named in MAIN_MIN_USES or more projects/jobs.
 * baseline skills (markup, styling, version control) show up in nearly everything, so how often
 * they appear says nothing about strength; they can still be in the inventory, just never starred.
 * (raise MAIN_MIN_USES to 4 for fewer stars.)
 */
export const MAIN_MIN_USES = 3
const BASELINE = ['HTML', 'CSS', 'Git', 'GitHub']

const all: SkillInfo[] = []
skillGroups.forEach((g, catIndex) =>
  g.skills.forEach((name) => {
    const m = matchSkill(name)
    all.push({
      name,
      short: shortName(name),
      abbr: abbrOf(name),
      cat: g.cat,
      catIndex,
      order: all.length,
      uses: m.uses,
      projectTitles: m.uses.filter((u) => u.kind === 'project').map((u) => u.name),
      note: m.uses.length === 0 && usedIn[name] ? usedIn[name] : null,
      strong: m.strong,
      main: false,
    })
  })
)

all.forEach((s) => {
  s.main = BASELINE.indexOf(s.name) < 0 && s.strong >= MAIN_MIN_USES
})

export const SKILLS = all

export const SHELVES = skillGroups.map((g, i) => ({
  cat: g.cat,
  catIndex: i,
  items: all.filter((s) => s.catIndex === i),
}))

/** the playful fallback for skills with no match in any project or job and no usedIn override in data.ts */
export const UNUSED_LINE = 'learned it, waiting for an excuse to use it'
