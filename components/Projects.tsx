import styles from './Projects.module.css'

const projects = [
  {
    num: '01',
    title: 'DebateForge',
    desc: 'Full-stack AI debate platform where dual LLM agents argue user-defined topics in real-time. Dual-stage NLP pipeline detects logical fallacies and an AI judging system powers a dynamic leaderboard with persistent sessions.',
    stack: ['Next.js', 'FastAPI', 'LLaMA 3', 'Clerk OAuth', 'Web Speech API', 'Framer Motion'],
    link: 'https://github.com/Abhi03057/DebateForge',
  },
  {
    num: '02',
    title: 'Multimodal Emotion Analysis',
    desc: 'Emotion recognition system combining Transformer-based NLP (DistilBERT, RoBERTa) and CNN facial analysis (ResNet18, EfficientNet), achieving 70% accuracy with a confidence-based fusion mechanism for real-time inference.',
    stack: ['PyTorch', 'DistilBERT', 'RoBERTa', 'ResNet18', 'OpenCV'],
    link: 'https://github.com/Abhi03057/emotion-analyzer',
  },
  {
    num: '03',
    title: 'Invoice Processing SaaS',
    desc: 'Multi-tenant platform with async job queues (BullMQ) reducing processing time by 40%. Secure REST APIs with JWT auth and a React dashboard for real-time tracking and analytics.',
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'React'],
    link: 'https://github.com/Abhi03057/invoice-processing-saas',
  },
  {
    num: '04',
    title: 'Finley',
    desc: 'Crypto finance dashboard with real-time token data via CoinGecko API, Firebase authentication, and a live crypto news feed with category filtering.',
    stack: ['React', 'Firebase', 'CoinGecko API', 'News API'],
    link: 'https://github.com/Abhi03057/Finley',
  },
  {
    num: '05',
    title: 'Merakli',
    desc: 'eCommerce React app built during internship at Fusion Business Solutions — Firestore-backed dynamic rendering, category-wise listings, dynamic cart, and secure auth flows.',
    stack: ['React', 'Firebase', 'Firestore'],
    link: 'https://github.com/Abhi03057/Merakli',
  },
  {
    num: '06',
    title: 'Image Processor',
    desc: 'Desktop app for image editing with filters, crop/resize, edge detection, and OCR using Tesseract for text extraction from images.',
    stack: ['Python', 'OpenCV', 'Tesseract'],
    link: 'https://github.com/Abhi03057/Image-Processor',
  },
  {
    num: '07',
    title: 'ProjeX',
    desc: 'Project management and tracking platform to organize tasks, monitor progress, and improve team collaboration with real-time updates.',
    stack: ['React', 'Firebase'],
    link: 'https://github.com/Abhi03057/ProjeX',
  },
]

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="sec-header">
        <div className="sec-eyebrow">
          <span className="sec-num">03</span>
          <div className="sec-line" />
          <span className="sec-tag">Selected Work</span>
        </div>
        <h2 className="sec-title">Things I&apos;ve <span className="ac2">Built</span></h2>
      </div>

      <div className={styles.grid}>
        {projects.map((p) => (
          <div key={p.title} className={styles.card}>
            <div className={styles.glow} />
            <div className={styles.top}>
              <span className={styles.num}>{p.num}</span>
              <a href={p.link} target="_blank" rel="noopener" className={styles.arrow}>↗</a>
            </div>
            <h3 className={styles.title}>{p.title}</h3>
            <p className={styles.desc}>{p.desc}</p>
            <div className={styles.stack}>
              {p.stack.map(s => <span key={s} className="stk">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}