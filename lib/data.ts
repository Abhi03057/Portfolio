/* ─────────────────────────────────────────────
   single source of truth for portfolio content.
   read by BOTH the page sections and the terminal.
   text fields may use **bold** markers (see components/Rich.tsx).
   ───────────────────────────────────────────── */

export const plain = (t: string) => t.replace(/\*\*/g, '')

export const profile = {
  name: 'Abhyuday Singh Panwar',
  degree: 'B.Tech Computer Science & Engineering (AI & ML)',
  school: 'SRMIST Chennai',
  years: '2023 – 2027',
  cgpa: 9.09,
  role: 'Full-Stack Developer · AI & ML Enthusiast',
  /** the one-line pitch. the hero animates the words "ship" and "think" (components/Tagline.tsx) */
  tagline: 'I build full-stack products that actually ship, and AI systems that actually think.',
  resume: '/AbhyudaySinghPanwarResume.pdf',
  chips: ['AI & ML', 'Full-Stack', 'Open Source', 'Deep Learning', 'Hackathons'],
  about: [
    "Hey — I'm **Abhyuday Singh Panwar**, a Computer Science & Engineering (AI & ML) student at **SRMIST Chennai** with a CGPA of 9.09. I'm focused on building full-stack and AI-powered applications.",
    'I build **full-stack products** that actually ship, and **AI systems** that actually think.',
    'I love working across the full stack — engineering **performant frontend experiences** and building **AI-powered backend systems** that solve real problems at scale.',
    "When I'm not shipping code, I'm exploring LLM integrations, competing in hackathons, or brewing a strong cup of chai at midnight.",
  ],
}

/* ── projects ── */
export type Project = {
  num: string
  title: string
  desc: string
  stack: string[]
  /** repo URL; optional so a project can be listed before its link is added (no button is shown without it) */
  link?: string
}

export const projects: Project[] = [
  {
    num: '01',
    title: 'DebateForge',
    desc: 'Full-stack AI debate platform where 4 distinct AI personas argue user-defined topics in real time, running entirely on local LLM inference via Ollama with zero paid API dependencies. Real-time fallacy detection (Straw Man, Ad Hominem, False Dichotomy), steelmanning of user arguments, and an AI judge that declares a winner with reasoning and powers a persistent cross-session leaderboard. 5 FastAPI endpoints behind a Next.js 16 / React 19 frontend with browser-native TTS.',
    stack: ['Next.js', 'FastAPI', 'Ollama (LLaMA 3)', 'Clerk OAuth', 'Web Speech API', 'Framer Motion'],
    link: 'https://github.com/Abhi03057/DebateForge',
  },
  {
    num: '02',
    title: 'Lumina',
    desc: 'Multimodal psychological screening system: a full-stack wellness platform fusing clinical questionnaires (PHQ-9 + GAD-7, 16 items) with real-time voice and facial emotion analysis into one AI-generated report. A Keras CNN (audio emotion) and DeepFace (facial emotion) process live 5-second chunks across a 4-question guided interview, a FastAPI backend with 4 endpoints coordinates scoring, inference and session aggregation, and Groq Llama 3.3 70B writes the insight report.',
    stack: ['Next.js', 'FastAPI', 'TensorFlow/Keras', 'DeepFace', 'OpenCV', 'Librosa', 'Groq API', 'Llama 3.3'],
    link: 'https://github.com/Abhi03057/Multimodal-Psychological-Screening-System',
  },
  {
    num: '03',
    title: 'Dossier',
    desc: 'Competitive intelligence tool: a full-stack platform that consolidates real-time news coverage, hiring activity and engineering footprint for any company across 3 data sources. Merges and deduplicates 2 parallel SerpAPI calls (Google Jobs + LinkedIn) to extract tech-stack hiring signals, and auto-discovers a company’s GitHub org to infer its stack and surface repos active in the last 90 days. 3 FastAPI endpoints plus Groq Llama 3.3 summaries feed a Next.js + Tailwind CSS frontend.',
    stack: ['Next.js', 'FastAPI', 'Tailwind CSS', 'NewsAPI', 'SerpAPI', 'GitHub API', 'Groq (Llama 3.3)'],
    link: 'https://github.com/Abhi03057/competitive-intel-tool',
  },
  {
    num: '04',
    title: 'Multimodal Emotion Analysis',
    desc: 'Emotion recognition system combining Transformer-based NLP (DistilBERT, RoBERTa) and CNN facial analysis (ResNet18, EfficientNet), achieving 70% accuracy with a confidence-based fusion mechanism for real-time inference.',
    stack: ['PyTorch', 'DistilBERT', 'RoBERTa', 'ResNet18', 'OpenCV'],
    link: 'https://github.com/Abhi03057/emotion-analyzer',
  },
  {
    num: '05',
    title: 'Invoice Processing SaaS',
    desc: 'Multi-tenant platform with async job queues (BullMQ) reducing processing time by 40%. Secure REST APIs with JWT auth and a React dashboard for real-time tracking and analytics.',
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'React'],
    link: 'https://github.com/Abhi03057/invoice-processing-saas',
  },
  {
    num: '06',
    title: 'Finley',
    desc: 'Crypto finance dashboard with real-time token data via CoinGecko API, Firebase authentication, and a live crypto news feed with category filtering.',
    stack: ['React', 'Firebase', 'CoinGecko API', 'News API'],
    link: 'https://github.com/Abhi03057/Finley',
  },
  {
    num: '07',
    title: 'Merakli',
    desc: 'eCommerce React app built during internship at Fusion Business Solutions — Firestore-backed dynamic rendering, category-wise listings, dynamic cart, and secure auth flows.',
    stack: ['React', 'Firebase', 'Firestore'],
    link: 'https://github.com/Abhi03057/Merakli',
  },
  {
    num: '08',
    title: 'Image Processor',
    desc: 'Desktop app for image editing with filters, crop/resize, edge detection, and OCR using Tesseract for text extraction from images.',
    stack: ['Python', 'OpenCV', 'Tesseract'],
    link: 'https://github.com/Abhi03057/Image-Processor',
  },
  {
    num: '09',
    title: 'ProjeX',
    desc: 'Project management and tracking platform to organize tasks, monitor progress, and improve team collaboration with real-time updates.',
    stack: ['React', 'Firebase'],
    link: 'https://github.com/Abhi03057/ProjeX',
  },
  {
    num: '10',
    title: 'F1 Fantasy Optimizer',
    desc: 'Unofficial toolkit that predicts F1 Fantasy points for every driver and constructor, then picks the best lineup under the budget cap. Collects historical results from Jolpica-F1 and FastF1, scores them with the 2026 F1 Fantasy rules, builds leakage-safe features, and trains LightGBM and ridge models that are checked against simple baselines with a walk-forward backtest over 68 race weekends. A PuLP/CBC optimiser chooses 5 drivers and 2 constructors, with the x2 Boost driver, from the predictions and user-supplied prices. Includes a live pipeline for upcoming weekends and a Streamlit app with a synthetic demo mode. Honest result: the models beat the baselines only modestly for drivers, and the lineups did not beat a simple season-average baseline.',
    stack: ['Python', 'LightGBM', 'PuLP (CBC)', 'Streamlit', 'FastF1', 'Jolpica-F1 API'],
  },
]

/* ── skills (as listed on the resume; no self-rated percentages) ── */
export type SkillGroup = { cat: string; skills: string[] }

export const skillGroups: SkillGroup[] = [
  { cat: 'Languages', skills: ['Python', 'C', 'C++', 'Java', 'JavaScript'] },
  { cat: 'Frontend', skills: ['React.js', 'Next.js', 'Framer Motion', 'HTML', 'CSS'] },
  { cat: 'Backend & APIs', skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'JWT Authentication'] },
  { cat: 'Databases & Systems', skills: ['PostgreSQL', 'Redis', 'Firebase', 'BullMQ (Queue Systems)'] },
  {
    cat: 'AI & ML',
    skills: ['PyTorch', 'Transformers (BERT, RoBERTa)', 'CNNs', 'LLM Integration (LLaMA 3, Ollama)', 'OpenCV'],
  },
  { cat: 'Tools & Platforms', skills: ['Git', 'GitHub', 'Clerk OAuth', 'Web Speech API'] },
]

/**
 * "used in" override for skills that no project or job mentions (the skills window normally computes this).
 * only used when nothing matches; a skill that isn't matched and isn't listed here gets the playful fallback.
 */
export const usedIn: Record<string, string> = {
  C: 'coursework · DSA / competitive programming',
  'C++': 'coursework · DSA / competitive programming',
  Java: 'coursework · DSA / competitive programming',
}

/* ── experience ── */
export type Job = {
  role: string
  company: string
  period: string
  focus: string
  bullets: string[]
}

export const experience: Job[] = [
  {
    role: 'Software Developer Intern',
    company: 'DHub Technologies LLC',
    period: 'April 2026 – June 2026',
    focus: 'Full Stack Development, Backend Systems, DevOps',
    bullets: [
      "Diagnosed and resolved bugs across the company's production web application and website, improving stability and eliminating recurring user-facing errors.",
      'Shipped new end-to-end features across the full stack, engineering and integrating **REST API endpoints** to fulfill frontend requirements and third-party service dependencies.',
      'Structured and optimized **PostgreSQL** schemas and queries, and containerized services with **Docker** to streamline local development and deployment workflows.',
      'Collaborated in code reviews, sprint planning, and Agile ceremonies as part of the core engineering team.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'Fusion Business Solutions Pvt. Ltd.',
    period: 'Jun 2025 – Jul 2025',
    focus: 'Frontend Development, Firebase, Full Stack',
    bullets: [
      'Architected and launched **Merakli**, a full-stack React + Firebase platform with secure authentication, real-time Firestore sync, and a fully responsive UI.',
      'Implemented a modular component architecture with **Firestore-backed dynamic rendering**, enabling scalable content management without requiring backend changes.',
      'Overhauled frontend performance through component-level code splitting and optimized Firestore query structuring, improving page load efficiency.',
    ],
  },
]

/* ── certificates ── */
/** `date` and `skills` are optional: the trophies window shows them only on certificates that have them */
export type Cert = { icon: string; issuer: string; title: string; sub: string; link: string; date?: string; skills?: string[] }

export const certs: Cert[] = [
  {
    icon: '⬡',
    issuer: 'Deloitte Australia',
    title: 'Technology Job Simulation',
    sub: 'Forage',
    link: 'https://drive.google.com/file/d/1Tx4pPwG1eIVBbl57RiLZaQNf9knDSlEX/view?usp=drive_link',
  },
  {
    icon: '◈',
    issuer: 'Govt. of India',
    title: 'Smart India Hackathon — Participation',
    sub: 'SIH',
    link: 'https://drive.google.com/file/d/10OmiKVQaoF9Sm_R1UTjM4hJlaZT0pG58/view?usp=drive_link',
  },
  {
    icon: '▲',
    issuer: 'Udemy',
    title: 'The Complete Python Bootcamp',
    sub: '100 Days of Code',
    link: 'https://drive.google.com/file/d/1zr2lFzTvwKREqEf0amza9eGOdTIW21qy/view?usp=drive_link',
  },
  {
    icon: '☁',
    issuer: 'Coursera',
    title: 'Introduction to Databases',
    sub: 'Meta / Coursera',
    link: 'https://drive.google.com/file/d/1C3uHlpFGPBtQga0qLhw8V7gw0kT3ZMAI/view?usp=drive_link',
  },
  {
    icon: '◉',
    issuer: 'NPTEL',
    title: 'Programming in Java',
    sub: 'IIT Kharagpur',
    link: 'https://drive.google.com/file/d/1EDLeBLZ2kT0DnlPfBrLo-w2AtiMcwAtE/view?usp=drive_link',
  },
]

/* ── contact ── */
export const contact = {
  email: 'panwarabhyuday@gmail.com',
  github: 'github.com/Abhi03057',
  linkedin: 'linkedin.com/in/abhyuday-panwar-9579b2289',
  phone: '+91 95214 34364',
  links: [
    { label: 'panwarabhyuday@gmail.com', href: 'mailto:panwarabhyuday@gmail.com' },
    { label: 'github.com/Abhi03057', href: 'https://github.com/Abhi03057' },
    { label: 'linkedin.com/in/abhyuday-panwar-9579b2289', href: 'https://linkedin.com/in/abhyuday-panwar-9579b2289' },
    { label: '+91 95214 34364', href: 'tel:+919521434364' },
  ],
}

/* ── headline numbers (derived, so they can't drift from the lists above) ── */
export const stats = [
  { key: 'cgpa', n: profile.cgpa, decimals: 2, suffix: '', label: 'CGPA' },
  { key: 'projects', n: projects.length, decimals: 0, suffix: '+', label: 'Projects' },
  { key: 'internships', n: experience.length, decimals: 0, suffix: '', label: 'Internships' },
  { key: 'certs', n: certs.length, decimals: 0, suffix: '', label: 'Certs' },
]
