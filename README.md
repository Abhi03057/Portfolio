# Abhyuday Singh Panwar — Portfolio

Personal portfolio built with **Next.js 14 + TypeScript**.

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run dev server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm start
```

---

## Project Structure

```
abhyuday-portfolio/
├── app/
│   ├── globals.css       # CSS variables, global styles
│   ├── layout.tsx        # Root layout + metadata
│   └── page.tsx          # Main page (assembles all sections)
├── components/
│   ├── Background.tsx    # Animated canvas (particles + embers + orbs)
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx      # Edit projects array here
│   ├── Skills.tsx        # Edit skill bars here
│   ├── Certificates.tsx  # Edit certs + links here
│   ├── Contact.tsx
│   └── Footer.tsx
└── public/
    └── resume.pdf        ← Drop your resume PDF here
```

---

## Customisation Tips

| What to change | Where |
|---|---|
| Projects list | `components/Projects.tsx` → `projects` array |
| Skill percentages | `components/Skills.tsx` → `skillGroups` array |
| Certificate links | `components/Certificates.tsx` → `certs` array |
| Contact links | `components/Contact.tsx` |
| Resume PDF | `public/resume.pdf` |
| Accent colours | `app/globals.css` → `:root` variables |

---

## Deployment

Easiest way: push to GitHub and connect to **Vercel** (free).

```bash
npm i -g vercel
vercel
```
