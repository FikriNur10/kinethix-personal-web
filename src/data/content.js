// Single source of truth for every piece of copy on the page. Facts come from
// the 2026 CV; components only render what is here, so updating the site means
// editing this file rather than hunting through JSX.
import kokitsCover from "../images/projectImages/kokits/kokits-1.png";
import visaluxCover from "../images/projectImages/Visalux/visalux-11.webp";
import vickyCover from "../images/projectImages/VickyArch/vicky1.webp";
import tbzCover from "../images/projectImages/tokoBuahRizal/tbz_1.webp";
import goGreenCover from "../images/projectImages/goGreen/ioWebDev.png";
import soaCover from "../images/projectImages/sliceOfArt/soa_cover.webp";
import taskfyCover from "../images/projectImages/taskfy/tasky_cover.png";
import sewalletCover from "../images/projectImages/sewallet/sewalletCover.png";
import marsCover from "../images/projectImages/100daysOnSpace/unityGame.webp";

export const profile = {
  name: "Fikri Nur Diega",
  role: "Forward Deployed Engineer — Technical Lead",
  location: "Tangerang, Indonesia",
  timezone: "GMT+7",
  status: "Open for freelance",
  statement:
    "I take products from business problem to production — requirements, system design, code, and the servers it runs on.",
  current: "Forward Deployed Engineer at Bangor Group Indonesia",
  email: "fikrinurdiega@gmail.com",
  // The CV PDF is published as-is (it includes a phone number) by the owner's choice.
  cvUrl: "/CV_Fikri_Nur_Diega_2026_EN.pdf",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fikrinurdiega" },
    { label: "GitHub", href: "https://github.com/FikriNur10" },
  ],
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "10+", label: "Production apps shipped" },
  { value: "1,900+", label: "Commits since 2023" },
  { value: "4", label: "Self-managed servers" },
  { value: "50+", label: "Repositories" },
];

export const marqueeWords = ["Full-Stack", "Infrastructure", "DevOps", "Technical Lead", "AI-Assisted Engineering"];

export const selectedWork = [
  {
    title: "HRIS & recruitment platform",
    context: "Bangor Group Indonesia",
    desc: "The HR team's platform for people data and hiring, plus a public careers API.",
    meta: [
      ["Role", "Main contributor — ~90% of commits"],
      ["Scale", "Used by dozens of HR staff"],
    ],
    panelTitle: "Modules",
    panel: ["Organization structure", "Employee records", "Manpower planning", "End-to-end recruitment", "Public careers API"],
  },
  {
    title: "Event ticketing & check-in",
    context: "Bangor Group Indonesia",
    desc: "Ticketing and registration for public events, from payment to scanner check-in.",
    meta: [
      ["Scope", "Ticketing · registration · QR check-in"],
      ["Scale", "Thousands of visitors"],
    ],
    panelTitle: "Flows",
    panel: ["Festival ticketing with payment gateway", "Sports-event registration with time slots", "QR e-tickets", "Scanner check-in"],
  },
  {
    title: "Executive analytics dashboard",
    context: "Bangor Group Indonesia",
    desc: "Outlet and customer-feedback data per outlet and region for management, designed contract-first.",
    meta: [
      ["Stack", "Go · PostgreSQL · React"],
      ["Approach", "Contract-first OpenAPI"],
    ],
    panelTitle: "Architecture",
    panel: ["One OpenAPI spec", "Generated API (Go)", "Generated client (React)", "PostgreSQL", "Per-outlet & regional views"],
  },
  {
    title: "Image fraud detection",
    context: "Bangor Group Indonesia",
    desc: "A service that scores campaign photos for fraud risk.",
    meta: [
      ["Stack", "Python · FastAPI · OpenCV"],
      ["Signals", "EXIF · pHash · near-duplicates · C2PA"],
    ],
    panelTitle: "Signals",
    panel: ["EXIF metadata", "Perceptual hashing", "Near-duplicate detection", "AI-generated image detection (C2PA)"],
  },
];

export const moreWork = [
  {
    title: "Platform migration",
    desc: "Replaced a no-code backend with an in-house API compatible with its SDK — the existing frontend ran unchanged — plus a data pipeline to PostgreSQL.",
    context: "Bangor Group",
    stack: "PostgreSQL",
  },
  {
    title: "Server audit pipeline",
    desc: "Read-only snapshots of Linux and Docker state, turned into an operational report by an AI agent.",
    context: "Bangor Group",
    stack: "Linux · Docker · AI agent",
  },
  {
    title: "E-commerce store & API",
    desc: "Catalog, cart, shipping-cost calculation, payment gateway and order management.",
    context: "Bangor Group",
    stack: "—",
  },
  {
    title: "Cooperative management system",
    desc: "Members, savings, loans, annual profit-share (SHU) calculation and PDF/Excel reports for an employee cooperative.",
    context: "Freelance",
    stack: "Laravel · Livewire · MySQL",
  },
  {
    title: "Procurement system",
    desc: "Purchase orders, goods receipt, proforma invoices with automatic tax, handover documents and generated PDF/Word files.",
    context: "Freelance",
    stack: "Laravel · Livewire",
  },
  {
    title: "NARA — AI work assistant",
    desc: "Telegram assistant that reads and updates project tasks through MCP with human approval, tracks attendance and sends daily reports.",
    context: "Personal",
    stack: "TypeScript · Anthropic API · MCP · Docker",
  },
];

export const archive = [
  { title: "Koperasi Indonesia Toray Synthetics (KOKITS)", type: "Web Development", cover: kokitsCover, href: "https://kokits.my.id/" },
  { title: "Visalux online shop", type: "Web Development", cover: visaluxCover, href: "https://visalux.fikrinurdev.my.id/" },
  { title: "Vicky Alward Hie — architect portfolio", type: "Web Development", cover: vickyCover, href: "https://vickyhiearchitect-demo.vercel.app/" },
  { title: "Toko Buah Rizal", type: "Web Development", cover: tbzCover, href: "https://github.com/FikriNur10/toko-buah-rizal" },
  { title: "Go Green Campaign", type: "Web Development", cover: goGreenCover, href: "https://fikrinur10.github.io/webdev-competition/" },
  { title: "Slice of Art", type: "Web Development", cover: soaCover, href: "https://github.com/FikriNur10/sliceofart-websitecrud" },
  { title: "TASKFY", type: "UI/UX Design", cover: taskfyCover, href: null },
  { title: "SEWALLET", type: "UI/UX Design", cover: sewalletCover, href: null },
  { title: "100 Days on Mars", type: "Games Development", cover: marsCover, href: null },
];

export const about = {
  headline: "I work where business problems meet production systems.",
  body:
    "I lead a small engineering team at a multi-brand F&B group and own delivery across product engineering and infrastructure — from scoping a request with HR or operations, to designing the database, writing the backend and frontend, and keeping it running on servers I manage.",
  principles: [
    { title: "Lead & deliver", text: "Turn business requests into technical plans, set coding standards, review code and mentor a team of three." },
    { title: "Own the infrastructure", text: "Four Linux servers, Docker, Nginx, CI/CD, backups and blue-green releases without downtime." },
    { title: "AI-assisted engineering", text: "Introduced a shared AI coding-agent setup — conventions, review rules and automation hooks — used across the team." },
  ],
};

export const experience = [
  { period: "Nov 2026 — Present", role: "Forward Deployed Engineer", org: "Bangor Group Indonesia", location: "Jakarta", current: true },
  { period: "Apr 2026 — Nov 2026", role: "Technical Lead & Web Developer", org: "Bangor Group Indonesia", location: "Jakarta" },
  { period: "Jul 2025 — Apr 2026", role: "Web Developer", org: "Bangor Group Indonesia", location: "Jakarta" },
  { period: "May 2023 — Present", role: "Freelance Software Engineer & Web Solutions Consultant", org: "Independent", location: "Remote" },
  { period: "Feb 2025 — Jul 2025", role: "Information Technology Associate", org: "Backslash Creative Nusantara · client PT Paul Buana Indonesia", location: "Tangerang Selatan" },
  { period: "Jun 2023 — Aug 2023", role: "Data Migration Analyst (project-based)", org: "PT Indonesia Toray Synthetics", location: "Tangerang" },
  { period: "Dec 2022 — May 2023", role: "Graphic Designer & Content Planner", org: "MGI Esports Media", location: "Jakarta" },
  { period: "Feb 2019 — Apr 2019", role: "Information System Staff Intern", org: "PT Indonesia Toray Synthetics", location: "Tangerang" },
];

export const education = {
  school: "SMK Bhakti Anindya — Computer and Network Engineering",
  detail: "Tangerang · 2017 — 2020",
};

export const certifications = [
  "Scrum Foundation Professional Certificate (SFPC) — CertiProf",
  "2nd Place, IT Support Competition — Tangerang Raya Kompeten, 2019",
];

export const stack = [
  { title: "Backend", items: "PHP (Laravel, Livewire, Filament) · Go (Gin) · TypeScript / Node.js (Fastify) · Python (FastAPI) · REST & contract-first OpenAPI" },
  { title: "Frontend", items: "React · Next.js · Inertia.js · TanStack Router / Query / Start · Tailwind CSS · shadcn/ui" },
  { title: "Data", items: "MySQL · PostgreSQL · Redis · SQLite · PocketBase · schema design · stored procedures · data migration" },
  { title: "Infrastructure & DevOps", items: "Linux / VPS · Docker & Compose · Nginx · blue-green deployment · GitHub Actions · backups · server auditing" },
  { title: "Integrations & AI", items: "Midtrans · Xendit · RajaOngkir · AWS S3 · Telegram Bot API · Anthropic API · MCP · Claude Code" },
  { title: "Testing", items: "PHPUnit · Pest · Vitest · Playwright · pytest" },
];
