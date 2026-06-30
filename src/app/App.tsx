import { useState } from "react";
import {
  ArrowRight, Mail, Linkedin, Facebook, Github, ExternalLink,
  Calendar, Inbox, FileText, Globe, Users, Search, Menu, X,
} from "lucide-react";

const ABOUT_IMG = "/profile.png";

const projects = [
  {
    title: "Marketing & Admin Support — LetzMarket",
    tag: "Administrative Support",
    year: "2025",
    impact: "Operations & branding support",
    impactColor: "#4f6d5a",
    desc: "Supported marketing campaigns and content creation across social media, web, and print for a Canada-based digital marketing team (remote). Collaborated with the creative team to keep branding consistent and managed administrative tasks that kept day-to-day operations running smoothly.",
    tools: ["Google Workspace", "Canva", "Email", "Scheduling", "Admin"],
  },
  {
    title: "Social Media Management — No Boundaries Marketing Group",
    tag: "Social Media Assistance",
    year: "2024–2025",
    impact: "Content scheduling & engagement",
    impactColor: "#c08a2d",
    desc: "Designed and published content (reels, graphics, stories) using scheduling tools for a US-based marketing group (remote). Monitored engagement, responded to online conversations, and stayed current with social trends and platform updates.",
    tools: ["Canva", "Content Scheduling", "Community Mgmt", "Reels", "Graphics"],
  },
  {
    title: "HR & Recruitment Support — Toyota Butuan City",
    tag: "Recruitment Support",
    year: "2023–2024",
    impact: "Screening & interview coordination",
    impactColor: "#a8341f",
    desc: "Screened resumes and coordinated interviews, conducted initial candidate screenings, and participated in recruitment events and job fairs. Also assisted with HR tasks including payroll support and employee evaluations — strong foundation for scheduling, follow-ups, and organized record-keeping.",
    tools: ["Resume Screening", "Interview Scheduling", "Data Entry", "Payroll", "Records"],
  },
];

const capabilities = [
  {
    icon: Inbox,
    label: "Email & Calendar",
    items: ["Inbox organization & triage", "Drafting & replies", "Calendar management", "Reminders & follow-ups"],
  },
  {
    icon: FileText,
    label: "Data Entry & Admin",
    items: ["Accurate data entry", "Spreadsheets & records", "Document formatting", "General administrative support"],
  },
  {
    icon: Search,
    label: "Web Research",
    items: ["Online research & fact-finding", "Contact & info gathering", "List building", "Summarising findings"],
  },
  {
    icon: Calendar,
    label: "Scheduling & Coordination",
    items: ["Appointment scheduling", "Meeting coordination", "Interview scheduling", "Timezone-aware planning"],
  },
  {
    icon: Globe,
    label: "Social Media Assistance",
    items: ["Canva graphics & visuals", "Content scheduling", "Engagement & replies", "Caption & post drafting"],
  },
  {
    icon: Users,
    label: "Recruitment Support",
    items: ["Resume & application screening", "Candidate communication", "Interview coordination", "Organized record-keeping"],
  },
];

const timeline = [
  { year: "2025", role: "Assistant Marketing Coordinator / Administrative Staff", org: "LetzMarket — Canada (Remote)", note: "Marketing & admin support" },
  { year: "2024–2025", role: "Social Media Manager", org: "No Boundaries Marketing Group — USA (Remote)", note: "Content & engagement" },
  { year: "2023–2024", role: "Human Resource Staff", org: "Toyota Butuan City — Philippines", note: "Recruitment & HR support" },
  { year: "2022", role: "BS Information System", org: "Caraga State University", note: "Graduated" },
];

// Focus areas — how I split my time supporting clients (honest, qualitative)
const focusData = [
  { label: "Email & calendar", color: "#a8341f" },
  { label: "Data entry & research", color: "#c08a2d" },
  { label: "Scheduling & follow-ups", color: "#4f6d5a" },
  { label: "Social media assistance", color: "#3c5a78" },
  { label: "General admin support", color: "#8a6240" },
];

function NavBar({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  const links = ["Work", "Services", "About", "Contact"];
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-[#1c1916]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-14">
        <a
          href="#"
          onClick={() => { setActive("hero"); setMenuOpen(false); }}
          style={{ fontFamily: "'Roboto Slab', serif" }}
          className="text-[#f4ece0] font-bold tracking-tight text-base"
        >
          John Louie <span style={{ color: "#c08a2d" }}>Caparoso</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setActive(l.toLowerCase())}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: active === l.toLowerCase() ? "#c08a2d" : "rgba(241,233,219,0.65)",
                fontSize: "0.72rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                transition: "color 0.2s",
              }}
            >
              {l}
            </a>
          ))}
        </nav>
        <a
          href="mailto:johnlouiecaparoso@gmail.com"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.1em", background: "#a8341f", color: "#fbf6ee" }}
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-[0.4rem] uppercase hover:bg-[#8f2c1a] transition-colors"
        >
          Hire Me <ArrowRight size={12} />
        </a>
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen ? "true" : "false"}
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-[0.4rem] text-[#f4ece0] hover:bg-[rgba(241,233,219,0.08)] transition-colors"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="md:hidden border-t border-border bg-[#1c1916]/98 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => { setActive(l.toLowerCase()); setMenuOpen(false); }}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  color: active === l.toLowerCase() ? "#c08a2d" : "rgba(241,233,219,0.7)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
                className="py-3"
              >
                {l}
              </a>
            ))}
            <a
              href="mailto:johnlouiecaparoso@gmail.com"
              onClick={() => setMenuOpen(false)}
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", letterSpacing: "0.1em", background: "#a8341f", color: "#fbf6ee" }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 mt-2 rounded-[0.4rem] uppercase hover:bg-[#8f2c1a] transition-colors"
            >
              Hire Me <ArrowRight size={12} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-end pb-16 md:pb-24 pt-20 md:pt-14 overflow-hidden" style={{ backgroundColor: "#1c1916" }}>
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(28,25,22,0.97) 0%, rgba(28,25,22,0.85) 55%, rgba(28,25,22,0.7) 100%)" }}
      />
      <div className="relative max-w-6xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-end">
        <div>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.18em", color: "#c08a2d", textTransform: "uppercase" }} className="mb-6">
            &#9632; Available for new clients
          </p>
          <h1 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 800, fontSize: "clamp(2.8rem, 6vw, 5rem)", color: "#f4ece0", lineHeight: 1.08, letterSpacing: "-0.02em" }}>
            Admin off your
            <br />plate, so you
            <br />can <span style={{ color: "#c08a2d" }}>focus</span>.
          </h1>
          <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "rgba(241,233,219,0.7)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "40ch" }} className="mt-6 mb-10">
            I'm John Louie — a detail-oriented virtual assistant handling
            inbox &amp; calendar management, data entry, research, scheduling,
            and client follow-ups so you can stay focused on the work that
            matters.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#work"
              style={{ fontFamily: "'Roboto Slab', serif", background: "#a8341f", color: "#fbf6ee", fontWeight: 600, fontSize: "0.95rem" }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[0.4rem] hover:bg-[#8f2c1a] transition-colors"
            >
              See My Work <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              style={{ fontFamily: "'Libre Franklin', sans-serif", border: "1px solid rgba(241,233,219,0.25)", color: "#f1e9db", fontSize: "0.95rem" }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[0.4rem] hover:border-[rgba(241,233,219,0.5)] transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-4 md:gap-5 md:self-end md:pb-2">
          {[
            { num: "3", label: "Professional roles held" },
            { num: "2", label: "Remote (US & CA) teams" },
            { num: "BS", label: "Information System graduate" },
          ].map((s) => (
            <div key={s.num} className="flex items-baseline gap-4">
              <span style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 800, fontSize: "2.2rem", color: "#c08a2d", letterSpacing: "-0.02em" }}>
                {s.num}
              </span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(241,233,219,0.5)" }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="py-16 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10 md:mb-16">
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a8341f" }} className="mb-3">
            The Work
          </p>
          <h2 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)" }} className="text-foreground">
            Experience Highlights
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group bg-card border border-border rounded-[0.4rem] p-8 flex flex-col gap-4 hover:-translate-y-1 hover:shadow-xl transition-all duration-200"
              style={{ boxShadow: "0 2px 8px rgba(33,28,23,0.07)" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div style={{ background: "rgba(168,52,31,0.08)", border: "1px solid rgba(168,52,31,0.2)", borderRadius: "0.4rem", padding: "0.5rem 0.75rem" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.63rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#a8341f" }}>
                    {p.tag}
                  </span>
                </div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "#6f6354", letterSpacing: "0.06em" }}>{p.year}</span>
              </div>
              <h3 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "1.3rem" }} className="text-foreground">
                {p.title}
              </h3>
              <div>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6f6354" }} className="mb-0.5">
                  Focus
                </p>
                <p style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "1.15rem", color: p.impactColor }}>
                  {p.impact}
                </p>
              </div>
              <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#6f6354", lineHeight: 1.65, fontSize: "0.92rem" }}>
                {p.desc}
              </p>
              <div className="flex flex-wrap gap-2 mt-1">
                {p.tools.map((t) => (
                  <span key={t} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.63rem", letterSpacing: "0.08em", background: "rgba(33,28,23,0.06)", color: "#6f6354", padding: "0.2rem 0.55rem", borderRadius: "0.25rem", border: "1px solid rgba(33,28,23,0.1)" }}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="pt-4 mt-2 border-t border-border">
                <a href="https://www.linkedin.com/in/john-louie-caparoso-0a344a256/" target="_blank" rel="noopener noreferrer" style={{ color: "#a8341f", fontFamily: "'Libre Franklin', sans-serif", fontSize: "0.85rem", fontWeight: 500 }} className="inline-flex items-center gap-1.5 hover:underline">
                  View on LinkedIn <ExternalLink size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Metrics() {
  return (
    <section className="py-16 md:py-28" style={{ background: "#211c17" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c08a2d" }} className="mb-3">
            How I Help
          </p>
          <h2 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#f4ece0" }}>
            Where I Spend My Time
          </h2>
          <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#b3a48d", fontSize: "0.88rem", marginTop: "0.5rem" }}>
            The day-to-day support I provide so you can focus on higher-value work
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="rounded-[0.4rem] p-7 flex flex-col gap-4" style={{ background: "rgba(251,246,238,0.03)", border: "1px solid rgba(241,233,219,0.1)" }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.63rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#c08a2d" }}>
              Core focus areas
            </p>
            <div className="flex flex-col gap-3">
              {focusData.map((d) => (
                <div key={d.label} className="flex items-center gap-3">
                  <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: d.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Libre Franklin', sans-serif", fontSize: "0.92rem", color: "#f1e9db" }}>{d.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[0.4rem] p-7 flex flex-col gap-4" style={{ background: "rgba(251,246,238,0.03)", border: "1px solid rgba(241,233,219,0.1)" }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.63rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#c08a2d" }}>
              What you can expect
            </p>
            <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#b3a48d", fontSize: "0.92rem", lineHeight: 1.7 }}>
              Detail-oriented, organized, and reliable support. I keep clear
              communication, follow through on tasks, and adapt quickly to your
              tools and workflow — whether that's managing an inbox, entering
              data accurately, researching online, or coordinating schedules and
              follow-ups across time zones.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: "3", label: "Roles held" },
            { num: "2", label: "Remote teams (US, CA)" },
            { num: "BS", label: "Information System degree" },
            { num: "PH", label: "Based in Agusan del Norte" },
          ].map((s) => (
            <div key={s.label} className="rounded-[0.4rem] p-6" style={{ background: "rgba(251,246,238,0.04)", border: "1px solid rgba(241,233,219,0.1)" }}>
              <p style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 800, fontSize: "1.9rem", color: "#c08a2d", letterSpacing: "-0.02em", lineHeight: 1 }} className="mb-2">
                {s.num}
              </p>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.13em", textTransform: "uppercase", color: "#b3a48d" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-16 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10 md:mb-16">
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a8341f" }} className="mb-3">
            The Services
          </p>
          <h2 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)" }} className="text-foreground">
            Services
            <br />I Offer
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {capabilities.map((cap) => (
            <div key={cap.label} className="bg-card border border-border rounded-[0.4rem] p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex items-center justify-center w-8 h-8 rounded-[0.35rem]" style={{ background: "rgba(168,52,31,0.1)", color: "#a8341f" }}>
                  <cap.icon size={16} />
                </span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.13em", textTransform: "uppercase", color: "#a8341f" }}>
                  {cap.label}
                </span>
              </div>
              <ul className="flex flex-col gap-2">
                {cap.items.map((item) => (
                  <li key={item} style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#6f6354", fontSize: "0.88rem" }} className="flex items-start gap-2">
                    <span style={{ color: "#c08a2d", fontSize: "0.5rem", marginTop: "0.4rem", flexShrink: 0 }}>&#9632;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Developing() {
  const items = [
    {
      title: "No-code automation",
      color: "#a8341f",
      desc: "Learning Zapier and Make to streamline repetitive tasks — automatic reminders, data syncing, and simple workflows that save clients time.",
    },
    {
      title: "AI-assisted research & drafting",
      color: "#c08a2d",
      desc: "Using AI tools (ChatGPT, Claude) to research faster and draft clearer emails, summaries, and documents — always reviewed for accuracy.",
    },
    {
      title: "Data tools",
      color: "#4f6d5a",
      desc: "Expanding Excel and Google Sheets skills for cleaner data entry, tracking, and simple reporting.",
    },
  ];

  return (
    <section className="py-16 md:py-28 border-t border-border" style={{ background: "#fbf6ee" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10 md:mb-16">
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a8341f" }} className="mb-3">
            Currently Developing
          </p>
          <h2 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)" }} className="text-foreground">
            Growing My Toolkit
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((q) => (
            <div
              key={q.title}
              className="bg-card border border-border rounded-[0.4rem] p-7 flex flex-col gap-5 hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
              style={{ boxShadow: "0 2px 8px rgba(33,28,23,0.06)" }}
            >
              <div
                style={{
                  width: "2rem",
                  height: "3px",
                  background: q.color,
                  borderRadius: "2px",
                }}
              />
              <h3 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "1.15rem", color: "#211c17" }}>
                {q.title}
              </h3>
              <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#3a3228", lineHeight: 1.75, fontSize: "0.92rem" }}>
                {q.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-16 md:py-28 bg-background border-t border-border overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-10 md:gap-16 items-center">
          <div className="relative max-w-md mx-auto md:max-w-none md:mx-0 w-full">
            <div className="aspect-[4/5] rounded-[0.4rem] overflow-hidden" style={{ background: "#d4c9b8" }}>
              <img
                src={ABOUT_IMG}
                alt="John Louie Caparoso"
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className="absolute -bottom-4 right-2 md:-bottom-5 md:-right-5 rounded-[0.4rem] px-5 py-4"
              style={{ background: "#a8341f", color: "#fbf6ee", fontFamily: "'Roboto Slab', serif", fontWeight: 700, boxShadow: "0 8px 32px rgba(168,52,31,0.35)" }}
            >
              <div style={{ fontSize: "2rem", letterSpacing: "-0.02em" }}>VA</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(251,246,238,0.8)" }}>
                Virtual Assistant
              </div>
            </div>
          </div>

          <div>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a8341f" }} className="mb-3">
              The Assistant
            </p>
            <h2 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 2.6rem)" }} className="text-foreground mb-6">
              The work behind
              <br />the work, done right.
            </h2>
            <div style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#6f6354", lineHeight: 1.8, fontSize: "0.95rem" }} className="space-y-4 mb-10">
              <p>
                I'm John Louie Caparoso, a detail-oriented virtual assistant based
                in Agusan del Norte, Philippines. My experience spans marketing
                coordination, social media management, and HR recruitment — roles
                built on organization, clear communication, and reliable follow-through.
              </p>
              <p>
                I've supported remote teams in the US and Canada, handling
                administrative tasks, content scheduling, data entry, and
                coordination. With a background in HR, I'm comfortable screening,
                scheduling, and keeping records accurate and up to date.
              </p>
              <p>
                I communicate clearly in professional English, adapt quickly to new
                tools, and treat client work with care and confidentiality. My goal
                is simple: take the routine admin and coordination off your plate so
                you can focus on what matters most.
              </p>
            </div>
            <div className="border-t border-border pt-8">
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.63rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#6f6354" }} className="mb-5">
                Background
              </p>
              <div className="space-y-5">
                {timeline.map((t) => (
                  <div key={t.year} className="flex items-start gap-5">
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#c08a2d", letterSpacing: "0.06em", minWidth: "7rem", paddingTop: "0.1rem" }}>
                      {t.year}
                    </span>
                    <div>
                      <div style={{ fontFamily: "'Libre Franklin', sans-serif", fontWeight: 600, fontSize: "0.92rem", color: "#211c17" }}>{t.role}</div>
                      <div style={{ fontFamily: "'Libre Franklin', sans-serif", fontSize: "0.83rem", color: "#6f6354" }}>{t.org} · {t.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16 md:py-28 border-t border-border" style={{ background: "#fbf6ee" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a8341f" }} className="mb-3">
            Let's Talk
          </p>
          <h2 style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)" }} className="text-foreground mb-4">
            Let's take the admin
            <br />off your plate.
          </h2>
          <p style={{ fontFamily: "'Libre Franklin', sans-serif", color: "#6f6354", fontSize: "0.95rem", lineHeight: 1.75, maxWidth: "44ch" }} className="mb-10">
            I'm available for new clients. If you need reliable, organized help
            with your inbox, calendar, data entry, research, scheduling, or
            general admin — send me a message and let's talk about how I can
            support you.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {[
              { label: "Availability", value: "Open for clients" },
              { label: "Work style", value: "Remote" },
              { label: "Based in", value: "Agusan del Norte, PH" },
            ].map((s) => (
              <div key={s.label} className="rounded-[0.4rem] p-4" style={{ border: "1px solid rgba(33,28,23,0.14)", background: "#fbf6ee" }}>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6f6354" }} className="mb-1">
                  {s.label}
                </p>
                <p style={{ fontFamily: "'Roboto Slab', serif", fontWeight: 700, fontSize: "1.05rem", color: "#211c17" }}>{s.value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <a
              href="mailto:johnlouiecaparoso@gmail.com"
              style={{ fontFamily: "'Roboto Slab', serif", background: "#a8341f", color: "#fbf6ee", fontWeight: 600, fontSize: "0.95rem" }}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[0.4rem] hover:bg-[#8f2c1a] transition-colors"
            >
              <Mail size={16} /> Email Me
            </a>
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontFamily: "'Libre Franklin', sans-serif", border: "1px solid rgba(33,28,23,0.2)", color: "#211c17", fontSize: "0.9rem" }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[0.4rem] hover:border-[rgba(33,28,23,0.4)] transition-colors"
            >
              View My Resume
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {[
              { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/john-louie-caparoso-0a344a256/" },
              { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/louiecaparoso4" },
              { icon: Github, label: "GitHub", href: "https://github.com/johnlouiecaparoso" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} style={{ color: "#6f6354" }} className="flex items-center gap-2 hover:text-foreground transition-colors">
                <s.icon size={18} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase" }} className="hidden sm:block">
                  {s.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-7" style={{ background: "#1c1916" }}>
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(241,233,219,0.35)" }}>
          © 2025 John Louie Caparoso · Magallanes, Agusan del Norte, PH
        </span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.1em", color: "rgba(241,233,219,0.25)" }}>
          Virtual Assistant · Admin · Coordination
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("hero");

  return (
    <div className="min-h-screen bg-background overflow-x-hidden" style={{ fontFamily: "'Libre Franklin', sans-serif" }}>
      <NavBar active={active} setActive={setActive} />
      <Hero />
      <Work />
      <Metrics />
      <Services />
      <Developing />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
