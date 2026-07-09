// ─── STATS ───────────────────────────────────────────────────────────────────

export const semesterGPA = [
  { sem: "Semester 1", period: "Mar 2024", gpa: 8.65 },
  { sem: "Semester 2", period: "Aug 2024", gpa: 8.27 },
  { sem: "Semester 3", period: "Dec 2024", gpa: 8.63 },
  { sem: "Semester 4", period: "Apr 2025", gpa: 8.43 },
  { sem: "Semester 5", period: "Nov 2025", gpa: 8.28 },
]

export const hackathonPrizes = [
  {
    rank: "1st",
    event: "HACKHIVE-2K25 Hackathon",
    host: "SNS College of Technology",
    date: "Aug 2025",
    project: "AI-powered WhatsApp automation agent",
  },
  {
    rank: "1st",
    event: "AR Education App Presentation",
    host: "Study World College",
    date: "Nov 2024",
    project: "Augmented Reality app for learning difficulties",
  },
  {
    rank: "2nd",
    event: "Smart Education Hackathon",
    host: "Karpagam College of Engineering",
    date: "Mar 2025",
    project: "AI-driven adaptive learning platform",
  },
  {
    rank: "2nd",
    event: "Mars Terraform Mission (National Space Day)",
    host: "SNS College of Engineering",
    date: "Aug 2024",
    project: "Simulation model for Mars terraforming strategy",
  },
  {
    rank: "3rd",
    event: "BizNXT Udhayam'25",
    host: "Kalaignar Karunanidhi Institute of Technology",
    date: "Mar 2025",
    project: "Tech startup pitch — AI workflow automation",
  },
]

// ─── PROJECTS ────────────────────────────────────────────────────────────────

export type Project = {
  id: string
  number: string
  title: string
  tagline: string
  status: string
  stack: string[]
  github?: string
  live?: string
  overview: string
  how: { step: string; detail: string }[]
  outcome: string
}

export const projects: Project[] = [
  {
    id: "workspace-portal",
    number: "01",
    title: "Enterprise Workspace Portal",
    tagline: "Internal ops portal replacing WhatsApp-based team workflows",
    status: "In Progress",
    stack: ["Next.js 14", "FastAPI", "MongoDB", "Beanie", "Docker", "JWT", "RBAC"],
    github: undefined,
    live: undefined,
    overview:
      "Sendiee's internal team of 15+ relied on WhatsApp for task assignments, attendance, and client updates. I designed and built a complete internal ops platform from scratch — role-based dashboards for admins and employees, calendar-based attendance tracking, workstream management, client/project tracking, and a real-time messaging module.",
    how: [
      {
        step: "Architecture",
        detail:
          "Designed a three-tier role system (Admin, Manager, Employee) with JWT-based auth and Beanie ODM on MongoDB. FastAPI handles all backend logic; Next.js 14 App Router powers the frontend with server-side rendering for dashboard data.",
      },
      {
        step: "Attendance System",
        detail:
          "Built a calendar component that tracks daily check-ins, marks absences, and generates monthly attendance reports. Admins can override entries. Data is stored per-employee with timestamps and status flags.",
      },
      {
        step: "Workstreams",
        detail:
          "Kanban-style task board with drag-and-drop. Tasks are assigned to employees, tied to client projects, and tracked through status stages. Managers get a consolidated view across all active workstreams.",
      },
      {
        step: "Deployment",
        detail:
          "Containerised with Docker Compose — FastAPI + MongoDB + Next.js as separate services. Nginx as reverse proxy. PM2 for process management on a single Ubuntu VPS.",
      },
    ],
    outcome:
      "Replacing informal WhatsApp workflows with a structured platform reduced missed tasks and gave leadership a real-time view of team activity for the first time.",
  },
  {
    id: "invoice-engine",
    number: "02",
    title: "Multi-Vendor Invoice Parsing Engine",
    tagline: "Pharmaceutical invoice PDFs → ERP-ready CSV in seconds",
    status: "Apr 2026",
    stack: ["Python", "Streamlit", "pdfplumber", "Supabase", "Docker", "Adapter Pattern"],
    github: "https://github.com/Codestormx-com/apex-pdf2csv",
    overview:
      "Balaji Pharma's accounts team manually re-entered data from 8 different vendor invoice formats into their ERP every day. I built a full-stack SaaS pipeline that ingests multi-page PDFs from any of those vendors and outputs a clean, unified 31-column CSV — instantly, with 100% financial precision.",
    how: [
      {
        step: "Adapter Pattern",
        detail:
          "Implemented a BaseExtractor abstract class with a standardised interface. Each of the 8 vendors (including Apex Laboratories as the 8th) has its own sub-extractor that handles its unique layout quirks. Adding a 9th vendor never touches core logic.",
      },
      {
        step: "Text Extraction",
        detail:
          "Used pdfplumber for text layer extraction. Built a token-joining algorithm to handle cases where vendor PDFs split product names or values across multiple text fragments — a common issue with pharmaceutical invoice layouts.",
      },
      {
        step: "Financial Precision",
        detail:
          "Each row validates: unit price × quantity − discount = line total. Free-quantity fields and trade discount parameters are parsed per vendor and reconciled against invoice totals before the CSV is written.",
      },
      {
        step: "Auth & Delivery",
        detail:
          "Supabase handles user auth (fixed a tricky implicit hash fragment bug — switched to explicit query params + verify_otp). Users log in, upload a PDF, and download the CSV. Rebranded UI to 'Balaji Pharma' via Streamlit theming.",
      },
    ],
    outcome:
      "Eliminated ~2 hours of daily manual data entry. Parses 130+ line items per document in under 4 seconds. Zero errors reported since deployment.",
  },
  {
    id: "vsl-landing",
    number: "03",
    title: "Dynamic VSL Landing Page",
    tagline: "Niche-aware B2C advertising platform with FastAPI backend",
    status: "May 2026",
    stack: ["Next.js 14", "FastAPI", "Python", "Vimeo API", "Nginx", "PM2"],
    github: "https://github.com/Codestormx-com/sendiee-vsl",
    live: undefined,
    overview:
      "Sendiee needed a Video Sales Letter landing page that would serve different content to different audience segments — creators, real estate agents, e-commerce sellers, and educators — all from the same URL. I built a system where the FastAPI backend reads a niche parameter from the query string and returns a fully customised page configuration.",
    how: [
      {
        step: "SSR Config System",
        detail:
          "Next.js 14 server components fetch the niche config from FastAPI at render time. Each niche returns a JSON object with headline copy, subheadline, testimonials, feature list, and CTA text. Zero client-side config fetching — everything is SSR for SEO and speed.",
      },
      {
        step: "Chat Demos",
        detail:
          "Built animated WhatsApp and Instagram chat demo components in React — messages animate in with typing indicators, mimicking real conversation flows. Each niche has its own demo script.",
      },
      {
        step: "Social Proof Marquee",
        detail:
          "Auto-scrolling logo marquee with a CSS-only infinite loop. Client logos are served from a static array in the FastAPI config response, making them swappable per niche without code changes.",
      },
      {
        step: "Deployment",
        detail:
          "Single Ubuntu VPS. Nginx reverse proxies both the Next.js app (PM2) and FastAPI (uvicorn). SSL via Let's Encrypt.",
      },
    ],
    outcome:
      "Delivered a single URL that serves 4 distinct landing experiences. Niche switching takes one query parameter change — zero redeploys needed for new audience segments.",
  },
  {
    id: "face-attendance",
    number: "04",
    title: "Facial Recognition Attendance",
    tagline: "98.5% accuracy · Siamese Network · Triplet Loss",
    status: "Aug 2025",
    stack: ["Python", "PyTorch", "OpenCV", "Flask", "Siamese Networks", "Triplet Loss"],
    github: "https://github.com/Vishal-GameDev/Smart-Attendance-System",
    live: undefined,
    overview:
      "A real-time attendance system that identifies registered individuals via webcam and logs attendance automatically. Built as a backend service with a Flask API, making it deployable as a standalone microservice for schools or offices.",
    how: [
      {
        step: "Model Architecture",
        detail:
          "Used a Siamese Network — two identical CNN branches sharing weights — trained with Triplet Loss (anchor, positive, negative). This approach works well with small custom datasets because the model learns face similarity rather than fixed class labels.",
      },
      {
        step: "Dataset & Training",
        detail:
          "Collected and labelled a localised custom dataset. Applied augmentation (rotation, brightness shifts, horizontal flip) to improve generalisation. Achieved 98.5% classification accuracy on the held-out test set.",
      },
      {
        step: "Real-Time Inference",
        detail:
          "OpenCV handles webcam capture and face detection. Each frame is passed through the model; the embedding is compared against registered user embeddings using cosine similarity. Recognition fires above a 0.85 threshold.",
      },
      {
        step: "Flask API",
        detail:
          "REST endpoints: /register (add a new face), /recognize (identify from frame), /attendance (log and retrieve records). Attendance logs are stored in a local SQLite database with timestamps.",
      },
    ],
    outcome:
      "Fully functional attendance system operating in real-time. Demonstrated at SNS College with live recognition across 20+ registered individuals.",
  },
  {
    id: "ar-education",
    number: "05",
    title: "AR Education App",
    tagline: "Interactive augmented reality for students with learning difficulties",
    status: "Aug – Dec 2024",
    stack: ["Unity", "C#", "ARFoundation", "AR Core", "AR Kit"],
    github: "https://github.com/Vishal-GameDev/AR-Education",
    live: undefined,
    overview:
      "A mobile AR application designed to make abstract concepts interactive for students who struggle with traditional learning materials. 3D models and animations are anchored to physical markers — students point their phone at a page and the content comes alive.",
    how: [
      {
        step: "AR Foundation Setup",
        detail:
          "Used Unity's ARFoundation layer over ARCore (Android) and ARKit (iOS) so the same codebase runs cross-platform. Image tracking is configured per subject — each physical marker maps to a 3D scene.",
      },
      {
        step: "3D Content",
        detail:
          "Modelled and rigged subject-specific 3D assets in Blender. Animated key processes (e.g. water cycle, cell division) as looping Unity animations triggered on marker detection.",
      },
      {
        step: "UX for Learning Difficulties",
        detail:
          "Large tap targets, high-contrast UI, minimal text on screen, and audio narration for each concept. Designed with input from educators working with students who have dyslexia and attention difficulties.",
      },
    ],
    outcome:
      "Awarded 1st Prize at Study World College AR Education Presentation (Nov 2024). Recognised at HACKHIVE-2K25 as a strong educational technology prototype.",
  },
]

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────

export type ExperienceItem = {
  period: string
  role: string
  company: string
  location: string
  active: boolean
  bullets: string[]
}

export const experience: ExperienceItem[] = [
  {
    period: "Mar 2026 — Present",
    role: "Software Engineer",
    company: "Sendiee",
    location: "Coimbatore, India",
    active: true,
    bullets: [
      "Architect and build Sendiee Hub — a full internal workspace portal replacing WhatsApp team workflows for 15+ people, with role-based dashboards, attendance tracking, and workstream management",
      "Outsourced as external engineer to Art Gharana (React + TypeScript + NestJS): resolved search bugs, class sorting, recordings modal sync, and CSV download tickets via Asana in daily agile sprints",
      "Built dynamic VSL landing page system where FastAPI backend serves niche-specific page configs (e-commerce, creators, real estate, education) — zero redeploy needed to switch audience segments",
      "Engineered multi-vendor invoice parsing engine for Balaji Pharma: 31-column ERP CSV output from unstructured PDFs, Adapter Pattern across 8 vendors, 100% financial precision",
    ],
  },
  {
    period: "Dec 2025 — Feb 2026",
    role: "AI Automation Intern",
    company: "Sendiee",
    location: "Coimbatore, India",
    active: false,
    bullets: [
      "Designed advanced prompt architectures for WhatsApp AI agent handling complex customer queries, edge cases, and conditional workflow routing",
      "Built n8n automation pipelines including a backend engine that dynamically generated PDFs and delivered them across messaging networks",
      "Prototyped early WhatsApp-based AI agents that became the foundation for Sendiee's automation product suite",
    ],
  },
  {
    period: "2023 — 2027",
    role: "B.E. Computer Science and Design",
    company: "SNS College of Engineering",
    location: "Coimbatore, India · CGPA: 8.45",
    active: false,
    bullets: [
      "Pursuing Bachelor of Engineering with focus on AI systems, full-stack development, and system design",
      "Active in hackathon circuit — 5 prizes across 5 competitions in 2024–2025",
      "Registration: 713323CD055",
    ],
  },
]

// ─── AWARDS / SKILLS / CERTS (unchanged) ─────────────────────────────────────

export interface Award {
  medal: string
  prize: string
  event: string
  institution: string
  date: string
  link?: string
}

export const awards: Award[] = [
  {
    medal: "🥇", prize: "1st Prize", event: "HACKHIVE-2K25 Hackathon",
    institution: "SNS College of Technology", date: "Aug 2025",
    link: "https://www.linkedin.com/posts/vishal-s-snsce_snsinstitutions-designthinking-snsdesignthinkers-activity-7367437805897048064--i57",
  },
  {
    medal: "🥇", prize: "1st Prize", event: "AR Education App Presentation",
    institution: "Study World College", date: "Nov 2024",
    link: "https://www.linkedin.com/posts/vishal-s-snsce_snsinstitutions-snsdesignthinkers-designthinking-activity-7265974509906599936-OgVT",
  },
  {
    medal: "🥈", prize: "2nd Prize", event: "Smart Education Hackathon",
    institution: "Karpagam College of Engineering", date: "Mar 2025",
    link: "https://www.linkedin.com/posts/vishal-s-snsce_snsinstitution-designthinkers-snsdesignthinking-activity-7307624557392105472-_aQb",
  },
  {
    medal: "🥈", prize: "2nd Prize", event: "Mars Terraform Mission (National Space Day)",
    institution: "SNS College of Engineering", date: "Aug 2024",
    link: "https://www.linkedin.com/posts/vishal-s-snsce_nationalspaceday-mars-marsterraforming-activity-7252105976353366017-9Cjo",
  },
  {
    medal: "🥉", prize: "3rd Prize", event: "BizNXT Udhayam'25",
    institution: "Kalaignar Karunanidhi Institute of Technology", date: "Mar 2025",
    link: "https://www.linkedin.com/posts/vishal-s-snsce_snsinstitution-designthinkers-snsdesignthinking-activity-7303300559040561152-e7jC",
  },
]

export interface Certification {
  name: string
  issuer: string
}

export const certifications: Certification[] = [
  { name: "EA Software Engineering Job Simulation", issuer: "Forage" },
  { name: "Microsoft Azure AI Fundamentals", issuer: "Microsoft" },
  { name: "Database Management Systems", issuer: "NPTEL" },
]

export interface SkillCategory {
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  { title: "Languages", skills: ["Python", "JavaScript", "TypeScript", "SQL", "HTML/CSS"] },
  { title: "AI & Automation", skills: ["OpenCV", "NumPy", "Pandas", "LangChain", "n8n", "Streamlit", "Prompt Engineering"] },
  { title: "Backend & Frameworks", skills: ["FastAPI", "NestJS", "Node.js", "Express", "React", "REST APIs"] },
  { title: "Infrastructure", skills: ["MongoDB", "PostgreSQL", "Docker", "Azure", "JWT/RBAC", "Git", "GitHub"] },
]

// ─── SKILL DETAILS (for popover) ─────────────────────────────────────────────

export type SkillDetail = {
  name: string
  level: 'Expert' | 'Advanced' | 'Intermediate'
  usedIn: string[]
  note: string
}

export const skillDetails: Record<string, SkillDetail> = {
  Python:       { name: 'Python',       level: 'Expert',       usedIn: ['InvoiceIQ Engine', 'Facial Recognition', 'VSL Backend'],          note: 'Primary language for all AI and automation work' },
  JavaScript:   { name: 'JavaScript',   level: 'Advanced',     usedIn: ['Sendiee Hub', 'Art Gharana'],                                      note: 'Used across frontend and Node.js backends' },
  TypeScript:   { name: 'TypeScript',   level: 'Advanced',     usedIn: ['Art Gharana', 'Sendiee Hub'],                                      note: 'Strict mode — all new projects typed' },
  SQL:          { name: 'SQL',          level: 'Intermediate', usedIn: ['Art Gharana'],                                                     note: 'Used with PostgreSQL via Prisma and raw queries' },
  FastAPI:      { name: 'FastAPI',      level: 'Advanced',     usedIn: ['Sendiee Hub', 'VSL Landing Page'],                                 note: 'Async API design with Pydantic validation' },
  'Next.js':    { name: 'Next.js',      level: 'Advanced',     usedIn: ['Sendiee Hub', 'VSL Landing Page'],                                 note: 'App Router, SSR, and static export' },
  React:        { name: 'React',        level: 'Advanced',     usedIn: ['Art Gharana', 'Sendiee Hub'],                                      note: 'Component architecture and state management' },
  NestJS:       { name: 'NestJS',       level: 'Intermediate', usedIn: ['Art Gharana'],                                                     note: 'Module-based backend for Art Gharana client' },
  'Node.js':    { name: 'Node.js',      level: 'Advanced',     usedIn: ['Sendiee Hub', 'Art Gharana'],                                      note: 'Used for server-side JS and tooling' },
  Express:      { name: 'Express',      level: 'Intermediate', usedIn: ['Art Gharana'],                                                     note: 'Lightweight API layer in legacy modules' },
  MongoDB:      { name: 'MongoDB',      level: 'Advanced',     usedIn: ['Sendiee Hub'],                                                     note: 'With Beanie ODM for async Pydantic models' },
  PostgreSQL:   { name: 'PostgreSQL',   level: 'Intermediate', usedIn: ['Art Gharana'],                                                     note: 'With both Prisma and Knex (legacy module)' },
  Docker:       { name: 'Docker',       level: 'Intermediate', usedIn: ['InvoiceIQ', 'Sendiee Hub'],                                        note: 'Docker Compose for multi-service local and VPS deploy' },
  Azure:        { name: 'Azure',        level: 'Intermediate', usedIn: ['Microsoft Azure AI Fundamentals cert'],                             note: 'Certified in Azure AI services and cloud fundamentals' },
  OpenCV:       { name: 'OpenCV',       level: 'Advanced',     usedIn: ['Facial Recognition Attendance'],                                   note: 'Real-time webcam capture and face detection pipeline' },
  NumPy:        { name: 'NumPy',        level: 'Advanced',     usedIn: ['Facial Recognition', 'InvoiceIQ'],                                 note: 'Array operations for ML preprocessing' },
  LangChain:    { name: 'LangChain',    level: 'Intermediate', usedIn: ['Sendiee AI Agents'],                                               note: 'Chain design for WhatsApp AI routing' },
  n8n:          { name: 'n8n',          level: 'Advanced',     usedIn: ['Sendiee Automation'],                                              note: 'Custom workflow automation and PDF delivery pipelines' },
  Streamlit:    { name: 'Streamlit',    level: 'Intermediate', usedIn: ['InvoiceIQ Engine'],                                                note: 'Rapid UI for internal data tools' },
  'Prompt Arch.': { name: 'Prompt Arch.', level: 'Advanced',  usedIn: ['Sendiee AI Agents'],                                               note: 'Designed conditional routing architectures for WhatsApp agents' },
  Git:          { name: 'Git',          level: 'Expert',       usedIn: ['All projects'],                                                    note: 'PR workflow, feature/fix branches, clean history management' },
  JWT:          { name: 'JWT',          level: 'Advanced',     usedIn: ['Sendiee Hub'],                                                     note: 'Stateless auth with refresh-token rotation' },
  RBAC:         { name: 'RBAC',         level: 'Advanced',     usedIn: ['Sendiee Hub'],                                                     note: 'Three-tier role system: Admin, Manager, Employee' },
}
