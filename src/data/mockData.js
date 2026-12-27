// =============================================================
//  MOCK DATA — edit this file to update your portfolio content
// =============================================================

// ─── Project images ──────────────────────────────────────────
import VietLearnMain      from '../assets/VietLearn/Main.png';
import cvFile             from '../assets/NamKhanhTranResume.pdf';
import transcriptFile     from '../assets/statement.pdf';
import VietLearnDash      from '../assets/VietLearn/Dashboard.png';
import VietLearnF1        from '../assets/VietLearn/Feature1.png';
import VietLearnF2        from '../assets/VietLearn/Feature2.png';
import VietLearnF3        from '../assets/VietLearn/Feature3.png';

import DoccatMain         from '../assets/Doccat/Main.png';
import DoccatDash         from '../assets/Doccat/Dashboard.png';
import DoccatF1           from '../assets/Doccat/Feature1.png';
import DoccatF2           from '../assets/Doccat/Feature2.png';
import DoccatF3           from '../assets/Doccat/Feature3.png';

import GamehubMain        from '../assets/Gamehub/Main.png';
import GamehubDash        from '../assets/Gamehub/Dashboard.png';
import GamehubF1          from '../assets/Gamehub/Feature1.png';
import GamehubF2          from '../assets/Gamehub/Feature2.png';
import GamehubF3          from '../assets/Gamehub/Feature3.png';

import AirBrbMain         from '../assets/AirBrb/Main.png';
import AirBrbDash         from '../assets/AirBrb/Dashboard.png';
import AirBrbF1           from '../assets/AirBrb/Feature1.png';
import AirBrbF2           from '../assets/AirBrb/Feature2.png';
import AirBrbF3           from '../assets/AirBrb/Feature3.png';

// ─── Personal / Hero ──────────────────────────────────────────
export const personalInfo = {
  name: "Nam Khanh Tran",
  tagline: "I build things that matter.",
  description:
    "Final-year Computer Science (AI major) student at UNSW and AI Researcher through UNSW Taste of Research. Full-stack software engineer and AWS Certified Solutions Architect. Actively seeking opportunities, so feel free to reach out!",
  location: "Sydney, Australia",

  // Roles that cycle in the hero section
  roles: ["AI Researcher", "Software Engineer", "AWS Certified Solutions Architect", "Cloud Engineer", "AI Engineer", "Full-Stack Developer"],

  // Hero stats row
  stats: [
    { value: "1+",  label: "Years Experience" },
    { value: "5+", label: "Projects Built"   },
    { value: "10+", label: "Technologies"     },
  ],

  // CTA links
  links: {
    github:   "https://github.com/Lolmantran",
    linkedin: "https://www.linkedin.com/in/kei-tran/",
    email:    "namkhanh.tran2310@gmail.com",
    cv:         cvFile,
    transcript: transcriptFile,
  },
};

// ─── Experience ───────────────────────────────────────────────
export const experiences = [
  {
    id: 5,
    title:       "AI Engineer (Research Scholarship)",
    company:     "UNSW Taste of Research",
    type:        "Research Scholarship",
    startDate:   "Dec 2026",
    endDate:     "Jun 2027",
    current:     true,
    description:
      "Building a **bidirectional defence-to-civilian translation layer** using **large language models (LLMs)**: aligning paired defence and civilian terminology, **fine-tuning and prompt-tuning** existing models, and evaluating **translation accuracy** and **contextual fidelity**.\nCollaborating with industry partner **Cyndr** on a **UNSW–Cyndr AI capability project funded by Defence Trailblazer**, contributing the translation layer to Cyndr's **ontology transformer** for interpreting user intent across military, research and industry domains.",
  },
  {
    id: 1,
    title:       "Software Engineer (Research Scholarship)",
    company:     "UNSW Taste of Research",
    type:        "Research Scholarship",
    startDate:   "Jun 2026",
    endDate:     "Nov 2026",
    current:     false,
    description:
      "Built a **deep learning image-transmission system in PyTorch** for satellite-to-ground object recognition: a **72k-parameter CNN encoder** maps images to radio signals and a fine-tuned **vision transformer (DeiT)** classifies 15 object types.\nAchieved **89.0% classification accuracy under heavy signal noise** vs **13.1%** for a standard JPEG + error-correction pipeline at equal bandwidth, while sending **50% less data** than a colour-image model; evaluated on **93k images** from the DOTA aerial dataset.\nExtended and refactored an existing PyTorch research codebase into a **modular framework**, adding **quantization-aware training**, channel simulation, **single-command benchmarking** of 4 methods, and an interactive **Gradio web app** for live demos.\nFirst-authored an **IEEE conference paper** (in preparation for IEEE GLOBECOM 2027) and a **poster abstract for AusCTW 2027**.",
  },
  {
    id: 2,
    title:       "Software Engineering Intern",
    company:     "FPT Software - Global Healthcare Facility",
    type:        "Full-time/Internship",
    startDate:   "Nov 2025",
    endDate:     "Apr 2026",
    current:     false,
    description:
      "## Queue Management System (QMS)\nBuilt a **QMS module from scratch** within a **5-year-old legacy microservice architecture** with a **team of 5**, working directly with a **Solution Architect** to design the module end-to-end. Currently **deployed in 2 hospitals in Malaysia**.\nDesigned the full patient flow covering **hospital registration**, **personal details collection**, and **symptom intake**. Implemented **drag-and-drop queue management** for doctors to organise patients into appropriate rooms and **monitor real-time patient location** across service rooms.\nDeveloped **RESTful APIs**, designed the **database schema**, and implemented **Node.js WebSockets** for real-time queue updates, **accelerating overall processing by 80%**. Also contributed to an **AI healthcare system** where **symptom input** assists doctors with diagnoses, plus **prescription templates** for respective diseases.\n## AI Clinical Documentation Platform\nCollaborated with a **team of 5** to build a **full-stack AI-powered clinical documentation platform** using **Next.js 15** and **TypeScript** with **HIPAA-aligned security** (**AES-256 encryption**, audit logging).\nImplemented **JWT** and **OAuth 2.0** (Google, Facebook, X/Twitter) with **role-based access control**. Engineered an end-to-end **AI ingestion pipeline**: clinical document upload → **AWS Textract OCR** → **RAG chunking/vectorization** → **LLM-generated answers** with citations, **improving AI agent accuracy by 50–70%**.\nAutomated identity document processing with **AWS Textract** for field extraction (name, DOB, document number, expiration). Integrated **AI agents** for symptom-based diagnosis, **clinical note extraction**, and **prescription templates**. Added **multi-language support** via **next-intl (i18n)** for international deployment.\nPractised **TDD**, achieving **95% code coverage** using **Jest** unit tests and **Playwright** E2E tests.",
  },
  {
    id: 3,
    title:       "Software Engineering Intern",
    company:     "Apus Web",
    type:        "Part-time/Internship",
    startDate:   "May 2024",
    endDate:     "Dec 2024",
    current:     false,
    description:
      "Built a **full-stack e-commerce application** in **React.js**, meeting company quality standards, covering **product listing**, **cart**, and **checkout flows**. Developed **RESTful APIs** with **Node.js** and **MongoDB**, handling **data modelling** and **CRUD operations** for the full product lifecycle. Enhanced **authentication security** on a live client project by implementing **JWT-based login**, receiving and incorporating direct client feedback. Gained hands-on experience with frontend fundamentals including **HTML**, **CSS**, and **Bootstrap** in a **production outsourcing environment**.",
  },
  {
    id: 4,
    title:       "Software Engineering Bootcamp Trainee",
    company:     "Samsung Innovation Campus",
    type:        "Bootcamp",
    startDate:   "Dec 2023",
    endDate:     "May 2024",
    current:     false,
    description:
    "Completed a 6-month bootcamp covering programming fundamentals, data structures & algorithms using C++ language, and basic system design.",
  },
];

// ─── Projects ─────────────────────────────────────────────────
export const projects = [
  {
    id:          5,
    number:      "01",
    category:    "AI APPLICATION - FINTECH",
    title:       "DARLA",
    subtitle:    "AI assistant for card-dispute intake",
    year:        "2026",
    description:
      "DARLA guides bank cardholders through Visa and Mastercard disputes. It reads the uploaded bank statement, asks follow-up questions, assesses receipts and photos with a vision LLM, and gives a bank reviewer a case summary with a recommendation and decision trace. It reached 89.1% correct case outcomes on 165 test conversations, with 100% precision on cases sent to reviewers, and captured 97% of required facts, vs 22% for a static bank dispute form. I built the LLM customer simulator and evaluation pipeline: a model plays cardholders across 96 scenarios and 7 personas against DARLA's real pipeline, with an LLM judge checking its behaviour. I also built the Next.js frontend and deployed the app on Render and Vercel.",
    tags: ["Next.js", "FastAPI", "Python", "Claude API", "LangWatch Scenario", "Docker", "Render", "Vercel"],
    link:  "https://darla-comp3110.vercel.app/",
    video: "https://drive.google.com/file/d/1tuLml26MdHUQ-7KFVAY39HsKGknRM7_x/preview",
  },
  {
    id:          1,
    number:      "02",
    category:    "FULL STACK WEB APPLICATION - EDUCATION",
    title:       "VietLearn",
    subtitle:    "Learning Vietnamese with AI",
    year:        "2025-2026",
    description: "Developed a full-stack AI Vietnamese learning platform with a Next.js 16 (App Router) frontend and NestJS backend, featuring spaced-repetition flashcards, multiple-choice quizzes, OpenAI-powered AI tutor chat, real-time Recharts dashboard with XP/streak gamification, and Google OAuth authentication via NextAuth v5 with server-side protected routing middleware",
    tags: ["Next.js", "Nest.js","Typescript", "PostgreSQL", "Docker", "Tailwind", "Prisma", "Vercel", "Railway", "OpenAI API"],
    link:  "https://vietlearn-frontend.vercel.app/",
    images: [VietLearnMain, VietLearnDash, VietLearnF1, VietLearnF2, VietLearnF3],
  },
  {
    id:          2,
    number:      "03",
    category:    "FULL STACK WEB APPLICATION - HEALTHCARE",
    title:       "Doc Cat Portal",
    subtitle:    "Healthcare service support doctors",
    year:        "2025-2026",
    description:
      "DocCat is a web platform built to help healthcare teams spend less time on paperwork and more time on patients. Instead of manually writing and organising clinical notes, doctors and staff can upload documents and let the AI automatically extract key information, answer questions based on the content, and generate summaries, all with source references so clinicians can trust the output.",
    tags: ["AWS", "Next.js", "Typescript", "FastAPI", "Python", "PostgreSQL", "OpenAI API", "Material UI"],
    link:  "https://doccat-portal.web.app/",
    images: [DoccatMain, DoccatDash, DoccatF1, DoccatF2, DoccatF3],
  },
  {
    id:          3,
    number:      "04",
    category:    "Frontend React",
    title:       "Gamehub",
    subtitle:    "Frontend React Game",
    year:        "2025",
    description:
      "GameHub is a collection of timeless games you grew up playing, reimagined in the browser with no downloads, no accounts, and no backend required. Every game runs entirely on the client side. A built-in score system tracks your wins across all games, so your progress persists between sessions.",
    tags: ["React", "Redux", "Tailwind", "React Router", "Javascript"],
    link:  "https://lolmantran.github.io/Frontend-Game/",
    images: [GamehubMain, GamehubDash, GamehubF1, GamehubF2, GamehubF3],
  },
  {
    id:          4,
    number:      "05",
    category:    "FULL STACK WEB APPLICATION- ECOMMERCE",
    title:       "AirBrb",
    subtitle:    "ECOMMERCE website connect host and customer for AirBnB",
    year:        "2025",
    description:
      "AirBrB is a simplified Airbnb-like property rental platform. It allows hosts to create, edit, publish, and manage property listings, and lets guests browse listings, make bookings, leave reviews, and filter by amenities, price, and ratings.",
    tags: ["React.js", "TypeScript", "Express.js", "MongoDB"],
    link:  "https://github.com/Lolmantran/airbrb",
    images: [AirBrbMain, AirBrbDash, AirBrbF1, AirBrbF2, AirBrbF3],
  },
];

// ─── Tech Stack (Tech Forge) ──────────────────────────────────
export const techCategories = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "C / C++", "Rust", "Assembly"],
  },
  {
    label: "Frontend & Frameworks",
    items: ["React", "Next.js", "Redux", "Material UI", "Tailwind", "Bootstrap"],
  },
  {
    label: "Backend & Infrastructure",
    items: ["NestJS", "ExpressJS", "Node.js", "FastAPI", "Java Spring", "AWS", "Docker"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    label: "Testing",
    items: ["Jest", "Playwright", "Vitest"],
  },
  {
    label: "AI & Automation",
    items: ["PyTorch", "TensorFlow", "NLP", "NumPy", "OpenCV", "Gradio", "MCP Server", "AI Agents", "Prompting", "Claude Code", "GitHub Copilot"],
  },
];

// ─── Contact ──────────────────────────────────────────────────
export const contactInfo = {
  heading:    "Get in Touch",
  subheading: "Open to new opportunities, collaborations, and interesting conversations.",
  location:   "Sydney, Australia",
  availability: "Available for part-time roles, freelance projects and internship",
};
