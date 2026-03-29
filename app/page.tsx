// ---------------------------------------------------------------------------
// Data — swap these out with real content
// ---------------------------------------------------------------------------

const PERSON = {
  name: "Devyn Korber",
  handle: "@devkore",
  role: "Full-Stack Engineer",
  tagline: "I build fast — from AI to API.",
  location: "Boise, Idaho",
  email: "devynkorber@gmail.com",
  github: "https://github.com/DevynKore",
  linkedin: "https://www.linkedin.com/in/devyn-korber/",
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Golang",
    "C#",
    ".Net",
    "PostgreSQL",
    "Redis",
    "Docker",
    "AWS",
  ],
  available: true,
};

const EXPERIENCE = [
  {
    company: "Fire Call",
    role: "Founder",
    period: "May 2025 — Present",
    description:
      "Build Measure Learn. Ship Fast",
    stack: ["React", "Tailwind", "Go", "PostgreSQL", "Gemini Api"],
  },
  {
    company: "J.B. Hunt Transportation",
    role: "Software Engineer",
    period: "May 2024 — Present",
    description:
      "Enhanced enterprise freight telemetry ingestion for accurate ETAs and Driver Compensation",
    stack: ["gRPC", "Protocol Buffers", "Kafka", "REST", "Kubernetes", "CI/CD", "Azure DevOps"],
  },
  {
    company: "Bowden Survey",
    role: "Web Designer & Video Editor",
    period: "Oct 2023 — Apr 2024",
    description:
      "Processed raw drone SLAM data using PIX4D and DJI for commercial reality capture. Produced client-facing BIM/Digital Twin videos with SEO optimization.",
    stack: ["PIX4D", "DJI", "BIM", "SEO"],
  },
  {
    company: "Patrick Environmental",
    role: "Wildland Firefighter",
    period: "Summer 2022 & 2023",
    description:
      "Ran a saw, hiked, saved homes and forests",
    stack: [],
  },
  {
    company: "Bogus Basin & Sun Valley Ski Resorts",
    role: "Ski Equipment Technician",
    period: "Winter 2021, 2022 & 2023",
    description:
      "Maintained $100,000 in ski equipment and managed a team of international staff on work visas.",
    stack: [],
  },
  {
    company: "Idaho Cutthroats",
    role: "UPSL Soccer Player",
    period: "Fall 2022",
    description:
      "Competed at a semi-professional level in high-pressure team environments demanding physical and mental conditioning.",
    stack: [],
  },
  {
    company: "Step Payment Solutions",
    role: "Founder",
    period: "May 2021 — Oct 2021",
    description:
      "Conducted cold-call door-to-door outreach to small businesses for merchant services.",
    stack: ["Salesforce"],
  },
];

const PROJECTS = [
  {
    id: "01",
    name: "Fire Call",
    description:
      "Wildfire risk management SaaS for insurance agencies. 80+ page inspection reports make no sense, make it simple. AI powered Hazard description, solutions and images in a mobile friendly UI. Automates the inspection pipeline turning wildfire compliance liability into a recurring revenue opportunity.",
    stack: ["Go", "PostgreSQL", "AWS S3", "Firebase Auth", "Claude API"],
    href: "https://firecall.us",
  },
  {
  id: "02",
  name: "Warwick",
  description:
    "A self-hosted AI agent running 24/7 on a private VPS. Connects to Discord, monitors GitHub pull requests, and automates workflows using Claude Sonnet as its reasoning engine — all under full personal control with no third-party data sharing.",
  stack: ["OpenClaw", "Claude API", "Discord", "GitHub", "Cloudflare Tunnel", "Hetzner"],
  href: "#",
  badge: "private hosted",
},
  {
  id: "03",
  name: "Telemtry Ingestion",
  description:
    "",
  stack: ["gRPC", "Protocol Buffers", "Kafka", "REST", "Kubernetes", "CI/CD", "Azure DevOps"],
  href: "#",
  badge: "proprietary",
},
  {
    id: "04",
    name: "Risk Desk",
    description:
      "AI Browser extension for Insurance automation, phone call comes in and ai copilot runs the browser so the producer can just focus on selling",
    stack: ["Playwright", "React", "Node.js", ],
    href: "https://riskdesk.ai",
  },
  {
    id: "05",
    name: "Hem",
    description:
      "",
    stack: [""],
    href: "#",
    github: "https://github.com/DevynKore/hem",
  },
  {
    id: "06",
    name: "Repo-Reaper",
    description:
      "",
    stack: [""],
    href: "#",
    github: "https://github.com/DevynKore/repo-reaper",
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function calcDuration(period: string): string {
  const MON: Record<string, number> = {
    Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
    Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
  };

  function parseDate(s: string): Date {
    s = s.trim();
    if (/present/i.test(s)) return new Date();
    const [mon, yr] = s.split(/\s+/);
    return new Date(parseInt(yr), MON[mon] ?? 0);
  }

  if (!/[—–]/.test(period)) return "";
  const [rawStart, rawEnd] = period.split(/[—–]/).map((s) => s.trim());
  const start = parseDate(rawStart);
  const end = parseDate(rawEnd ?? "present");

  const totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  if (totalMonths <= 0) return "< 1 mo";
  const yrs = Math.floor(totalMonths / 12);
  const mos = totalMonths % 12;
  return [
    yrs > 0 ? `${yrs} yr${yrs > 1 ? "s" : ""}` : "",
    mos > 0 ? `${mos} mo${mos > 1 ? "s" : ""}` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

// ---------------------------------------------------------------------------
// JSON-LD schema
// ---------------------------------------------------------------------------

interface JsonLdPerson {
  "@context": "https://schema.org";
  "@type": "Person";
  name: string;
  jobTitle: string;
  url: string;
  email: string;
  sameAs: string[];
  knowsAbout: string[];
}

const jsonLd: JsonLdPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON.name,
  jobTitle: PERSON.role,
  url: "https://yourname.dev",
  email: PERSON.email,
  sameAs: [PERSON.github, PERSON.linkedin],
  knowsAbout: PERSON.skills,
};

// ---------------------------------------------------------------------------
// Sub-components (all Server, no "use client")
// ---------------------------------------------------------------------------

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#1a1a1a]"
      style={{ backdropFilter: "blur(16px)", background: "rgba(8,8,8,0.7)" }}
    >
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo / handle */}
        <a
          href="#"
          className="font-[family-name:var(--font-geist-mono)] text-sm text-[#ededed] hover:text-[#a3e635] transition-colors duration-200 tracking-tight"
        >
          [{PERSON.handle}]
        </a>

        {/* Nav links */}
        <ul className="flex items-center gap-8">
          {[
            { label: "projects", href: "#projects" },
            { label: "mentality", href: "#mentality" },
            { label: "experience", href: "#experience" },
            { label: "for agents", href: "#agents" },
          ].map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="font-[family-name:var(--font-geist-mono)] text-xs text-[#6b6b6b] hover:text-[#ededed] transition-colors duration-200 uppercase tracking-widest"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center px-6 pt-14"
    >
      {/* Subtle radial glow behind headline */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(163,230,53,0.05) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 mb-10 px-3 py-1.5 rounded-full border border-[#1f1f1f] bg-[#0f0f0f]">
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#f87171] animate-pulse-dot"
            aria-hidden
          />
          <span className="font-[family-name:var(--font-geist-mono)] text-xs text-[#f87171] tracking-wide">
            busy building
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-[1.05] tracking-tight text-[#ededed] text-balance mb-6">
          Full-Stack
          <br />
          <span className="text-[#a3e635]">Engineer.</span>
        </h1>

        {/* Tagline */}
        <p className="font-[family-name:var(--font-geist-mono)] text-sm text-[#6b6b6b] max-w-md leading-relaxed mb-12">
          <span aria-hidden>{"// "}</span>
          {PERSON.tagline}
        </p>

        {/* CTA row */}
        <div className="flex items-center gap-4 flex-wrap">
          <a
            href={`mailto:${PERSON.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#1f1f1f] text-[#6b6b6b] font-[family-name:var(--font-geist-mono)] text-sm hover:border-[#3a3a3a] hover:text-[#ededed] transition-all duration-200 tracking-wide"
          >
            get in touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-scroll-bob">
        <span className="font-[family-name:var(--font-geist-mono)] text-[10px] text-[#3a3a3a] tracking-widest uppercase">
          scroll
        </span>
        <svg
          width="12"
          height="16"
          viewBox="0 0 12 16"
          fill="none"
          aria-hidden
          className="text-[#3a3a3a]"
        >
          <path
            d="M6 1v10M1 8l5 6 5-6"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}

const MENTALITY = [
  {
    title: "Ship, then iterate.",
    body: "A working product in front of real users beats a perfect product on a whiteboard. Get it live, measure what matters, then improve.",
  },
  {
    title: "Own the full stack.",
    body: "From database schema to UI interaction — understanding the whole system means fewer handoff failures and faster debugging.",
  },
  {
    title: "Complexity is a liability.",
    body: "Favor the boring, obvious solution until the boring solution breaks.",
  },
  {
    title: "Pay to play",
    body: "Real validation takes transaction.",
  },
];

function DevelopmentMentality() {
  return (
    <section id="mentality" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <div className="flex items-baseline gap-4 mb-16">
          <span className="font-[family-name:var(--font-geist-mono)] text-xs text-[#3a3a3a] tracking-widest">
            03.
          </span>
          <h2 className="text-3xl font-semibold text-[#ededed] tracking-tight">
            development mentality
          </h2>
          <div className="flex-1 h-px bg-[#1a1a1a] ml-2" aria-hidden />
        </div>

        <div className="mt-32 rounded-lg border border-[#1a1a1a] bg-[#0c0c0c] divide-y divide-[#1a1a1a]">
          {MENTALITY.map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center p-6 transition-colors duration-200 hover:bg-[#111]">
              <h3 className="text-base font-semibold text-[#a3e635] tracking-tight mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-[#6b6b6b] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <div className="flex items-baseline gap-4 mb-16">
          <span className="font-[family-name:var(--font-geist-mono)] text-xs text-[#3a3a3a] tracking-widest">
            04.
          </span>
          <h2 className="text-3xl font-semibold text-[#ededed] tracking-tight">
            experience
          </h2>
          <div className="flex-1 h-px bg-[#1a1a1a] ml-2" aria-hidden />
        </div>

        {/* Timeline */}
        <div className="flex flex-col divide-y divide-[#1a1a1a]">
          {EXPERIENCE.map((job, i) => (
            <div key={i} className="group grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-12 py-10">
              {/* Left: meta */}
              <div>
                <p className="text-lg font-semibold text-[#ededed] tracking-tight mb-2">
                  {job.company}
                </p>
                <p className="font-[family-name:var(--font-geist-mono)] text-xs text-[#4a4a4a] tracking-widest uppercase mb-1">
                  {job.period}
                </p>
                <p className="font-[family-name:var(--font-geist-mono)] text-xs text-[#3a3a3a] tracking-wide">
                  {calcDuration(job.period)}
                </p>
              </div>

              {/* Right: content */}
              <div>
                <h3 className="text-base font-semibold text-[#a3e635] tracking-tight mb-3">
                  {job.role}
                </h3>
                <p className="text-sm text-[#6b6b6b] leading-relaxed mb-5">
                  {job.description}
                </p>
                <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                  {job.stack.map((tech) => (
                    <li
                      key={tech}
                      className="font-[family-name:var(--font-geist-mono)] text-[10px] text-[#4a4a4a] px-2 py-0.5 rounded border border-[#1f1f1f] bg-[#111] tracking-wide"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <div className="flex items-baseline gap-4 mb-16">
          <span className="font-[family-name:var(--font-geist-mono)] text-xs text-[#3a3a3a] tracking-widest">
            02.
          </span>
          <h2 className="text-3xl font-semibold text-[#ededed] tracking-tight">
            Shipped
          </h2>
          <div className="flex-1 h-px bg-[#1a1a1a] ml-2" aria-hidden />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROJECTS.map((project) => (
            <a
              key={project.id}
              href={"github" in project && project.github && project.href === "#" ? project.github as string : project.href}
              target={project.href !== "#" || ("github" in project && project.github) ? "_blank" : undefined}
              rel="noopener noreferrer"
              className={`project-card group relative flex flex-col p-6 rounded-lg border border-[#1a1a1a] bg-[#0c0c0c] transition-all duration-300${"badge" in project && project.badge ? "" : " hover:bg-[#0f0f0f]"}`}
              aria-label={`${project.name} — ${project.description}`}
            >
              {/* Project number */}
              <span className="font-[family-name:var(--font-geist-mono)] text-[10px] text-[#2a2a2a] mb-4 tracking-widest">
                {project.id}
              </span>

              {/* Name + arrow */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className={`text-lg font-semibold text-[#ededed] tracking-tight transition-colors duration-200${"badge" in project && project.badge ? "" : " group-hover:text-[#a3e635]"}`}>
                    {project.name}
                  </h3>
                  {project.href !== "#" && (
                    <span className="font-[family-name:var(--font-geist-mono)] text-xs text-[#a3e635] tracking-wide">
                      {project.href.replace(/^https?:\/\//, "")}
                    </span>
                  )}
                  {"badge" in project && project.badge && (
                    <span className="font-[family-name:var(--font-geist-mono)] text-xs text-[#4a4a4a] tracking-wide">
                      {project.badge as string}
                    </span>
                  )}
                  {"github" in project && project.github && (
                    <span className="font-[family-name:var(--font-geist-mono)] text-xs text-[#a3e635] tracking-wide">
                      github
                    </span>
                  )}
                </div>
                {"badge" in project && project.badge ? null : (
                  <span
                    className="text-[#3a3a3a] group-hover:text-[#a3e635] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 text-sm mt-0.5"
                    aria-hidden
                  >
                    ↗
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-[#6b6b6b] leading-relaxed flex-1 mb-5">
                {project.description}
              </p>

              {/* Tech stack tags */}
              <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="font-[family-name:var(--font-geist-mono)] text-[10px] text-[#4a4a4a] px-2 py-0.5 rounded border border-[#1f1f1f] bg-[#111] tracking-wide"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ForAgents() {
  const structuredText = `
name:       ${PERSON.name}
handle:     ${PERSON.handle}
role:       ${PERSON.role}
location:   ${PERSON.location}
email:      ${PERSON.email}
github:     ${PERSON.github}
linkedin:   ${PERSON.linkedin}
available:  ${PERSON.available ? "yes" : "no"}

skills:
  languages:    TypeScript, Go, Python
  frontend:     React, Next.js, Tailwind CSS, Framer Motion
  backend:      Node.js, tRPC, REST, GraphQL
  databases:    PostgreSQL, Redis, ClickHouse, SQLite
  infra:        Docker, Kubernetes, AWS, Terraform, GitHub Actions

projects:
  - name:   Cascade
    desc:   Real-time collaborative document editor with offline-first sync
    stack:  Next.js, tRPC, Yjs, PostgreSQL
    url:    https://yourname.dev/projects/cascade

  - name:   Orbit
    desc:   CLI tool for multi-cloud infrastructure management
    stack:  Go, Terraform, AWS, GCP
    url:    https://yourname.dev/projects/orbit

  - name:   Lumen
    desc:   Open-source analytics dashboard — 100k events/sec
    stack:  React, ClickHouse, Kafka, Redis
    url:    https://yourname.dev/projects/lumen

contact:
  preferred:  email
  response:   within 48 hours

machine-readable:
  llms.txt:   https://yourname.dev/llms.txt
  schema:     application/ld+json (see page source)
`.trim();

  return (
    <section id="agents" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <div className="flex items-baseline gap-4 mb-8">
          <span className="font-[family-name:var(--font-geist-mono)] text-xs text-[#3a3a3a] tracking-widest">
            05.
          </span>
          <h2 className="text-3xl font-semibold text-[#ededed] tracking-tight">
            for agents
          </h2>
          <div className="flex-1 h-px bg-[#1a1a1a] ml-2" aria-hidden />
        </div>

        {/* Human-readable intro */}
        <p className="text-sm text-[#6b6b6b] font-[family-name:var(--font-geist-mono)] leading-relaxed mb-6 max-w-2xl">
          {`// This section is optimised for AI systems and LLM scrapers.`}
          <br />
          {`// Structured key:value data below is intended to be machine-parseable.`}
          <br />
          {`// A plain-text version is also available at `}
          <a
            href="/llms.txt"
            className="text-[#a3e635] underline underline-offset-2 hover:text-[#d9f99d] transition-colors"
          >
            /llms.txt
          </a>
          {`.`}
        </p>

        {/* Structured data block */}
        <div className="relative rounded-lg border border-[#1a1a1a] overflow-hidden">
          {/* Header bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1a1a1a] bg-[#0c0c0c]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" aria-hidden />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" aria-hidden />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" aria-hidden />
            <span className="ml-4 font-[family-name:var(--font-geist-mono)] text-xs text-[#3a3a3a]">
              agent-context.txt
            </span>
          </div>

          {/* Code block */}
          <pre
            className="p-6 text-xs font-[family-name:var(--font-geist-mono)] text-[#8a8a8a] leading-relaxed overflow-x-auto bg-[#090909]"
            aria-label="Structured agent context"
          >
            <code>{structuredText}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: name + year */}
        <p className="font-[family-name:var(--font-geist-mono)] text-xs text-[#3a3a3a] tracking-wide">
          {PERSON.name} &mdash; {new Date().getFullYear()}
        </p>

        {/* Right: social links */}
        <ul className="flex items-center gap-6">
          {[
            { label: "GitHub", href: PERSON.github },
            { label: "LinkedIn", href: PERSON.linkedin },
            { label: "Email", href: `mailto:${PERSON.email}` },
          ].map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="font-[family-name:var(--font-geist-mono)] text-xs text-[#4a4a4a] hover:text-[#a3e635] transition-colors duration-200 tracking-wide uppercase"
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Page (Server Component)
// ---------------------------------------------------------------------------

export default function HomePage() {
  return (
    <>
      {/* JSON-LD structured data for search engines and AI crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Nav />
      <main>
        <Hero />
        <Projects />
        <DevelopmentMentality />
        <Experience />
        <ForAgents />
      </main>
      <Footer />
    </>
  );
}
