<div align="center">

<!-- Header Banner -->
<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=00ff88&height=200&section=header&text=Akshat_Dev&fontSize=60&fontColor=ffffff&fontAlignY=38&desc=Data%20Engineer%20Portfolio&descAlignY=58&descSize=20&animation=fadeIn" />

<br/>

<!-- Badges row 1 -->
[![Next.js](https://img.shields.io/badge/Next.js-14.2.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.167-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)

<!-- Badges row 2 -->
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Nodemailer](https://img.shields.io/badge/Nodemailer-6.9-22B573?style=for-the-badge&logo=gmail&logoColor=white)](https://nodemailer.com/)
[![reCAPTCHA](https://img.shields.io/badge/reCAPTCHA-v3-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://developers.google.com/recaptcha)
[![License](https://img.shields.io/badge/License-MIT-00ff88?style=for-the-badge)](LICENSE)

<br/>

```
██████╗  █████╗ ████████╗ █████╗     ███████╗███╗   ██╗ ██████╗
██╔══██╗██╔══██╗╚══██╔══╝██╔══██╗    ██╔════╝████╗  ██║██╔════╝
██║  ██║███████║   ██║   ███████║    █████╗  ██╔██╗ ██║██║  ███╗
██║  ██║██╔══██║   ██║   ██╔══██║    ██╔══╝  ██║╚██╗██║██║   ██║
██████╔╝██║  ██║   ██║   ██║  ██║    ███████╗██║ ╚████║╚██████╔╝
╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝    ╚══════╝╚═╝  ╚═══╝ ╚═════╝
```

**A cyberpunk-themed, data-engineering-flavoured personal portfolio**  
*Built like a data pipeline. Feels like a hacker workstation.*

[🚀 Live Demo](https://data-akshx-portfolio.vercel.app/) · [📧 Contact](mailto:dakshat75@gmail.com) · [🐛 Report Bug](mailto:dakshat75@gmail.com) · [✨ Request Feature](mailto:dakshat75@gmail.com)

</div>

---

## ⚡ Overview

```bash
$ whoami
> akshat_dev · data_engineer · pipeline_architect

$ cat about.txt
> 2+ years building production-grade ETL systems, distributed
> data pipelines, and real-time analytics infrastructure on
> Apache Spark and Databricks.
```

This isn't your average portfolio. Every design decision is intentional — the UI is themed like a **Databricks job run dashboard**, the homepage has a **live matrix particle system**, and the portfolio page is a **clickable ETL DAG** that walks visitors through my experience as if they're navigating a data pipeline.

---

## 🎬 Features

<table>
<tr>
<td width="50%">

### 🖥️ Homepage
- **Matrix particle system** (Three.js + R3F)
- **Lottie coder animation** with mouse parallax
- Live activity log with data pipeline events
- Stats grid (pipelines built, data processed, SLA)
- Desktop-only 3D — gracefully hidden on mobile

</td>
<td width="50%">

### 🔀 Portfolio — ETL DAG
- Interactive **Databricks-style DAG** canvas
- Zoom in/out + Alt+drag pan
- Node click → running → success animation
- Cubic bezier SVG connectors with arrowheads
- Progress bar tracking completed tasks

</td>
</tr>
<tr>
<td width="50%">

### 📚 Resources
- Notes grid: Spark, Hadoop, Hive, PySpark, Python, SQL
- **Coming soon** badges with pulsing indicator
- PDF modal viewer with download support
- Boilerplate-ready — just drop in the PDF path

</td>
<td width="50%">

### 📬 Contact
- **Nodemailer** SMTP email sending
- **Google reCAPTCHA v3** bot protection
- Real-time validation + loading/success/error states
- Terminal-styled form with monospace aesthetic

</td>
</tr>
</table>

---

## 🏗️ Architecture

```
portfolio2.0/
│
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Homepage (matrix bg + hero)
│   ├── portfolio/page.tsx        # ETL DAG pipeline page
│   ├── resources/page.tsx        # Notes & PDFs grid
│   ├── resume/page.tsx           # Resume viewer
│   ├── contact/page.tsx          # Contact form page
│   └── api/contact/route.ts      # Nodemailer + reCAPTCHA API
│
├── components/
│   ├── three/                    # 3D scene (desktop only)
│   │   ├── HackerScene.tsx       # Canvas + lighting + particles
│   │   ├── HackerCharacter.tsx   # Lottie animation overlay
│   │   └── MatrixParticles.tsx   # Falling green particles
│   │
│   ├── Pipeline/                 # ETL DAG components
│   │   ├── Pipeline.tsx          # Main DAG canvas + zoom/pan
│   │   ├── PipelineNode.tsx      # Individual task card
│   │   └── PipelineConnector.tsx # SVG bezier connectors
│   │
│   ├── Sidebar/                  # Navigation sidebar
│   ├── ThemeToggle/              # Dark ↔ Light theme
│   ├── contact/                  # Contact form + wrapper
│   ├── Sections/                 # About, Experience, Skills…
│   └── Modal/                    # Pipeline detail modals
│
├── public/
│   ├── coder.json                # Lottie animation
│   └── resources/                # PDF notes (add yours here)
│
└── .env.local                    # Environment variables
```

---

## 🧱 Tech Stack

```
┌─────────────────────────────────────────────────────────┐
│                      FRONTEND                           │
├─────────────────┬───────────────────────────────────────┤
│ Framework       │ Next.js 14 (App Router)               │
│ Language        │ TypeScript 5.5                        │
│ Styling         │ CSS Modules + CSS Custom Properties   │
│ Animation       │ Framer Motion 11                      │
│ 3D Engine       │ Three.js + React Three Fiber          │
│ Lottie          │ lottie-react                          │
│ Font            │ Fira Code (monospace)                 │
├─────────────────┼───────────────────────────────────────┤
│                      BACKEND                            │
├─────────────────┬───────────────────────────────────────┤
│ API Routes      │ Next.js App Router (route.ts)         │
│ Email           │ Nodemailer 6.9 (SMTP / Gmail)         │
│ Bot Protection  │ Google reCAPTCHA v3                   │
└─────────────────┴───────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

```bash
node >= 18.0.0
npm  >= 9.0.0
```

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/akshatdev/portfolio2.0.git
cd portfolio2.0

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.local.example .env.local
# → fill in your values (see section below)

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 🔐 Environment Variables

Create `.env.local` in the project root:

```bash
# ── SMTP (Gmail recommended) ──────────────────────────────
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx   # Gmail App Password (not your login password)
CONTACT_RECEIVER=your@gmail.com

# ── Google reCAPTCHA v3 ───────────────────────────────────
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_site_key
RECAPTCHA_SECRET_KEY=your_secret_key
```

> **Gmail App Password:** Account → Security → 2-Step Verification → App Passwords → Generate

> **reCAPTCHA keys:** [console.cloud.google.com](https://console.cloud.google.com) → APIs → reCAPTCHA Enterprise or [google.com/recaptcha/admin](https://www.google.com/recaptcha/admin)

---

## 🗂️ Portfolio DAG — How It Works

```
                    ┌─────────────┐
                    │  INGESTION  │  ← visitor enters name + email
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │    ABOUT    │  ← Bronze Layer
                    └──┬────┬──┬──┘
                       │    │  │
            ┌──────────▼┐ ┌─▼──┴─────┐ ┌─▼──────────┐
            │ EXPERIENCE│ │  SKILLS  │ │  EDUCATION │  ← Silver Layer
            └─────┬─────┘ └────┬─────┘ └─────┬──────┘
                  │            │              │
            ┌─────▼─────┐      │       ┌──────▼──────┐
            │  PROJECTS │◄─────┘       │ FREELANCING │  ← Gold Layer
            └───────────┘              └─────────────┘
```

Each node is a **clickable task card** — click it, watch it go `PENDING → RUNNING → SUCCESS`, then a modal opens with the section content.

---

## 🎨 Design System

```css
/* Dark Mode Tokens */
--bg-primary:           #0f1117
--accent-green:         #00ff88   /* hacker green */
--accent-green-secondary: #16c784
--text-primary:         #e5e7eb
--font-mono:            'Fira Code', monospace

/* Light Mode Tokens */
--bg-primary:           #f4f5f7
--accent-green:         #00994d   /* deeper green for contrast */
--text-primary:         #111827
```

Both modes are fully supported — every component uses CSS custom properties that automatically swap on `[data-theme="light"]`.

---

## 📦 Scripts

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 📁 Adding Resources (Notes/PDFs)

When your notes are ready, update the entry in `app/resources/page.tsx`:

```ts
// Before (coming soon)
{
  id:         "spark",
  pdf:        null,
  comingSoon: true,
}

// After (live)
{
  id:         "spark",
  pdf:        "/resources/spark.pdf",   // drop file in /public/resources/
  comingSoon: false,
}
```

No other code changes needed — the card automatically becomes clickable.

---

## 🤝 Contributing

Contributions, issues and feature requests are welcome!

```bash
# Fork → Clone → Branch → Commit → Push → PR
git checkout -b feature/your-feature
git commit -m "feat: add your feature"
git push origin feature/your-feature
```

---

## 📄 License

```
MIT License — free to use, modify, and distribute.
Attribution appreciated but not required.
```

---

<div align="center">

**Built with** `Apache Spark` **in mind, deployed on the** `web`

```bash
$ git log --oneline
a1b2c3d feat: ship it 🚀
```

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=00ff88&height=120&section=footer&animation=fadeIn" />

</div>