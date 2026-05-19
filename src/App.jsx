import { useState, useEffect, useRef } from "react";

/* ─────────────────────────── DATA ─────────────────────────── */
const NAV_ITEMS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const PROJECTS = [
  {
    id: 1,
    icon: "🏨",
    title: "The Wild Oasis",
    subtitle: "Hotel Management Dashboard",
    summary:
      "Internal operations dashboard for hotel staff covering the full booking lifecycle.",
    bullets: [
      "Full CRUD for cabins & bookings with real-time Supabase subscriptions.",
      "Role-based auth with protected routes to prevent unauthorised access.",
      "Recharts analytics dashboard visualising occupancy & revenue trends.",
      "Settings panel lets non-technical staff update policies independently.",
    ],
    stack: [
      "React.js",
      "Supabase",
      "TanStack Query",
      "React Router",
      "Styled Components",
      "Recharts",
      "React Hook Form",
    ],
    demo: "https://the-wild-oasis-mem.vercel.app/login",
    repo: "https://github.com/MoamenElfateh/the-wild-oasis",
    accent: "emerald",
  },
  {
    id: 2,
    icon: "🍕",
    title: "Fast React Pizza Co.",
    subtitle: "Pizza Ordering App",
    summary:
      "Real-time pizza ordering app with cart management and live order tracking.",
    bullets: [
      "GPS-based address auto-detection via Geolocation API, reducing input time ~70%.",
      "Redux Toolkit store — zero bugs across 200+ test interactions.",
      "Dynamic menu from REST API with loading skeletons for slow connections.",
    ],
    stack: ["React.js", "Redux Toolkit", "React Router", "Tailwind CSS"],
    demo: "https://fast-react-pizza-me.vercel.app/",
    repo: "https://github.com/MoamenElfateh/fast-react-pizza",
    accent: "amber",
  },
  {
    id: 3,
    icon: "🎬",
    title: "usePopcorn",
    subtitle: "Movie Watchlist App",
    summary:
      "Movie search and personal watchlist tracker with a custom rating system.",
    bullets: [
      "4 reusable custom hooks reducing component code ~35%.",
      "OMDB API with debounced search delivering results within 300ms.",
      "10-star rating component + stats panel tracking total hours watched.",
      "Keyboard shortcuts (Escape / Enter) for power-user experience.",
    ],
    stack: ["React.js", "OMDB API", "Custom Hooks", "localStorage"],
    demo: "https://use-popcorn-me.vercel.app/",
    repo: "https://github.com/MoamenElfateh/usePopcorn",
    accent: "violet",
  },
];

const EXPERIENCE = [
  {
    icon: "💻",
    role: "Front-End Developer",
    company: "Delivery App",
    type: "Freelance",
    location: "Egypt (Remote)",
    period: "01/2026 – 03/2026",
    accent: "emerald",
    bullets: [
      "Coded using HTML, CSS, and JavaScript to develop features for both mobile and desktop platforms.",
      "Enhanced user experience by optimising web apps for maximum speed and scalability.",
      "Updated layouts to improve usability and performance, aligning with client specifications.",
      "Produced websites compatible with multiple browsers.",
    ],
  },
  {
    icon: "🎖️",
    role: "Military Service",
    company: "الشركة الوطنية للمقاولات والتوريدات",
    type: "National Service",
    location: "Cairo",
    period: "07/2023 – 09/2024",
    accent: "indigo",
    bullets: [
      "Cultivated personal responsibility through proactive engagement in team tasks.",
      "Utilised excellent verbal and written communication to facilitate team collaboration.",
      "Fulfilled mandatory national service, enhancing discipline and time management under pressure.",
    ],
  },
];

const SKILLS = [
  {
    group: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    group: "Frameworks & Libraries",
    items: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "TanStack Query",
      "React Hook Form",
      "Styled Components",
    ],
  },
  {
    group: "Styling",
    items: ["Tailwind CSS", "Bootstrap", "Responsive Design"],
  },
  { group: "Backend / Data", items: ["Supabase", "REST API integration"] },
  {
    group: "Engineering",
    items: ["OOP", "SOLID", "Component Architecture", "Clean Code"],
  },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Figma"] },
];

const CERTS = [
  {
    icon: "🎨",
    title: "Web Designer Certificate",
    issuer: "NTI Digital Egypt Youth (DEY) / Creativa Innovation Hubs",
    period: "Dec 2025 – Mar 2026",
    accent: "emerald",
  },
  {
    icon: "⚛️",
    title: "The Ultimate React Course 2025: React, Next.js, Redux & More",
    issuer: "Udemy",
    period: "Nov 2025 – Jan 2026",
    accent: "sky",
  },
  {
    icon: "🟨",
    title: "The Complete JavaScript Course 2025: From Zero to Expert",
    issuer: "Udemy",
    period: "Aug 2025 – Oct 2025",
    accent: "amber",
  },
  {
    icon: "🔷",
    title: "Boost Your JS Projects with TypeScript (+ React / Node)",
    issuer: "Udemy",
    period: "Jan 2026 – Feb 2026",
    accent: "violet",
  },
];

const SOCIAL = [
  {
    icon: "GH",
    label: "GitHub",
    sub: "MoamenElfateh",
    href: "https://github.com/MoamenElfateh",
    color: "text-slate-300 border-slate-600 bg-slate-800",
  },
  {
    icon: "LI",
    label: "LinkedIn",
    sub: "moamen-mohamed-elfateh",
    href: "https://www.linkedin.com/in/moamen-mohamed-elfateh",
    color: "text-sky-400 border-sky-700 bg-sky-950",
  },
  {
    icon: "📬",
    label: "Email",
    sub: "moamenelfateh2@gmail.com",
    href: "mailto:moamenelfateh2@gmail.com",
    color: "text-emerald-400 border-blue-700 bg-blue-950",
  },
  {
    icon: "🗫",
    label: "Whatsapp",
    sub: "+201027670404",
    href: "https://wa.me/+201027670404",
    color: "text-white-400 border-emerald-700 bg-emerald-950",
  },
  {
    icon: "📱",
    label: "Phone",
    sub: "+201027670404",
    color: "text-white-400 border-purple-500 bg-black-950",
    isPhone: true,
  },
];

/* accent colour maps → Tailwind classes (must be full strings for PurgeCSS) */
const ACCENT = {
  emerald: {
    border: "border-emerald-500/30",
    hoverBorder: "hover:border-emerald-500/60",
    badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    bar: "from-emerald-500 to-emerald-800",
    dot: "bg-emerald-500 shadow-emerald-500/50",
    chip: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    btn: "bg-emerald-500 hover:bg-emerald-400 text-[#08080C]",
  },
  amber: {
    border: "border-amber-500/30",
    hoverBorder: "hover:border-amber-500/60",
    badge: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    bar: "from-amber-500 to-amber-800",
    dot: "bg-amber-500 shadow-amber-500/50",
    chip: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    btn: "bg-amber-500 hover:bg-amber-400 text-[#08080C]",
  },
  violet: {
    border: "border-violet-500/30",
    hoverBorder: "hover:border-violet-500/60",
    badge: "bg-violet-500/10 text-violet-400 border border-violet-500/20",
    bar: "from-violet-500 to-violet-800",
    dot: "bg-violet-500 shadow-violet-500/50",
    chip: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    btn: "bg-violet-500 hover:bg-violet-400 text-[#08080C]",
  },
  indigo: {
    border: "border-indigo-500/30",
    hoverBorder: "hover:border-indigo-500/60",
    badge: "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20",
    bar: "from-indigo-500 to-indigo-800",
    dot: "bg-indigo-500 shadow-indigo-500/50",
    chip: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    btn: "bg-indigo-500 hover:bg-indigo-400 text-[#08080C]",
  },
  sky: {
    border: "border-sky-500/30",
    hoverBorder: "hover:border-sky-500/60",
    badge: "bg-sky-500/10 text-sky-400 border border-sky-500/20",
    bar: "from-sky-500 to-sky-800",
    dot: "bg-sky-500 shadow-sky-500/50",
    chip: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    btn: "bg-sky-500 hover:bg-sky-400 text-[#08080C]",
  },
};

/* ─────────────────────────── UTILS ─────────────────────────── */
function scrollTo(id) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function useActiveSection() {
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const ids = ["hero", ...NAV_ITEMS.map((n) => n.id)];
    const fn = () => {
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 130) {
          setActive(ids[i]);
          return;
        }
      }
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return active;
}

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

/* ─────────────────────────── SHARED ─────────────────────────── */
function SectionWrapper({ id, bg = "bg-[#0A0A0F]", children }) {
  return (
    <section
      id={id}
      className={`${bg} py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8`}
    >
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}

function SectionHeader({ label, title }) {
  const [ref, vis] = useInView();
  return (
    <div
      ref={ref}
      className="mb-12 sm:mb-16"
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : "translateY(24px)",
        transition: "opacity .65s ease, transform .65s ease",
      }}
    >
      <p className="font-mono text-[11px] tracking-[.2em] text-emerald-400 mb-2">
        {label}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-100 tracking-tight">
        {title}
        <span className="text-emerald-400">.</span>
      </h2>
    </div>
  );
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, vis] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : "translateY(28px)",
        transition: `opacity .7s cubic-bezier(.22,1,.36,1) ${delay}s, transform .7s cubic-bezier(.22,1,.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────── NAV ─────────────────────────── */
function Nav() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleNav = (id) => {
    scrollTo(id);
    setOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#08080C]/95 backdrop-blur-xl border-b border-white/5" : "bg-transparent"}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNav("hero")}
            className="font-mono text-lg font-bold text-slate-100 hover:text-emerald-400 transition-colors"
          >
            MO<span className="text-emerald-400">.</span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className={`font-mono text-[11px] tracking-wide px-3 py-1.5 rounded transition-all duration-200 ${active === id ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/25" : "text-slate-400 hover:text-emerald-400 border border-transparent hover:border-emerald-500/20"}`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden flex flex-col gap-1.5 p-2 rounded"
            aria-label="Menu"
          >
            <span
              className={`block h-0.5 w-5 bg-slate-300 transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-slate-300 transition-all duration-300 ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-slate-300 transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-96 border-b border-white/5" : "max-h-0"} bg-[#08080C]/98 backdrop-blur-xl`}
        >
          <div className="px-4 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className={`font-mono text-sm text-left px-4 py-3 rounded transition-all ${active === id ? "text-emerald-400 bg-emerald-500/10" : "text-slate-400 hover:text-emerald-400 hover:bg-white/5"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>
      {/* Tailwind keyframe injection */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@200;300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500&display=swap');
        .font-display { font-family: 'Cairo', sans-serif; font-weight: 700; letter-spacing: -0.01em; }
        .font-mono    { font-family: 'Space Mono', monospace; letter-spacing: 0.05em; }
        .font-body    { font-family: 'Cairo', sans-serif; font-weight: 400; letter-spacing: -0.005em; }
        @keyframes blink  { 50% { opacity: 0 } }
        @keyframes pulse  { 0%,100%{box-shadow:0 0 6px #10B981}50%{box-shadow:0 0 18px #10B981} }
        @keyframes ripple { to   { transform:translate(-50%,-50%) scale(4); opacity:0 } }
        @keyframes spin   { to   { transform:rotate(360deg) } }
        ::selection { background: rgba(16,185,129,.28) }
        ::-webkit-scrollbar       { width: 4px }
        ::-webkit-scrollbar-track { background: #08080C }
        ::-webkit-scrollbar-thumb { background: rgba(16,185,129,.35); border-radius:4px }
        html { scroll-behavior: smooth }
        body { background: #08080C; -webkit-font-smoothing: antialiased }
      `}</style>
    </>
  );
}

/* ─────────────────────────── HERO ─────────────────────────── */
function Hero() {
  const [typed, setTyped] = useState("");
  const [cur, setCur] = useState(true);
  const full = "Front-End Developer";
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(full.slice(0, i));
      if (i === full.length) clearInterval(t);
    }, 65);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setInterval(() => setCur((c) => !c), 530);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-[#08080C] px-4 sm:px-6 lg:px-8 pt-24 pb-16 overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-violet-500/4 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-7 px-3 py-1.5 rounded-full bg-emerald-500/8 border border-emerald-500/20">
          <span
            className="w-2 h-2 rounded-full bg-emerald-400"
            style={{ animation: "pulse 2s ease infinite" }}
          />
          <span className="font-mono text-[11px] tracking-[.16em] text-emerald-400">
            AVAILABLE FOR WORK
          </span>
        </div>

        {/* Name */}
        <h1 className="font-display font-extrabold leading-[1.02] tracking-tight text-slate-100 mb-5 text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
          Moamen
          <br />
          <span className="text-emerald-400">MohamedElfateh</span>
        </h1>

        {/* Typewriter */}
        <div className="font-mono text-slate-500 mb-7 h-8 flex items-center text-base sm:text-xl lg:text-2xl">
          {typed}
          <span
            className="inline-block w-0.5 h-[1em] bg-emerald-400 ml-1 transition-opacity duration-100"
            style={{ opacity: cur ? 1 : 0 }}
          />
        </div>

        {/* Pitch */}
        <p className="font-body text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl mb-12">
          Passionate about building responsive, user-focused web applications
          that turn complex ideas into clean, functional interfaces.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3">
          <RippleBtn
            onClick={() => scrollTo("projects")}
            className="bg-emerald-500 hover:bg-emerald-400 text-[#08080C] font-mono text-xs font-bold px-6 py-3.5 rounded tracking-widest transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/30 active:scale-95"
          >
            VIEW PROJECTS →
          </RippleBtn>
          <button
            onClick={() => scrollTo("contact")}
            className="font-mono text-xs font-bold px-6 py-3.5 rounded tracking-widest border border-slate-600 text-slate-300 hover:border-emerald-500 hover:text-emerald-400 transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            GET IN TOUCH
          </button>
        </div>

        {/* Floating stat pills — hidden on xs */}
        <div className="hidden sm:flex flex-wrap gap-3 mt-14">
          {[
            ["3+", "Projects"],
            ["4", "Certifications"],
            ["7+", "Technologies"],
            ["200+", "Test Interactions"],
          ].map(([n, l]) => (
            <div
              key={l}
              className="flex items-center gap-2 bg-white/3 border border-white/6 rounded-full px-4 py-2"
            >
              <span className="font-display font-bold text-emerald-400 text-base">
                {n}
              </span>
              <span className="font-mono text-[10px] text-slate-500 tracking-wide">
                {l}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── RIPPLE BUTTON ─────────────────────────── */
function RippleBtn({ children, onClick, className }) {
  const [ripples, setRipples] = useState([]);
  const ref = useRef(null);
  const fire = (e) => {
    const r = ref.current.getBoundingClientRect();
    const id = Date.now();
    setRipples((rr) => [
      ...rr,
      { id, x: e.clientX - r.left, y: e.clientY - r.top },
    ]);
    setTimeout(() => setRipples((rr) => rr.filter((rp) => rp.id !== id)), 600);
    onClick?.();
  };
  return (
    <button
      ref={ref}
      onClick={fire}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      {ripples.map((rp) => (
        <span
          key={rp.id}
          className="absolute w-5 h-5 rounded-full bg-white/30 pointer-events-none"
          style={{
            left: rp.x,
            top: rp.y,
            transform: "translate(-50%,-50%)",
            animation: "ripple .6s ease-out forwards",
          }}
        />
      ))}
    </button>
  );
}

/* ─────────────────────────── PROJECTS ─────────────────────────── */
function ProjectCard({ project, index }) {
  const [ref, vis] = useInView(0.06);
  const a = ACCENT[project.accent];
  return (
    <div
      ref={ref}
      className={`group relative flex flex-col bg-white/2.5 border ${a.border} ${a.hoverBorder} rounded-xl overflow-hidden transition-all duration-300 hover:bg-white/4 hover:shadow-2xl hover:-translate-y-1`}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : "translateY(40px) scale(.98)",
        transition: `opacity .65s cubic-bezier(.22,1,.36,1) ${index * 0.13}s, transform .65s cubic-bezier(.22,1,.36,1) ${index * 0.13}s`,
      }}
    >
      {/* colour bar */}
      <div
        className={`h-0.75 w-full bg-linear-to-r ${a.bar} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-350`}
      />

      <div className="p-5 sm:p-6 flex flex-col flex-1 gap-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <span className="text-2xl mt-0.5">{project.icon}</span>
          <div>
            <h3 className="font-display font-bold text-lg text-slate-100">
              {project.title}
            </h3>
            <p
              className={`font-mono text-[10px] tracking-widest mt-0.5 ${a.chip.split(" ").find((c) => c.startsWith("text-"))}`}
            >
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Summary */}
        <p className="font-body text-sm text-slate-400 leading-relaxed">
          {project.summary}
        </p>

        {/* Bullets */}
        <ul className="flex flex-col gap-2 flex-1">
          {project.bullets.map((b, i) => (
            <li
              key={i}
              className="flex gap-2.5 text-sm text-slate-400 font-body leading-snug"
            >
              <span
                className={`mt-0.5 shrink-0 ${a.chip.split(" ").find((c) => c.startsWith("text-"))}`}
              >
                ▸
              </span>
              {b}
            </li>
          ))}
        </ul>

        {/* Stack chips */}
        <div className="flex flex-wrap gap-1.5 mt-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className={`font-mono text-[10px] px-2 py-1 rounded border ${a.chip} tracking-wide`}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2.5 px-6 sm:px-7 py-5 border-t border-white/5">
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          className={`flex-1 text-center font-mono text-[11px] font-bold tracking-widest py-2.5 rounded transition-all duration-150 hover:-translate-y-0.5 hover:opacity-90 active:scale-95 ${a.btn}`}
        >
          LIVE DEMO ↗
        </a>
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className={`flex-1 text-center font-mono text-[11px] font-bold tracking-widest py-2.5 rounded border border-white/10 text-slate-300 transition-all duration-150 hover:-translate-y-0.5 hover:border-current active:scale-95 hover:${a.chip.split(" ").find((c) => c.startsWith("text-"))}`}
        >
          GITHUB →
        </a>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <SectionWrapper id="projects" bg="bg-[#08080C]">
      <SectionHeader label="SELECTED WORK" title="Projects" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 px-0 sm:px-4">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ─────────────────────────── EXPERIENCE ─────────────────────────── */
function ExperienceItem({ exp, i }) {
  const [ref, vis] = useInView(0.08);
  const a = ACCENT[exp.accent];

  return (
    <div
      key={i}
      ref={ref}
      className="flex gap-0 sm:gap-8"
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : "translateX(-28px)",
        transition: `opacity .65s cubic-bezier(.22,1,.36,1) ${i * 0.15}s, transform .65s cubic-bezier(.22,1,.36,1) ${i * 0.15}s`,
      }}
    >
      {/* dot */}
      <div className="hidden sm:flex flex-col items-center shrink-0 w-10">
        <div
          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg ${a.border} bg-[#0A0A0F] shadow-lg`}
          style={{ boxShadow: `0 0 16px var(--tw-shadow-color)` }}
        >
          {exp.icon}
        </div>
      </div>

      {/* card */}
      <div
        className={`flex-1 group bg-white/2 border ${a.border} ${a.hoverBorder} rounded-xl p-5 sm:p-6 transition-all duration-250 hover:bg-white/4 hover:shadow-xl`}
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 sm:hidden mb-2">
              <span className="text-xl">{exp.icon}</span>
            </div>
            <h3 className="font-display font-bold text-lg text-slate-100">
              {exp.role}
            </h3>
            <p
              className={`font-body text-sm font-medium mt-0.5 ${a.chip.split(" ").find((c) => c.startsWith("text-"))}`}
            >
              {exp.company}
            </p>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
            <span
              className={`font-mono text-[10px] px-2.5 py-1 rounded border tracking-wide ${a.chip}`}
            >
              {exp.period}
            </span>
            <span className="font-mono text-[10px] text-slate-500">
              {exp.type} · {exp.location}
            </span>
          </div>
        </div>
        <ul className="flex flex-col gap-2">
          {exp.bullets.map((b, j) => (
            <li
              key={j}
              className="flex gap-2.5 text-sm text-slate-400 font-body leading-relaxed"
            >
              <span
                className={`mt-0.5 shrink-0 ${a.chip.split(" ").find((c) => c.startsWith("text-"))}`}
              >
                ▸
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <SectionWrapper id="experience" bg="bg-[#0A0A0F]">
      <SectionHeader label="CAREER" title="Experience" />
      <div className="relative">
        {/* vertical line */}
        <div className="absolute left-5 top-0 bottom-0 w-px bg-linear-to-b from-white/10 to-transparent hidden sm:block" />

        <div className="flex flex-col gap-8">
          {EXPERIENCE.map((exp, i) => (
            <ExperienceItem key={i} exp={exp} i={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ─────────────────────────── SKILLS ─────────────────────────── */
function Skills() {
  return (
    <SectionWrapper id="skills" bg="bg-[#08080C]">
      <SectionHeader label="EXPERTISE" title="Skills" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-0 sm:px-4">
        {SKILLS.map((group, gi) => (
          <FadeIn key={group.group} delay={gi * 0.07}>
            <div className="bg-white/2 border border-white/7 rounded-xl p-5 hover:bg-white/[.035] transition-colors duration-200 h-full">
              <p className="font-mono text-[10px] tracking-[.18em] text-emerald-400 mb-3">
                {group.group.toUpperCase()}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-body text-sm text-slate-300 bg-white/4 border border-white/8 rounded px-2.5 py-1 hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-emerald-500/8 transition-all duration-150 cursor-default hover:-translate-y-px"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ─────────────────────────── EDUCATION ─────────────────────────── */
function Education() {
  return (
    <SectionWrapper id="education" bg="bg-[#0A0A0F]">
      <SectionHeader
        label="ACADEMIC BACKGROUND"
        title="Education & Certifications"
      />

      {/* Degree */}
      <FadeIn delay={0.05} className="mb-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 bg-amber-500/5 border border-amber-500/20 hover:border-amber-500/40 rounded-2xl p-6 sm:p-7 transition-all duration-250 hover:bg-amber-500/8 group">
          <div className="w-14 h-14 rounded-full bg-amber-500/10 border-2 border-amber-500/30 flex items-center justify-center text-2xl shrink-0">
            🎓
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-bold text-xl text-slate-100">
              Faculty of Engineering
            </h3>
            <p className="font-body text-amber-400 font-medium mt-1">
              Mechanical Engineering
            </p>
            <p className="font-mono text-[11px] text-slate-500 tracking-wide mt-1.5">
              Suez Canal University · Ismailia, Egypt
            </p>
          </div>
          <div className="font-mono text-sm text-amber-400 bg-amber-500/10 border border-amber-500/25 rounded-lg px-4 py-2 shrink-0">
            Class of 2022
          </div>
        </div>
      </FadeIn>

      {/* Certs */}
      <p className="font-mono text-[11px] tracking-[.18em] text-slate-500 mb-5">
        COURSES & CERTIFICATIONS
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-0 sm:px-4">
        {CERTS.map((cert, i) => {
          const a = ACCENT[cert.accent];
          return (
            <FadeIn key={i} delay={i * 0.09}>
              <div
                className={`flex gap-4 bg-white/2 border ${a.border} ${a.hoverBorder} rounded-xl p-5 hover:bg-white/4 transition-all duration-200 hover:shadow-lg h-full`}
              >
                <span className="text-2xl shrink-0 mt-0.5">{cert.icon}</span>
                <div className="flex flex-col gap-2 min-w-0">
                  <p className="font-body text-sm font-medium text-slate-200 leading-snug">
                    {cert.title}
                  </p>
                  <p className="font-mono text-[10px] text-slate-500 tracking-wide">
                    {cert.issuer}
                  </p>
                  <span
                    className={`self-start font-mono text-[10px] px-2.5 py-1 rounded border tracking-wide ${a.chip}`}
                  >
                    {cert.period}
                  </span>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

/* ─────────────────────────── ABOUT ─────────────────────────── */
function About() {
  const stats = [
    ["3+", "Projects Shipped"],
    ["7+", "Technologies"],
    ["4", "Certifications"],
    ["∞", "Lines of Passion"],
  ];
  return (
    <SectionWrapper id="about" bg="bg-[#08080C]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <FadeIn>
          <SectionHeader label="WHO I AM" title="About Me" />
          <p className="font-body text-base sm:text-lg text-slate-400 leading-relaxed mb-4">
            Front-end developer with a strong foundation in React, Next.js,
            JavaScript, and TypeScript — passionate about building responsive,
            user-focused web applications.
          </p>
          <p className="font-body text-sm sm:text-base text-slate-500 leading-relaxed mb-9">
            I enjoy turning ideas into clean, functional interfaces. Driven by
            growth, creativity, and attention to detail, I aim to build
            impactful digital experiences and grow as a professional software
            engineer.
          </p>
          <RippleBtn
            onClick={() => scrollTo("contact")}
            className="bg-emerald-500 hover:bg-emerald-400 text-[#08080C] font-mono text-xs font-bold px-7 py-3.5 rounded tracking-widest transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/30 active:scale-95"
          >
            LET'S WORK TOGETHER →
          </RippleBtn>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {stats.map(([n, l]) => (
              <div
                key={l}
                className="bg-emerald-500/4 border border-emerald-500/12 rounded-xl p-5 sm:p-6 text-center hover:bg-emerald-500/8 hover:border-emerald-500/28 hover:-translate-y-1 transition-all duration-200 cursor-default"
              >
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-emerald-400 mb-2">
                  {n}
                </div>
                <div className="font-mono text-[9px] sm:text-[10px] text-slate-500 tracking-widest">
                  {l.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </SectionWrapper>
  );
}

/* ─────────────────────────── CONTACT ─────────────────────────── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [focused, setFocused] = useState(null);
  const [copied, setCopied] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      window.location.href = `mailto:moamenelfateh2@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message + "\n\nFrom: " + form.email)}`;
      setStatus("sent");
    }, 900);
  };

  const fieldClass = (key) =>
    `w-full bg-white/3 border rounded-lg px-4 py-3 text-sm text-slate-200 font-body outline-none transition-all duration-200 placeholder-slate-600
    ${focused === key ? "border-emerald-500/50 bg-emerald-500/4 ring-1 ring-emerald-500/20" : "border-white/8 hover:border-white/14"}`;

  return (
    <SectionWrapper id="contact" bg="bg-[#0A0A0F]">
      <SectionHeader label="LET'S TALK" title="Get In Touch" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Form */}
        <FadeIn delay={0.05}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {[
              {
                key: "name",
                label: "YOUR NAME",
                type: "text",
                ph: "e.g. Ahmed Hassan",
              },
              {
                key: "email",
                label: "EMAIL ADDRESS",
                type: "email",
                ph: "your@email.com",
              },
            ].map((f) => (
              <div key={f.key}>
                <label className="font-mono text-[10px] tracking-[.14em] text-slate-500 block mb-2">
                  {f.label}
                </label>
                <input
                  required
                  type={f.type}
                  placeholder={f.ph}
                  value={form[f.key]}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, [f.key]: e.target.value }))
                  }
                  onFocus={() => setFocused(f.key)}
                  onBlur={() => setFocused(null)}
                  className={fieldClass(f.key)}
                />
              </div>
            ))}
            <div>
              <label className="font-mono text-[10px] tracking-[.14em] text-slate-500 block mb-2">
                MESSAGE
              </label>
              <textarea
                required
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                value={form.message}
                onChange={(e) =>
                  setForm((p) => ({ ...p, message: e.target.value }))
                }
                onFocus={() => setFocused("msg")}
                onBlur={() => setFocused(null)}
                className={`${fieldClass("msg")} resize-y min-h-30`}
              />
            </div>

            <button
              type="submit"
              disabled={status !== "idle"}
              className={`w-full font-mono text-xs font-bold tracking-widest py-3.5 rounded transition-all duration-300 flex items-center justify-center gap-2
              ${
                status === "sent"
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 cursor-default"
                  : "bg-emerald-500 hover:bg-emerald-400 text-[#08080C] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/30 active:scale-[.98]"
              }`}
            >
              {status === "sending" && (
                <span
                  className="w-3.5 h-3.5 border-2 border-current/30 border-t-current rounded-full"
                  style={{ animation: "spin .7s linear infinite" }}
                />
              )}
              {status === "idle" && "SEND MESSAGE →"}
              {status === "sending" && "OPENING EMAIL..."}
              {status === "sent" && "✓ EMAIL CLIENT OPENED"}
            </button>
          </form>
        </FadeIn>

        {/* Social */}
        <FadeIn delay={0.15}>
          <p className="font-body text-base text-slate-400 leading-relaxed mb-7">
            Whether you have a project in mind, a role to fill, or just want to
            connect — my inbox is always open.
          </p>
          <div className="flex flex-col gap-3">
            {SOCIAL.map((s) => {
              const isPhone = s.isPhone;
              const handlePhoneClick = (e) => {
                if (isPhone) {
                  e.preventDefault();
                  navigator.clipboard.writeText(s.sub);
                  setCopied(s.label);
                  setTimeout(() => setCopied(null), 2000);
                }
              };
              return (
                <div
                  key={s.label}
                  onClick={isPhone ? handlePhoneClick : undefined}
                  className={isPhone ? "cursor-pointer" : ""}
                >
                  <a
                    href={s.href || "#"}
                    target={!isPhone ? "_blank" : undefined}
                    rel={!isPhone ? "noreferrer" : undefined}
                    className="flex items-center gap-4 p-4 bg-white/2 border border-white/6 rounded-xl hover:bg-white/4 hover:border-white/12 hover:translate-x-1.5 transition-all duration-200 group"
                  >
                    <span
                      className={`font-mono text-[11px] px-2.5 py-1.5 rounded border shrink-0 ${s.color}`}
                    >
                      {s.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="font-body text-sm font-medium text-slate-300">
                        {s.label}
                      </p>
                      <p className="font-mono text-[10px] text-slate-600 truncate mt-0.5">
                        {s.sub}
                      </p>
                    </div>
                    <span className="ml-auto text-slate-600 group-hover:text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 text-base">
                      {isPhone && copied === s.label
                        ? "✓"
                        : isPhone
                          ? "🗐"
                          : "↗"}
                    </span>
                  </a>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </SectionWrapper>
  );
}

/* ─────────────────────────── FOOTER ─────────────────────────── */
function Footer() {
  return (
    <footer className="bg-[#08080C] border-t border-white/5 py-6 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-slate-600">
          © {new Date().getFullYear()} Moamen MohamedElfateh · Built with React
          + Tailwind
        </p>
        <button
          onClick={() => scrollTo("hero")}
          className="font-mono text-[11px] text-emerald-500/50 hover:text-emerald-400 transition-colors duration-200"
        >
          ↑ back to top
        </button>
      </div>
    </footer>
  );
}

/* ─────────────────────────── ROOT ─────────────────────────── */
export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#08080C] text-slate-100">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
