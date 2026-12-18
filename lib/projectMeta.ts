/* ─────────────────────────────────────────────
   presentation-only extras for the projects/ window.
   lib/data.ts stays the single source of truth for what the projects ARE
   (title, desc, stack, link); this file only holds how the folder dresses them:
   an icon, a file "type", a playful one-liner, and numbers that already
   appear in each project's own description. Keyed by title.
   ───────────────────────────────────────────── */

export type IconKind =
  | 'debate'
  | 'lumina'
  | 'dossier'
  | 'emotion'
  | 'invoice'
  | 'finley'
  | 'shop'
  | 'image'
  | 'projex'
  | 'f1'
  | 'generic'
  | 'ghost'

export type ProjectMeta = {
  icon: IconKind
  type: string
  line: string
  /** numbers copied from the project's description in data.ts */
  nums: Array<{ v: string; l: string }>
  /** only set if a project has a live demo URL */
  live?: string
}

export const projectMeta: Record<string, ProjectMeta> = {
  DebateForge: {
    icon: 'debate',
    type: 'ai app',
    line: 'four ai personas, one topic, zero paid apis. nobody backs down.',
    nums: [
      { v: '4', l: 'ai personas' },
      { v: '5', l: 'api endpoints' },
      { v: '0', l: 'paid apis' },
    ],
  },
  Lumina: {
    icon: 'lumina',
    type: 'ai app',
    line: 'a mood check-in that listens, looks, and writes it all up.',
    nums: [
      { v: '16', l: 'questionnaire items' },
      { v: '5s', l: 'live analysis chunks' },
      { v: '4', l: 'api endpoints' },
    ],
  },
  Dossier: {
    icon: 'dossier',
    type: 'web app',
    line: 'type a company, get the receipts: news, hiring and repos.',
    nums: [
      { v: '3', l: 'data sources' },
      { v: '3', l: 'api endpoints' },
      { v: '90d', l: 'repo activity window' },
    ],
  },
  'Multimodal Emotion Analysis': {
    icon: 'emotion',
    type: 'ml model',
    line: 'reads the room from words and faces. the room is complicated.',
    nums: [{ v: '70%', l: 'accuracy' }],
  },
  'Invoice Processing SaaS': {
    icon: 'invoice',
    type: 'saas',
    line: 'invoices go in the queue, come out 40% faster.',
    nums: [{ v: '40%', l: 'faster processing' }],
  },
  Finley: {
    icon: 'finley',
    type: 'web app',
    line: 'live token prices and crypto news. watch the chart, not your feelings.',
    nums: [],
  },
  Merakli: {
    icon: 'shop',
    type: 'web app',
    line: 'a tiny online shop, built during an internship. cart-tested.',
    nums: [],
  },
  'Image Processor': {
    icon: 'image',
    type: 'desktop app',
    line: 'crop it, filter it, find the edges, then read the text off it.',
    nums: [],
  },
  ProjeX: {
    icon: 'projex',
    type: 'web app',
    line: 'tasks, progress and teammates, all on one board.',
    nums: [],
  },
  'F1 Fantasy Optimizer': {
    icon: 'f1',
    type: 'ml tool',
    line: 'predicts f1 fantasy points, then spends the budget. the season average is annoyingly hard to beat.',
    nums: [
      { v: '68', l: 'weekends backtested' },
      { v: '5+2', l: 'drivers + constructors picked' },
    ],
  },
}

const FALLBACK: ProjectMeta = { icon: 'generic', type: 'project', line: '', nums: [] }
export const metaFor = (title: string): ProjectMeta => projectMeta[title] || FALLBACK

/** the one the handwritten note points at */
export const BEST_PROJECT = 'DebateForge'

/** first sentence = "what I built", the rest = "key features" (nothing is added, only split) */
export function splitDesc(desc: string): { built: string; features: string[] } {
  const parts = desc
    .split(/\.\s+/)
    .map((s) => s.trim().replace(/\.$/, ''))
    .filter(Boolean)
  return {
    built: (parts[0] || desc) + '.',
    features: parts.slice(1).map((s) => s + '.'),
  }
}
