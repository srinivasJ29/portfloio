import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileBadge,
  GraduationCap,
  Layout,
  Mail,
  MapPin,
  Menu,
  Phone,
  Printer,
  Server,
  Sparkles,
  Trophy,
  Users,
  Wrench,
  X
} from 'lucide-react';
import ActivityDashboard, { StreakDashboard, ContributionGraphCard } from './ActivityDashboard';
import { ImageCarouselHeroDemo } from './components/ImageCarouselHeroDemo';
import ScrollMorphHero from './components/ui/scroll-morph-hero';
import { InteractiveGlobe } from './components/ui/interactive-globe';
import { SplineScene } from './components/ui/splite';

// --- PROFILE DATA (STRICTLY FROM RESUME) ---

const PROFILE = {
  name: "Srinivas J",
  firstName: "Srinivas",
  lastInitial: "J",
  initials: "SJ",
  phone: "+91 6380447569",
  phoneHref: "tel:+916380447569",
  email: "srinivasjeyakumar13@gmail.com",
  emailHref: "mailto:srinivasjeyakumar13@gmail.com",
  location: "Madurai, Tamil Nadu",
  linkedinUrl: "https://www.linkedin.com/in/sri-nivas-",
  linkedinLabel: "linkedin.com/in/sri-nivas-",
  githubUrl: "https://github.com/srinivasJ29",
  githubLabel: "github.com/srinivasJ29",
  githubUsername: "srinivasJ29",
  summary:
    "Computer Science Engineering student with hands-on experience building AI-integrated full-stack applications using React.js, Node.js, Express.js, MongoDB, and Python. Completed internships in software development and data analytics, with foundations in machine learning and Generative AI."
};

const SKILL_GROUPS = [
  { category: "Languages", icon: Code2, accent: "#A78BFA", items: ["Java", "Python (Basics)", "SQL"] },
  { category: "Frontend", icon: Layout, accent: "#38BDF8", items: ["HTML", "CSS"] },
  { category: "Backend", icon: Server, accent: "#F59E0B", items: ["Node.js", "Express.js", "REST APIs"] },
  { category: "Database", icon: Database, accent: "#34D399", items: ["MySQL", "MongoDB"] },
  { category: "AI & ML", icon: Cpu, accent: "#A78BFA", items: ["TensorFlow", "PyTorch", "OpenCV", "Prompt Engineering", "Generative AI"] },
  { category: "Tools", icon: Wrench, accent: "#F59E0B", items: ["GitHub", "VS Code"] }
];

const EDUCATION = [
  {
    degree: "B.E. Computer Science and Engineering",
    institution: "PSNA College of Engineering and Technology, Dindigul",
    period: "2023 – 2027",
    meta: "CGPA: 7.94 | Full-time",
    accent: "#A78BFA"
  },
  {
    degree: "Higher Secondary Education (State Board)",
    institution: "St. Joseph Matriculation Higher Secondary School, Madurai",
    period: "2023",
    meta: "Score: 82.8%",
    accent: "#F59E0B"
  }
];

const EXPERIENCES = [
  {
    role: "Software Developer Intern",
    company: "SSM Groups Private Limited",
    duration: "July 2026 – August 2026",
    details: [
      "Contributed to feature development, testing, and debugging while modernizing frontend and backend components.",
      "Collaborated through Git-based workflows and supported continuous process improvement."
    ],
    accent: "#8B5CF6"
  },
  {
    role: "Data Analytics Intern",
    company: "Osiz Technologies, Madurai",
    duration: "2025",
    details: [
      "Analyzed real-world business datasets using Python and MySQL; built BI reports and dashboards for data-driven decisions.",
      "Developed analysis pipelines using EDA, feature engineering, and visualization for stakeholder reporting.",
      "Collaborated within a cross-functional team following SDLC practices."
    ],
    accent: "#F59E0B"
  }
];

const PROJECTS = [
  {
    name: "EarthAI",
    subtitle: "CO₂ & NO₂ Forecasting System",
    category: "Environmental ML · Full-Stack",
    stack: ["Python", "TensorFlow", "PyTorch", "React.js", "Node.js", "REST APIs"],
    bullets: [
      "Developed an environmental forecasting platform using ML regression models trained on satellite and sensor datasets.",
      "Built a React dashboard with Node.js APIs for pollution monitoring and predictive analytics; optimized backend scalability, API response time, and visualization performance."
    ],
    github: PROFILE.githubUrl,
    image: "/images/earthai-cover.svg",
    routeLabel: "earthai://co2-no2-forecasting"
  },
  {
    name: "Hand Sign Recognition",
    subtitle: "Real-Time Gesture Recognition System",
    category: "Computer Vision · Deep Learning",
    stack: ["Python", "OpenCV", "TensorFlow", "Keras", "Flask", "JavaScript"],
    bullets: [
      "Developed a CNN-based real-time gesture recognition system using OpenCV and live webcam input.",
      "Deployed the model via a Flask REST API with an interactive JavaScript/HTML frontend; refined preprocessing and model tuning."
    ],
    github: PROFILE.githubUrl,
    image: "/images/handsign-cover.svg",
    routeLabel: "vision://hand-sign-recognition"
  },
  {
    name: "NatureKart",
    subtitle: "AI-Powered Organic E-Commerce Platform",
    category: "MERN Stack · AI",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "AI"],
    bullets: [
      "Built an organic marketplace with product browsing, cart, secure checkout, order tracking, wishlists, and AI-based health suggestions.",
      "Developed an admin dashboard for sales analytics, revenue trends, and product, order, and user management."
    ],
    github: PROFILE.githubUrl,
    image: "/images/naturekart-cover.svg",
    routeLabel: "naturekart://organic-marketplace"
  }
];

interface CertificateItem {
  name: string;
  issuer: string;
  badge?: string;
}

interface CertificateGroup {
  company: string;
  icon: typeof Sparkles;
  accent: string;
  items: CertificateItem[];
}

const CERTIFICATE_GROUPS: CertificateGroup[] = [
  {
    company: "Anthropic AI",
    icon: Sparkles,
    accent: "#A78BFA",
    items: [
      { name: "Introduction to Agent Skills", issuer: "Anthropic AI" },
      { name: "Model Context Protocol: Advanced Topics", issuer: "Anthropic AI" },
      { name: "Claude Code in Action", issuer: "Anthropic AI" }
    ]
  },
  {
    company: "NPTEL",
    icon: Award,
    accent: "#F59E0B",
    items: [
      { name: "Human Computer Interaction", issuer: "NPTEL", badge: "Gold" },
      { name: "Internet of Things", issuer: "NPTEL", badge: "Silver" },
      { name: "Social Network Analysis", issuer: "NPTEL" },
      { name: "Applied Accelerated Artificial Intelligence", issuer: "NPTEL" }
    ]
  },
  {
    company: "Google, Microsoft & MongoDB",
    icon: GraduationCap,
    accent: "#38BDF8",
    items: [
      { name: "Gemini Certified Student", issuer: "Google for Education" },
      { name: "Generative AI", issuer: "Microsoft" },
      { name: "MongoDB", issuer: "MongoDB Inc." }
    ]
  }
];

const ACHIEVEMENTS = [
  "Delivered four AI-integrated full-stack applications as a CSE undergraduate.",
  "Earned NPTEL Gold in Human Computer Interaction and Silver in Internet of Things.",
  "Participated in a hackathon, gaining experience in problem-solving, teamwork, ideation, and solution development."
];

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
];

// --- PRINTABLE RESUME ---

const buildPrintableResumeHtml = () => {
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${esc(PROFILE.name)} — Resume</title>
  <style>
    body { font-family: Georgia, "Times New Roman", serif; color: #111; max-width: 800px; margin: 28px auto; padding: 0 28px; line-height: 1.45; font-size: 13px; }
    h1 { text-align: center; letter-spacing: 1px; margin: 0 0 6px; font-size: 26px; }
    .contact { text-align: center; font-size: 12px; color: #333; margin-bottom: 16px; }
    .contact a { color: #111; text-decoration: none; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1.2px solid #222; padding-bottom: 2px; margin: 16px 0 8px; }
    .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    .bold { font-weight: 700; }
    .muted { color: #444; font-size: 12px; }
    ul { margin: 4px 0 10px 18px; padding: 0; }
    li { margin-bottom: 3px; }
    p { margin: 3px 0; }
    .item { margin-bottom: 10px; }
    .print-bar { text-align: right; margin-bottom: 12px; }
    .print-bar button { padding: 6px 14px; font-family: system-ui, sans-serif; font-size: 12px; font-weight: 600; cursor: pointer; background: #111; color: #fff; border: none; border-radius: 6px; }
    @media print { .print-bar { display: none; } body { margin: 0 auto; padding: 12px 18px; } }
  </style>
</head>
<body>
  <div class="print-bar"><button onclick="window.print()">Print / Save as PDF</button></div>
  <h1>${esc(PROFILE.name.toUpperCase())}</h1>
  <div class="contact">
    ${esc(PROFILE.phone)} &nbsp;|&nbsp; <a href="${PROFILE.emailHref}">${esc(PROFILE.email)}</a> &nbsp;|&nbsp; ${esc(PROFILE.location)}<br/>
    <a href="${PROFILE.linkedinUrl}">${esc(PROFILE.linkedinLabel)}</a> &nbsp;|&nbsp; <a href="${PROFILE.githubUrl}">${esc(PROFILE.githubLabel)}</a>
  </div>
  <h2>Professional Summary</h2>
  <p>${esc(PROFILE.summary)}</p>
  <h2>Skills</h2>
  ${SKILL_GROUPS.map(g => `<p><span class="bold">${esc(g.category)}:</span> ${esc(g.items.join(', '))}</p>`).join('')}
  <h2>Experience</h2>
  ${EXPERIENCES.map(exp => `
    <div class="item">
      <div class="row"><span class="bold">${esc(exp.role)} | ${esc(exp.company)}</span><span class="bold">${esc(exp.duration)}</span></div>
      <ul>${exp.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
    </div>
  `).join('')}
  <h2>Projects</h2>
  ${PROJECTS.map(p => `
    <div class="item">
      <p><span class="bold">${esc(p.name)} – ${esc(p.subtitle)}</span></p>
      <p class="muted">${esc(p.stack.join(', '))}</p>
      <ul>${p.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
    </div>
  `).join('')}
  <h2>Education</h2>
  ${EDUCATION.map(ed => `
    <div class="item">
      <div class="row"><span class="bold">${esc(ed.degree)}</span><span class="bold">${esc(ed.period)}</span></div>
      <div class="row"><span>${esc(ed.institution)}</span><span>${esc(ed.meta)}</span></div>
    </div>
  `).join('')}
  <h2>Certifications</h2>
  ${CERTIFICATE_GROUPS.map(g => `<p><span class="bold">${esc(g.company)}:</span> ${esc(g.items.map(i => i.badge ? `${i.name} (${i.badge})` : i.issuer !== g.company ? `${i.name} (${i.issuer})` : i.name).join('; '))}.</p>`).join('')}
  <h2>Achievements</h2>
  <ul>${ACHIEVEMENTS.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
</body>
</html>`;
};

const openPrintableResume = () => {
  const win = window.open('', '_blank', 'noopener,noreferrer');
  if (!win) return;
  win.document.open();
  win.document.write(buildPrintableResumeHtml());
  win.document.close();
  win.focus();
};

// --- ICONS ---

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-3.975-1.395-.09-.225-.48-1.395-.825-1.68-.285-.15-.69-.51-.015-.525.63-.015 1.08.585 1.23.825.72 1.215 1.875.87 2.325.66.075-.525.285-.87.51-1.065-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.3.255.57.735.57 1.485 0 1.065-.015 1.92-.015 2.19 0 .315.225.69.825.57C20.565 21.795 24 17.31 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 448 512" fill="currentColor" className={className}>
    <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
  </svg>
);

const MailIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

// --- SHARED UI PRIMITIVES ---

const FadeIn = ({ children, delay = 0, duration = 0.65, x = 0, y = 24, className = "" }: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, x, y }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const SectionHeader = ({ eyebrow, title, subtitle, align = "center" }: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) => (
  <div className={align === "center" ? "text-center max-w-2xl mx-auto mb-14" : "text-left max-w-2xl mb-12"}>
    <p className="eyebrow-label text-[#A78BFA] mb-3">— {eyebrow}</p>
    <h2 className="hero-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-4 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);

const AnimatedText = ({ text, className = "" }: { text: string; className?: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.35']
  });

  const words = text.split(' ');
  const totalChars = text.replace(/\s/g, '').length;

  let charIndexCounter = 0;
  const wordData = words.map((word) => {
    const startIdx = charIndexCounter;
    charIndexCounter += word.length;
    return { word, startIdx };
  });

  return (
    <p ref={ref} className={className}>
      {wordData.map(({ word, startIdx }, wordIndex) => (
        <span key={wordIndex} className="inline-block mr-[0.26em]">
          {word.split('').map((char, charIndex) => {
            const currentIdx = startIdx + charIndex;
            const start = currentIdx / totalChars;
            const end = Math.min(1, start + 1 / totalChars);
            return <AnimatedChar key={charIndex} char={char} progress={scrollYProgress} start={start} end={end} />;
          })}
        </span>
      ))}
    </p>
  );
};

const AnimatedChar = ({ char, progress, start, end }: { char: string; progress: any; start: number; end: number }) => {
  const opacity = useTransform(progress, [start, end], [0.28, 1]);
  return (
    <span className="relative inline-block">
      <span className="invisible">{char}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">{char}</motion.span>
    </span>
  );
};

const ScrollProgressRail = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#F59E0B] origin-left z-[100] pointer-events-none"
    />
  );
};

// --- FLOATING GLASS NAVBAR ---

const FloatingNavbar = ({ setActiveModal, onNavigate }: {
  setActiveModal: (v: string) => void;
  onNavigate: (view: 'home' | 'activity') => void;
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-4 sm:top-5 inset-x-0 z-50 px-4 sm:px-6 flex justify-center pointer-events-none">
      <nav
        className={`pointer-events-auto w-full max-w-5xl rounded-full border transition-all duration-300 flex items-center justify-between px-4 sm:px-5 py-2.5 ${
          scrolled
            ? 'bg-[#090B11]/85 backdrop-blur-xl border-white/[0.12] shadow-[0_16px_48px_-16px_rgba(0,0,0,0.9)]'
            : 'bg-[#090B11]/55 backdrop-blur-md border-white/[0.08]'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#F59E0B] p-[1px]">
            <span className="w-full h-full rounded-full bg-[#090B11] flex items-center justify-center font-display text-xs font-bold text-white">
              SJ
            </span>
          </span>
          <span className="font-display font-semibold text-sm tracking-tight text-white hidden sm:inline">
            Srinivas J
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map(item => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#9CA3AF] hover:text-white hover:bg-white/[0.05] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => onNavigate('activity')}
            className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#9CA3AF] hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
          >
            Activity
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveModal('resume')}
            className="px-4 py-1.5 rounded-full bg-[#F4F5F7] text-[#06070A] font-mono text-[11px] font-semibold uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
          >
            Resume
          </button>
          <button
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-full text-[#9CA3AF] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden absolute top-[62px] inset-x-4 rounded-3xl bg-[#0C0E14]/95 backdrop-blur-xl border border-white/[0.1] p-4 shadow-2xl flex flex-col gap-1"
          >
            {NAV_ITEMS.map(item => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-2xl text-sm font-medium text-[#E5E7EB] hover:bg-white/[0.05] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => { setMenuOpen(false); onNavigate('activity'); }}
              className="px-4 py-3 rounded-2xl text-sm font-medium text-left text-[#E5E7EB] hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              Activity Console
            </button>
            <button
              onClick={() => { setMenuOpen(false); setActiveModal('certificates'); }}
              className="px-4 py-3 rounded-2xl text-sm font-medium text-left text-[#A78BFA] hover:bg-[#8B5CF6]/10 transition-colors cursor-pointer"
            >
              Certifications (10)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

// --- CREDENTIALS MODAL ---

const CredentialsModal = ({ activeModal, setActiveModal }: {
  activeModal: string | null;
  setActiveModal: (v: string | null) => void;
}) => {
  const [viewResumePreview, setViewResumePreview] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<CertificateGroup | null>(null);

  const close = () => {
    setActiveModal(null);
    setViewResumePreview(false);
    setSelectedGroup(null);
  };

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const totalCerts = CERTIFICATE_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#0B0D14] rounded-3xl border border-white/[0.1] shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
          >
            {/* Header */}
            <div className="flex justify-between items-center gap-4 px-6 py-5 border-b border-white/[0.08] shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                {viewResumePreview && (
                  <button onClick={() => setViewResumePreview(false)} className="font-mono text-[11px] uppercase tracking-wider text-[#A78BFA] hover:text-white border border-[#8B5CF6]/40 rounded-full px-3 py-1 cursor-pointer transition-colors">
                    ← Back
                  </button>
                )}
                {!viewResumePreview && selectedGroup && (
                  <button onClick={() => setSelectedGroup(null)} className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B] hover:text-white border border-[#F59E0B]/40 rounded-full px-3 py-1 cursor-pointer transition-colors">
                    ← All
                  </button>
                )}
                <h2 className="font-display font-semibold text-lg sm:text-xl text-white truncate">
                  {viewResumePreview
                    ? `${PROFILE.name} — Resume`
                    : selectedGroup
                      ? selectedGroup.company
                      : activeModal === 'resume'
                        ? "Resume"
                        : `Certifications (${totalCerts})`}
                </h2>
              </div>
              <button onClick={close} aria-label="Close modal" className="p-2 bg-white/[0.04] hover:bg-white/[0.1] rounded-full transition-colors cursor-pointer shrink-0">
                <X className="w-5 h-5 text-[#E5E7EB]" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-8 overflow-y-auto flex-1">
              {viewResumePreview ? (
                <div className="bg-[#06070A] border border-white/[0.08] rounded-2xl p-6 sm:p-9 text-[#F4F5F7] flex flex-col gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-white/[0.08] pb-6">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{PROFILE.name}</h3>
                      <p className="text-xs sm:text-sm text-[#9CA3AF] mt-1.5 font-mono">
                        {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
                      </p>
                      <div className="flex flex-wrap gap-4 mt-2.5 font-mono text-xs">
                        <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="text-[#A78BFA] hover:text-white transition-colors">{PROFILE.linkedinLabel}</a>
                        <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="text-[#F59E0B] hover:text-white transition-colors">{PROFILE.githubLabel}</a>
                      </div>
                    </div>
                    <button
                      onClick={openPrintableResume}
                      className="px-4 py-2 bg-[#F4F5F7] text-[#06070A] rounded-full font-mono text-[11px] font-semibold uppercase tracking-wider hover:bg-white transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                    >
                      <Printer size={14} /> Print / Save PDF
                    </button>
                  </div>

                  <div>
                    <h4 className="eyebrow-label text-[#A78BFA] mb-2">Professional Summary</h4>
                    <p className="text-sm text-[#D1D5DB] leading-relaxed">{PROFILE.summary}</p>
                  </div>

                  <div>
                    <h4 className="eyebrow-label text-[#A78BFA] mb-3">Skills</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                      {SKILL_GROUPS.map(g => (
                        <p key={g.category} className="text-[#D1D5DB]">
                          <span className="font-semibold text-white">{g.category}:</span> {g.items.join(', ')}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="eyebrow-label text-[#A78BFA] mb-3">Experience</h4>
                    <div className="flex flex-col gap-4">
                      {EXPERIENCES.map(exp => (
                        <div key={exp.company} className="border-l-2 pl-4" style={{ borderColor: exp.accent }}>
                          <div className="flex flex-wrap justify-between gap-2">
                            <span className="font-semibold text-white">{exp.role} · {exp.company}</span>
                            <span className="font-mono text-[11px] text-[#9CA3AF]">{exp.duration}</span>
                          </div>
                          <ul className="list-disc ml-5 mt-2 space-y-1 text-sm text-[#D1D5DB]">
                            {exp.details.map((d, i) => <li key={i}>{d}</li>)}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="eyebrow-label text-[#A78BFA] mb-3">Projects</h4>
                    <div className="flex flex-col gap-4">
                      {PROJECTS.map(p => (
                        <div key={p.name}>
                          <p className="font-semibold text-white">{p.name} — {p.subtitle}</p>
                          <p className="font-mono text-[11px] text-[#F59E0B] mt-0.5">{p.stack.join(' · ')}</p>
                          <ul className="list-disc ml-5 mt-1.5 space-y-1 text-sm text-[#D1D5DB]">
                            {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="eyebrow-label text-[#A78BFA] mb-3">Education</h4>
                    <div className="flex flex-col gap-3">
                      {EDUCATION.map(ed => (
                        <div key={ed.degree} className="flex flex-wrap justify-between gap-2 text-sm">
                          <div>
                            <p className="font-semibold text-white">{ed.degree}</p>
                            <p className="text-[#9CA3AF]">{ed.institution}</p>
                          </div>
                          <div className="text-right font-mono text-xs">
                            <p className="text-white">{ed.period}</p>
                            <p className="text-[#F59E0B] mt-0.5">{ed.meta}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="eyebrow-label text-[#A78BFA] mb-2">Certifications</h4>
                    <div className="flex flex-col gap-1.5 text-sm text-[#D1D5DB]">
                      {CERTIFICATE_GROUPS.map(g => (
                        <p key={g.company}>
                          <span className="font-semibold text-white">{g.company}:</span>{' '}
                          {g.items.map(i => i.badge ? `${i.name} (${i.badge})` : i.issuer !== g.company ? `${i.name} (${i.issuer})` : i.name).join('; ')}.
                        </p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="eyebrow-label text-[#A78BFA] mb-2">Achievements</h4>
                    <ul className="list-disc ml-5 space-y-1 text-sm text-[#D1D5DB]">
                      {ACHIEVEMENTS.map((a, i) => <li key={i}>{a}</li>)}
                    </ul>
                  </div>
                </div>
              ) : activeModal === 'resume' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-4">
                  <button
                    onClick={() => setViewResumePreview(true)}
                    className="glass-panel glass-panel-hover rounded-2xl p-9 flex flex-col items-center justify-center text-center gap-5 cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center">
                      <ExternalLink className="w-7 h-7 text-[#A78BFA]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1.5">View Inline</h3>
                      <p className="text-sm text-[#9CA3AF]">Read the formatted resume directly in this modal</p>
                    </div>
                  </button>
                  <button
                    onClick={openPrintableResume}
                    className="glass-panel glass-panel-hover rounded-2xl p-9 flex flex-col items-center justify-center text-center gap-5 cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center">
                      <Download className="w-7 h-7 text-[#F59E0B]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1.5">Print / Save PDF</h3>
                      <p className="text-sm text-[#9CA3AF]">Open a clean print-ready document to export as PDF</p>
                    </div>
                  </button>
                </div>
              ) : selectedGroup ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedGroup.items.map((item, idx) => (
                    <div key={idx} className="glass-panel rounded-2xl p-6 flex flex-col gap-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                          <FileBadge className="w-5 h-5" style={{ color: selectedGroup.accent }} />
                        </div>
                        {item.badge && (
                          <span className={`font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                            item.badge === 'Gold'
                              ? 'border-[#EAB308]/40 bg-[#EAB308]/10 text-[#FDE047]'
                              : 'border-[#CBD5E1]/40 bg-[#CBD5E1]/10 text-[#E2E8F0]'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-semibold text-white leading-snug">{item.name}</h3>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF] mt-auto">{item.issuer}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {CERTIFICATE_GROUPS.map((group, idx) => {
                    const Icon = group.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => setSelectedGroup(group)}
                        className="glass-panel glass-panel-hover rounded-2xl p-7 text-left flex flex-col gap-6 cursor-pointer group"
                      >
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/[0.08]" style={{ backgroundColor: `${group.accent}18` }}>
                          <Icon className="w-6 h-6" style={{ color: group.accent }} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-1">{group.company}</h3>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                            {group.items.length} Certification{group.items.length !== 1 && 's'}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- HERO SECTION ---

const HeroSection = ({ setActiveModal, onNavigate, introVisible }: {
  setActiveModal: (v: string) => void;
  onNavigate: (view: 'home' | 'activity') => void;
  introVisible: boolean;
}) => {
  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-between overflow-x-clip architectural-grid">
      {/* Subtle ambient glow layers */}
      <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[#8B5CF6]/[0.11] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-80px] right-[-120px] w-[520px] h-[420px] rounded-full bg-[#F59E0B]/[0.07] blur-[130px] pointer-events-none" />

      {/* 3D Interactive Spline Robot (centered, subtle mask) */}
      {!introVisible && (
        <div
          className="absolute left-1/2 -translate-x-1/2 top-[54%] sm:top-[58%] md:top-auto md:bottom-[-75px] -translate-y-1/2 md:translate-y-0 z-10 w-[320px] sm:w-[440px] md:w-[540px] lg:w-[640px] h-[320px] sm:h-[440px] md:h-[540px] lg:h-[640px] flex items-center justify-center pointer-events-none md:pointer-events-auto opacity-85"
          style={{
            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 38%, rgba(0,0,0,0) 68%)',
            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 38%, rgba(0,0,0,0) 68%)'
          }}
        >
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      )}

      {/* Spacer for floating navbar */}
      <div className="h-24 shrink-0" />

      {/* Centered Display Copy */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-8 pointer-events-none -mt-12 md:-mt-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0C0E14]/80 border border-white/[0.1] backdrop-blur-md mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#D1D5DB]">
            {PROFILE.location} · B.E. CSE &apos;27
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="hero-heading font-bold tracking-[-0.04em] leading-[0.94] text-[clamp(3.2rem,10.5vw,8.8rem)] uppercase"
        >
          Hi, I&apos;m {PROFILE.firstName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="mt-5 max-w-xl text-sm sm:text-base md:text-lg text-[#9CA3AF] leading-relaxed"
        >
          Building <span className="text-[#F4F5F7] font-medium">AI-integrated full-stack</span> and{' '}
          <span className="text-[#F4F5F7] font-medium">machine learning</span> applications with React.js, Node.js, MongoDB, and Python.
        </motion.p>
      </div>

      {/* Bottom Action Bar */}
      <div className="relative z-20 max-w-6xl w-full mx-auto px-5 sm:px-8 pb-8 sm:pb-10 flex flex-col sm:flex-row items-center justify-between gap-5">
        <FadeIn delay={0.35} y={14} className="hidden sm:flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B7280]">
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#A78BFA]" /> Scroll to explore
        </FadeIn>

        <FadeIn delay={0.4} y={14} className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setActiveModal('resume')}
            className="px-6 py-3 rounded-full bg-[#F4F5F7] text-[#06070A] font-mono text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white hover:scale-[1.02] transition-all cursor-pointer shadow-[0_0_30px_rgba(244,245,247,0.16)]"
          >
            View Resume
          </button>
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-[#0C0E14]/80 border border-white/[0.14] text-white font-mono text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/10 backdrop-blur-md transition-all"
          >
            Projects
          </a>
          <button
            onClick={() => onNavigate('activity')}
            className="px-5 py-3 rounded-full bg-[#0C0E14]/70 border border-white/[0.1] text-[#D1D5DB] hover:text-white font-mono text-xs uppercase tracking-[0.14em] hover:border-[#F59E0B]/50 backdrop-blur-md transition-all cursor-pointer"
          >
            Activity
          </button>
          <button
            onClick={() => setActiveModal('certificates')}
            className="px-5 py-3 rounded-full bg-[#0C0E14]/70 border border-white/[0.1] text-[#D1D5DB] hover:text-white font-mono text-xs uppercase tracking-[0.14em] hover:border-white/30 backdrop-blur-md transition-all cursor-pointer"
          >
            Certs (10)
          </button>
        </FadeIn>
      </div>
    </section>
  );
};

// --- MARQUEE ---

const TextMarqueeSection = () => {
  const tags = [
    "Full-Stack Developer",
    "AI & Machine Learning",
    "React.js & Node.js",
    "TensorFlow & PyTorch",
    "Generative AI",
    "NPTEL Gold (HCI)",
    "Data Analytics"
  ];
  return (
    <div className="bg-[#090B11] border-y border-white/[0.06] py-5 overflow-hidden flex whitespace-nowrap relative z-20">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#06070A] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#06070A] to-transparent z-10 pointer-events-none" />
      <div className="flex animate-ticker w-max">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-10 pr-10 shrink-0">
            {tags.map((tag) => (
              <span key={tag} className="flex items-center gap-10 font-mono text-xs uppercase tracking-[0.22em] text-[#9CA3AF]">
                {tag}
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

// --- ABOUT SECTION ---

const AboutSection = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <section id="about" className="relative px-5 sm:px-8 py-28 max-w-6xl mx-auto z-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left: Editorial Identity Card */}
        <FadeIn x={-24} className="lg:col-span-5">
          <div className="glass-panel rounded-3xl p-7 sm:p-8 flex flex-col gap-7 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#8B5CF6]/15 blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A78BFA] px-3 py-1 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10">
                B.E. CSE · 2023–2027
              </span>
              <span className="font-mono text-[10px] text-[#6B7280]">ID / 01</span>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#8B5CF6] via-[#6366F1] to-[#F59E0B] p-[1.5px] shrink-0 shadow-[0_0_32px_rgba(139,92,246,0.28)]">
                <div className="w-full h-full rounded-[14px] bg-[#0B0D14] flex items-center justify-center">
                  <span className="font-display text-2xl font-bold text-white tracking-tight">{PROFILE.initials}</span>
                </div>
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-bold text-white tracking-tight">{PROFILE.name}</h3>
                <p className="text-xs text-[#9CA3AF] mt-1 flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#F59E0B] shrink-0" /> {PROFILE.location}
                </p>
                <p className="font-mono text-[11px] text-[#6B7280] mt-1">PSNACET, Dindigul</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/[0.07]">
              <div className="rounded-2xl bg-white/[0.025] border border-white/[0.06] p-4">
                <span className="font-display text-2xl font-bold text-white">7.94</span>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF] mt-1">CGPA · Full-time</p>
              </div>
              <div className="rounded-2xl bg-white/[0.025] border border-white/[0.06] p-4">
                <span className="font-display text-2xl font-bold text-white">2027</span>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF] mt-1">Expected Grad</p>
              </div>
            </div>

            <button
              onClick={copyEmail}
              className="w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#06070A] border border-white/[0.08] hover:border-[#8B5CF6]/40 text-xs font-mono text-[#D1D5DB] transition-colors cursor-pointer"
            >
              <span className="truncate">{PROFILE.email}</span>
              <span className="inline-flex items-center gap-1 text-[#A78BFA] shrink-0">
                {copiedEmail ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
              </span>
            </button>
          </div>
        </FadeIn>

        {/* Right: Narrative & Metrics */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <FadeIn y={16}>
            <p className="eyebrow-label text-[#A78BFA] mb-3">— About</p>
            <h2 className="hero-heading text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-3">
              Engineering AI-first web systems with clarity.
            </h2>
          </FadeIn>

          <div className="text-base sm:text-lg text-[#D1D5DB] leading-[1.75]">
            <AnimatedText text={PROFILE.summary} />
          </div>

          {/* Hairline Stats */}
          <FadeIn delay={0.15} className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-white/[0.08] py-7">
            {[
              { value: "04", label: "AI Full-Stack Apps" },
              { value: "02", label: "Internships" },
              { value: "10", label: "Certifications" },
              { value: "7.94", label: "B.E. CGPA" }
            ].map((stat) => (
              <div key={stat.label}>
                <span className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  {stat.value}
                </span>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF] mt-1.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </FadeIn>

          <FadeIn delay={0.22} className="flex flex-wrap gap-3">
            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-[#F4F5F7] text-[#06070A] font-mono text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white transition-colors"
            >
              Get in Touch
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-full border border-white/[0.12] text-[#E5E7EB] hover:border-white/30 hover:bg-white/[0.04] font-mono text-xs uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" /> GitHub <ArrowUpRight size={13} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-full border border-white/[0.12] text-[#E5E7EB] hover:border-white/30 hover:bg-white/[0.04] font-mono text-xs uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" /> LinkedIn <ArrowUpRight size={13} />
            </a>
          </FadeIn>
        </div>
      </div>

      {/* Integrated Globe Location Banner */}
      <FadeIn delay={0.2} className="mt-16 glass-panel rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
        <div className="absolute inset-y-0 right-0 w-96 bg-[radial-gradient(circle_at_right,rgba(139,92,246,0.14),transparent_70%)] pointer-events-none" />
        <div className="max-w-lg text-center md:text-left relative z-10">
          <p className="eyebrow-label text-[#F59E0B] mb-3">— Location</p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Based in {PROFILE.location}.
          </h3>
          <p className="text-sm sm:text-base text-[#9CA3AF] mt-3 leading-relaxed">
            Grounded in strong computer science fundamentals and practical internship experience, building scalable software and AI solutions ready for modern teams.
          </p>
        </div>
        <div className="shrink-0 relative z-10">
          <InteractiveGlobe />
        </div>
      </FadeIn>
    </section>
  );
};

// --- SKILLS & EDUCATION BENTO ---

const SkillsEducationSection = () => (
  <section id="skills" className="relative px-5 sm:px-8 py-24 border-t border-white/[0.06] z-20">
    <div className="max-w-6xl mx-auto flex flex-col gap-24">

      <div>
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills & Tooling"
          subtitle="Core languages, web frameworks, databases, and machine learning technologies from my coursework and projects."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = group.icon;
            return (
              <FadeIn key={group.category} delay={idx * 0.05} y={18}>
                <div className="h-full glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl border border-white/[0.08] flex items-center justify-center" style={{ backgroundColor: `${group.accent}18` }}>
                        <Icon className="w-5 h-5" style={{ color: group.accent }} />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white">{group.category}</h3>
                    </div>
                    <span className="font-mono text-[11px] text-[#6B7280]">
                      0{group.items.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map(skill => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg font-mono text-[11.5px] bg-[#06070A]/80 border border-white/[0.08] text-[#E5E7EB]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>

      <div>
        <SectionHeader eyebrow="Academics" title="Education" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EDUCATION.map((ed, idx) => (
            <FadeIn key={ed.degree} delay={idx * 0.08} y={18}>
              <div className="h-full glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-4">
                  <span
                    className="font-mono text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border"
                    style={{ color: ed.accent, borderColor: `${ed.accent}44`, backgroundColor: `${ed.accent}14` }}
                  >
                    {ed.period}
                  </span>
                  <GraduationCap className="w-5 h-5 text-[#6B7280] shrink-0" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white tracking-tight">{ed.degree}</h3>
                  <p className="text-sm text-[#9CA3AF] mt-2 leading-relaxed">{ed.institution}</p>
                </div>
                <div className="mt-auto pt-4 border-t border-white/[0.07] font-mono text-xs text-[#F4F5F7]">
                  {ed.meta}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

    </div>
  </section>
);

// --- EXPERIENCE TIMELINE ---

const ExperienceSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const lineHeight = useTransform(scrollYProgress, [0.15, 0.85], ["0%", "100%"]);

  return (
    <section id="experience" ref={containerRef} className="relative px-5 sm:px-8 py-24 border-t border-white/[0.06] z-20">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="Career"
          title="Experience"
          subtitle="Hands-on software engineering and data analytics internships."
        />

        <div className="relative pl-8 sm:pl-12">
          <div className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px bg-white/[0.08]" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[11px] sm:left-[15px] top-2 w-px bg-gradient-to-b from-[#8B5CF6] to-[#F59E0B] origin-top"
          />

          <div className="flex flex-col gap-8">
            {EXPERIENCES.map((exp, idx) => (
              <FadeIn key={exp.company} delay={idx * 0.1} y={20} className="relative">
                <span
                  className="absolute -left-8 sm:-left-12 top-7 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#06070A] border-2 flex items-center justify-center"
                  style={{ borderColor: exp.accent }}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: exp.accent }} />
                </span>

                <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[#9CA3AF] mt-1">{exp.company}</p>
                    </div>
                    <span
                      className="font-mono text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border self-start shrink-0"
                      style={{ color: exp.accent, borderColor: `${exp.accent}44`, backgroundColor: `${exp.accent}14` }}
                    >
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#D1D5DB] leading-relaxed">
                    {exp.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex gap-3 items-start">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: exp.accent }} />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- ACHIEVEMENTS BENTO ---

const AchievementsSection = () => (
  <section id="achievements" className="relative px-5 sm:px-8 py-24 border-t border-white/[0.06] z-20">
    <div className="max-w-6xl mx-auto">
      <SectionHeader
        eyebrow="Recognition"
        title="Achievements"
        subtitle="Academic distinctions, engineering milestones, and collaborative problem-solving."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* NPTEL Gold & Silver */}
        <FadeIn y={20}>
          <div className="h-full glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#EAB308]/12 border border-[#EAB308]/30 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-[#FDE047]" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#FDE047]">NPTEL Honors</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-3">
                Gold &amp; Silver Medals
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Earned NPTEL Gold in Human Computer Interaction and Silver in Internet of Things, alongside Social Network Analysis and Applied Accelerated AI.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/[0.07]">
              <div className="rounded-xl bg-[#EAB308]/[0.08] border border-[#EAB308]/25 p-3 text-center">
                <span className="font-display text-sm font-bold text-[#FDE047] block">Gold</span>
                <span className="font-mono text-[10px] text-[#D1D5DB]">HCI</span>
              </div>
              <div className="rounded-xl bg-[#CBD5E1]/[0.07] border border-[#CBD5E1]/25 p-3 text-center">
                <span className="font-display text-sm font-bold text-[#E2E8F0] block">Silver</span>
                <span className="font-mono text-[10px] text-[#D1D5DB]">IoT</span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Four AI Applications */}
        <FadeIn delay={0.08} y={20}>
          <div className="h-full glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-[#C4B5FD]" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#C4B5FD]">Milestone</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-3">
                4 AI Full-Stack Apps
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Delivered four AI-integrated full-stack applications as a CSE undergraduate spanning forecasting, computer vision, and intelligent commerce.
              </p>
            </div>
            <div className="pt-4 border-t border-white/[0.07] flex items-baseline justify-between">
              <span className="font-display text-4xl font-bold text-white">04</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#9CA3AF]">Shipped Builds</span>
            </div>
          </div>
        </FadeIn>

        {/* Hackathon */}
        <FadeIn delay={0.16} y={20}>
          <div className="h-full glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#FCD34D]" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#FCD34D]">Teamwork</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-3">
                Hackathon Participant
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Participated in a hackathon, gaining experience in problem-solving, teamwork, ideation, and solution development.
              </p>
            </div>
            <div className="pt-4 border-t border-white/[0.07] font-mono text-[11px] uppercase tracking-wider text-[#D1D5DB]">
              Ideation · Collaboration · Build
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  </section>
);

// --- PROJECTS SHOWCASE ---

const ProjectsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
      const idx = Math.min(PROJECTS.length - 1, Math.floor(latest * PROJECTS.length));
      setActiveIndex(idx);
    });
  }, [scrollYProgress]);

  const handleTabClick = (idx: number) => {
    setActiveIndex(idx);
    if (!containerRef.current || typeof window === 'undefined' || window.innerWidth < 1024) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const containerTop = rect.top + scrollTop;
    const scrollTarget = containerTop + ((idx + 0.5) / PROJECTS.length) * (rect.height - window.innerHeight);
    window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <section id="projects" ref={containerRef} className="relative z-30 border-t border-white/[0.06] h-auto lg:h-[240vh]">
      <div className="relative lg:sticky top-0 h-auto lg:h-screen w-full flex flex-col justify-center py-20 lg:py-24 px-5 sm:px-8">
        <div className="max-w-6xl w-full mx-auto flex flex-col gap-8">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="eyebrow-label text-[#A78BFA] mb-2">— Selected Work</p>
              <h2 className="hero-heading text-4xl sm:text-5xl font-bold tracking-tight leading-none">
                Featured Projects
              </h2>
            </div>
            {/* Selector Pills */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-full bg-[#0C0E14] border border-white/[0.08]">
              {PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project.name}
                    onClick={() => handleTabClick(idx)}
                    className={`relative px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                      isActive ? 'text-[#06070A] font-semibold' : 'text-[#9CA3AF] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectPill"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#F4F5F7]"
                      />
                    )}
                    <span className="relative z-10">0{idx + 1} · {project.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Details Panel */}
            <motion.div
              key={`details-${activeIndex}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A78BFA] mb-2">
                  {activeProject.category}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {activeProject.name}
                </h3>
                <p className="text-sm font-medium text-[#F59E0B] mt-1 mb-5">
                  {activeProject.subtitle}
                </p>
                <ul className="space-y-3 text-sm text-[#D1D5DB] leading-relaxed">
                  {activeProject.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] mt-2 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.07]">
                  {activeProject.stack.map(tech => (
                    <span key={tech} className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-[#06070A] border border-white/[0.09] text-[#E5E7EB]">
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.05] hover:bg-[#F4F5F7] text-white hover:text-[#06070A] border border-white/[0.12] font-mono text-xs font-semibold uppercase tracking-wider transition-all self-start"
                >
                  <GithubIcon className="w-3.5 h-3.5" /> View on GitHub <ArrowUpRight size={13} />
                </a>
              </div>
            </motion.div>

            {/* Studio Console Frame */}
            <div className="lg:col-span-7 glass-panel rounded-3xl overflow-hidden flex flex-col min-h-[280px] sm:min-h-[380px]">
              <div className="bg-[#090B11] px-5 py-3.5 border-b border-white/[0.07] flex items-center justify-between shrink-0">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/85" />
                </div>
                <div className="font-mono text-[10.5px] text-[#9CA3AF] bg-[#06070A] border border-white/[0.08] px-4 py-1 rounded-full truncate max-w-[260px]">
                  {activeProject.routeLabel}
                </div>
                <span className="font-mono text-[10px] text-[#6B7280]">0{activeIndex + 1}/0{PROJECTS.length}</span>
              </div>

              <div className="flex-1 bg-[#07090F] flex items-center justify-center p-4 sm:p-5 overflow-hidden">
                <motion.img
                  key={`img-${activeIndex}`}
                  src={activeProject.image}
                  alt={`${activeProject.name} — ${activeProject.subtitle}`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// --- HOME ACTIVITY SNAPSHOT ---

const HomeActivitySection = ({ onNavigate }: { onNavigate: (view: 'home' | 'activity') => void }) => {
  const [gitContributions, setGitContributions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUsername}`);
        if (res.ok) {
          const data = await res.json();
          setGitContributions(data.contributions || []);
        }
      } catch (err) {
        console.error('Error fetching GitHub activity:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const calculateStreakStats = (contributions: Array<{ count: number; date: string }>) => {
    const total = contributions.reduce((acc, curr) => acc + curr.count, 0);
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    let currentStart = '';
    let currentEnd = '';
    let longestStart = '';
    let longestEnd = '';
    let tempStart = '';

    const sorted = [...contributions].sort((a, b) => a.date.localeCompare(b.date));
    for (const day of sorted) {
      if (day.count > 0) {
        if (tempStreak === 0) tempStart = day.date;
        tempStreak++;
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
          longestStart = tempStart;
          longestEnd = day.date;
        }
      } else {
        tempStreak = 0;
      }
    }

    let checkIdx = sorted.length - 1;
    if (checkIdx >= 0) {
      if (sorted[checkIdx].count === 0 && checkIdx > 0 && sorted[checkIdx - 1].count > 0) checkIdx--;
      if (sorted[checkIdx].count > 0) {
        currentEnd = sorted[checkIdx].date;
        while (checkIdx >= 0 && sorted[checkIdx].count > 0) {
          currentStreak++;
          currentStart = sorted[checkIdx].date;
          checkIdx--;
        }
      }
    }

    const fmt = (s: string, e: string) => {
      if (!s || !e) return '—';
      const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
      return `${new Date(s).toLocaleDateString(undefined, opts)} – ${new Date(e).toLocaleDateString(undefined, opts)}`;
    };

    return {
      total,
      currentStreak,
      longestStreak,
      currentRange: fmt(currentStart, currentEnd),
      longestRange: fmt(longestStart, longestEnd),
      activeRange: sorted.length > 0 ? `${new Date(sorted[0].date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} – Present` : '—'
    };
  };

  const generateGitGrid = () => {
    const dates = [];
    const today = new Date();
    for (let i = 364; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const match = gitContributions.find(c => c.date === dateStr);
      dates.push({
        date: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
        count: match ? match.count : 0,
        dateKey: dateStr
      });
    }
    return dates;
  };

  const gitGrid = generateGitGrid();
  const gitStreak = calculateStreakStats(gitGrid.map(cell => ({ count: cell.count, date: cell.dateKey })));

  return (
    <section className="px-5 sm:px-8 py-24 border-t border-white/[0.06] relative z-30">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Open Source"
          title="GitHub Activity"
          subtitle={`Live contribution graph and engineering highlights for @${PROFILE.githubUsername}.`}
        />

        {loading ? (
          <div className="glass-panel rounded-3xl p-16 flex flex-col items-center justify-center gap-4">
            <div className="w-8 h-8 rounded-full border-2 border-[#8B5CF6] border-t-transparent animate-spin" />
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#9CA3AF]">Syncing GitHub contributions...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <StreakDashboard
                total={gitStreak.total}
                currentStreak={gitStreak.currentStreak}
                longestStreak={gitStreak.longestStreak}
                currentRange={gitStreak.currentRange}
                longestRange={gitStreak.longestRange}
                activeRange={gitStreak.activeRange}
                themeColor="cyan"
              />
              <ContributionGraphCard type="github" grid={gitGrid} />
            </div>

            <div className="lg:col-span-5 glass-panel rounded-3xl p-7 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="eyebrow-label text-[#F59E0B]">Resume Snapshot</span>
                  <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="font-mono text-[11px] text-[#9CA3AF] hover:text-white inline-flex items-center gap-1 transition-colors">
                    LinkedIn <ExternalLink size={11} />
                  </a>
                </div>
                <div className="rounded-2xl bg-[#06070A]/80 border border-white/[0.07] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A78BFA] mb-1.5">Education</p>
                  <p className="text-sm font-semibold text-white">B.E. Computer Science &amp; Engineering</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">PSNA College of Engineering and Technology · CGPA 7.94</p>
                </div>
                <div className="rounded-2xl bg-[#06070A]/80 border border-white/[0.07] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#F59E0B] mb-1.5">Internships</p>
                  <p className="text-sm font-medium text-white">SSM Groups Private Limited <span className="text-[#6B7280] font-mono text-[11px]">· 2026</span></p>
                  <p className="text-sm font-medium text-white mt-1">Osiz Technologies, Madurai <span className="text-[#6B7280] font-mono text-[11px]">· 2025</span></p>
                </div>
                <div className="rounded-2xl bg-[#06070A]/80 border border-white/[0.07] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8] mb-1.5">Key Certifications</p>
                  <p className="text-xs text-[#D1D5DB] leading-relaxed">
                    Anthropic AI (Agent Skills, MCP, Claude Code) · NPTEL Gold (HCI) &amp; Silver (IoT) · Google Gemini Certified Student · Microsoft GenAI · MongoDB
                  </p>
                </div>
              </div>

              <button
                onClick={() => onNavigate('activity')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-white/[0.05] hover:bg-[#F4F5F7] text-white hover:text-[#06070A] border border-white/[0.12] font-mono text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
              >
                Open Activity Console <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// --- CONTACT SECTION ---

const ContactSection = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <section id="contact" className="px-5 sm:px-8 py-24 border-t border-white/[0.06] relative z-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Reach out for software development, AI/ML internships, project collaborations, or technical discussions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Form */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9">
            <form action="https://api.web3forms.com/submit" method="POST" className="flex flex-col gap-5">
              <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_KEY || ""} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="bg-[#06070A] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder-[#6B7280] focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6]/40 transition-all"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="bg-[#06070A] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder-[#6B7280] focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6]/40 transition-all"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">Message</span>
                <textarea
                  rows={5}
                  name="message"
                  required
                  placeholder="Share details about the opportunity or project..."
                  className="bg-[#06070A] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder-[#6B7280] focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6]/40 transition-all resize-none"
                />
              </label>
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#F4F5F7] text-[#06070A] font-mono text-xs font-semibold uppercase tracking-[0.16em] hover:bg-white transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Direct Channels */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-7 relative overflow-hidden">
            <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#F59E0B]/[0.09] blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col gap-5">
              <div>
                <p className="eyebrow-label text-[#A78BFA] mb-2">Direct Details</p>
                <h3 className="font-display text-3xl font-bold text-white tracking-tight">{PROFILE.name}</h3>
                <p className="text-sm text-[#9CA3AF] mt-1">CSE Student · AI &amp; Full-Stack Developer</p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3 rounded-xl bg-[#06070A] border border-white/[0.08] px-4 py-3.5">
                  <a href={PROFILE.emailHref} className="flex items-center gap-3 min-w-0 text-xs sm:text-sm text-[#E5E7EB] hover:text-white">
                    <Mail className="w-4 h-4 text-[#A78BFA] shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button onClick={() => handleCopy(PROFILE.email, 'email')} aria-label="Copy email" className="text-[#9CA3AF] hover:text-white cursor-pointer shrink-0">
                    {copiedField === 'email' ? <Check size={15} className="text-[#10B981]" /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl bg-[#06070A] border border-white/[0.08] px-4 py-3.5">
                  <a href={PROFILE.phoneHref} className="flex items-center gap-3 text-xs sm:text-sm text-[#E5E7EB] hover:text-white font-mono">
                    <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <button onClick={() => handleCopy(PROFILE.phone, 'phone')} aria-label="Copy phone" className="text-[#9CA3AF] hover:text-white cursor-pointer shrink-0">
                    {copiedField === 'phone' ? <Check size={15} className="text-[#10B981]" /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-[#06070A] border border-white/[0.08] px-4 py-3.5 text-xs sm:text-sm text-[#9CA3AF]">
                  <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-3 pt-4 border-t border-white/[0.08]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-mono uppercase tracking-wider text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" /> GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-mono uppercase tracking-wider text-white transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- CREDENTIALS SECTION ---

const ResumeCertSection = ({ setActiveModal }: { setActiveModal: (v: string) => void }) => {
  const totalCerts = CERTIFICATE_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <section id="resume" className="px-5 sm:px-8 py-24 border-t border-white/[0.06] relative z-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="Verified Background" title="Credentials" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <button
            onClick={() => setActiveModal('resume')}
            className="lg:col-span-4 glass-panel glass-panel-hover rounded-3xl p-8 flex flex-col items-center justify-center text-center gap-5 cursor-pointer group"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Download className="w-7 h-7 text-[#A78BFA]" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-1.5">Resume</h3>
              <p className="text-sm text-[#9CA3AF]">View inline or print / save as PDF</p>
            </div>
          </button>

          <div className="lg:col-span-8 glass-panel rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <FileBadge className="w-6 h-6 text-[#F59E0B]" />
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">Certifications</h3>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">{totalCerts} Total</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CERTIFICATE_GROUPS.map((group) => {
                const Icon = group.icon;
                return (
                  <button
                    key={group.company}
                    onClick={() => setActiveModal('certificates')}
                    className="rounded-2xl bg-[#06070A]/80 border border-white/[0.08] hover:border-[#8B5CF6]/40 p-5 text-left flex flex-col gap-4 transition-all cursor-pointer group"
                  >
                    <Icon className="w-6 h-6" style={{ color: group.accent }} />
                    <div>
                      <p className="text-sm font-semibold text-white leading-snug">{group.company}</p>
                      <p className="font-mono text-[10.5px] text-[#9CA3AF] uppercase tracking-wider mt-1">
                        {group.items.length} Certs
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- FOOTER ---

const Footer = () => (
  <footer className="border-t border-white/[0.06] bg-[#06070A] px-5 sm:px-8 py-10 relative z-20">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-3">
        <span className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center font-display text-xs font-bold text-white">
          SJ
        </span>
        <div className="text-xs">
          <p className="text-white font-semibold">{PROFILE.name}</p>
          <p className="text-[#6B7280] font-mono text-[10.5px]">{PROFILE.location}</p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-5 text-xs text-[#9CA3AF]">
        {NAV_ITEMS.map(item => (
          <a key={item.href} href={item.href} className="hover:text-white transition-colors">
            {item.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 rounded-full border border-white/[0.08] text-[#9CA3AF] hover:text-white hover:border-white/25 transition-colors">
          <GithubIcon className="w-4 h-4" />
        </a>
        <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-full border border-white/[0.08] text-[#9CA3AF] hover:text-white hover:border-white/25 transition-colors">
          <LinkedinIcon className="w-4 h-4" />
        </a>
        <a href={PROFILE.emailHref} aria-label="Email" className="p-2 rounded-full border border-white/[0.08] text-[#9CA3AF] hover:text-white hover:border-white/25 transition-colors">
          <MailIcon className="w-4 h-4" />
        </a>
      </div>
    </div>
    <p className="text-center font-mono text-[10.5px] text-[#6B7280] mt-8">
      © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Framer Motion.
    </p>
  </footer>
);

// --- APP ---

function App() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'activity'>('home');
  const [introVisible, setIntroVisible] = useState(true);
  const [introMorphDone, setIntroMorphDone] = useState(false);

  const handleIntroComplete = () => {
    setIntroMorphDone(true);
    setTimeout(() => setIntroVisible(false), 450);
  };

  if (currentView === 'activity') {
    return <ActivityDashboard onBack={() => setCurrentView('home')} />;
  }

  return (
    <div className="w-full min-h-screen bg-[#06070A] text-[#F4F5F7] font-sans antialiased">
      <ScrollProgressRail />

      <AnimatePresence>
        {introVisible && (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            animate={{ opacity: introMorphDone ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="fixed inset-0 z-[9999]"
            style={{ pointerEvents: introMorphDone ? 'none' : 'all' }}
          >
            <ScrollMorphHero onComplete={handleIntroComplete} />
          </motion.div>
        )}
      </AnimatePresence>

      <FloatingNavbar setActiveModal={setActiveModal} onNavigate={setCurrentView} />
      <HeroSection setActiveModal={setActiveModal} onNavigate={setCurrentView} introVisible={introVisible} />
      <TextMarqueeSection />
      <AboutSection />
      <SkillsEducationSection />
      <ExperienceSection />
      <AchievementsSection />
      <ProjectsSection />
      <ImageCarouselHeroDemo />
      <HomeActivitySection onNavigate={setCurrentView} />
      <ContactSection />
      <ResumeCertSection setActiveModal={setActiveModal} />
      <Footer />
      <CredentialsModal activeModal={activeModal} setActiveModal={setActiveModal} />
    </div>
  );
}

export default App;
