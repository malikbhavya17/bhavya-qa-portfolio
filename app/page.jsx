"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Check, Code2, Copy, Database, Download, ExternalLink, Github,
  Linkedin, Mail, Menu, MonitorSmartphone, Network, Phone, RotateCcw, ShieldCheck,
  Terminal, X, Zap,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────
// Edit your details here. Anything starting with "TODO" or
// "YOUR_" is a placeholder that must be replaced before publishing.
// ─────────────────────────────────────────────────────────────
const profile = {
  name: "Bhavya Malik",
  initials: "BM",
  role: "QA Automation Engineer",
  location: "Delhi NCR, India · Open to international remote opportunities",
  email: "YOUR_EMAIL@example.com", // TODO: your professional email
  phone: "", // TODO (optional): e.g. "+91 98xxxxxxx". Leave "" to hide the phone card.
  linkedin: "https://www.linkedin.com/in/YOUR-LINKEDIN", // TODO: your LinkedIn URL
  github: "https://github.com/YOUR-GITHUB", // TODO: your GitHub URL
  resume: "/resume.pdf", // TODO: put your CV at public/resume.pdf
  experience: "4+ years",
};

// Small numbers shown in the hero.
const heroStats = [
  { value: "4", suffix: "+", label: "Years in QA" },
  { value: "5", suffix: "", label: "Testing areas" },
  { value: "Web", suffix: "+", label: "Mobile platforms" },
];

// The animated "test runner" card in the hero.
const runnerChecks = [
  { label: "Login & session flows", tag: "e2e" },
  { label: "REST API responses", tag: "api" },
  { label: "Database matches UI", tag: "sql" },
  { label: "iOS & Android layouts", tag: "mobile" },
  { label: "Regression suite in CI", tag: "ci" },
];

const skills = [
  { title: "Automation", items: ["Playwright", "JavaScript", "Page Object Model", "Data-driven testing", "Reusable test utilities", "Parallel execution"] },
  { title: "Testing", items: ["Functional testing", "Regression testing", "Smoke testing", "End-to-end testing", "Exploratory testing", "Mobile testing"] },
  { title: "API & Data", items: ["Postman", "REST API validation", "SQL", "Database validation", "JSON / CSV test data"] },
  { title: "Tools & Delivery", items: ["Jira", "Azure DevOps", "GitHub", "Jenkins", "GitHub Actions", "Azure CI/CD"] },
];

// level: "Daily" | "Regular" | "Learning". Set each one honestly.
const tools = [
  { name: "Playwright", use: "UI and end-to-end automation", level: "Daily", icon: Code2 },
  { name: "JavaScript", use: "Test code, helpers and utilities", level: "Daily", icon: Terminal },
  { name: "Postman", use: "REST API validation", level: "Daily", icon: Network },
  { name: "SQL", use: "Database and data checks", level: "Daily", icon: Database },
  { name: "Jira & Azure DevOps", use: "Defects, stories and sprint tracking", level: "Daily", icon: BriefcaseBusiness },
  { name: "GitHub Actions & Jenkins", use: "Running suites in CI/CD pipelines", level: "Regular", icon: Zap },
];

// bug: a real (anonymised) bug you found. Recruiters love these, so make them specific.
const projects = [
  {
    id: "framework", number: "01", category: "Automation", title: "Playwright Automation Framework",
    summary: "A maintainable end-to-end automation approach built around reusable page objects and data-driven test execution.",
    tags: ["Playwright", "JavaScript", "POM", "JSON / CSV"],
    details: ["Organized tests, page objects, utilities, configuration and test data into clear layers.", "Used reusable locators and shared actions to reduce duplication and simplify maintenance.", "Supported tagged execution for smoke and regression coverage.", "Designed for parallel execution, trace-based debugging and HTML / Allure reporting."],
    bug: {
      issue: "TODO: What went wrong? e.g. a test that passed locally but failed randomly in CI.",
      found: "TODO: How you tracked it down, e.g. Playwright traces showed a race with a slow API call.",
      outcome: "TODO: What changed, e.g. replaced fixed waits with web-first assertions; flaky failures dropped to zero.",
    },
    icon: Code2,
  },
  {
    id: "api", number: "02", category: "API Testing", title: "API Validation Suite",
    summary: "A structured API testing approach covering response correctness, negative paths and service-level checks.",
    tags: ["Postman", "REST API", "JSON", "Assertions"],
    details: ["Validated status codes, response payloads, headers and key business rules.", "Covered positive, negative, boundary and invalid-input scenarios.", "Organized repeatable requests and environment-specific variables.", "Connected API findings with end-to-end user workflows."],
    bug: {
      issue: "TODO: e.g. an endpoint returned 200 OK for invalid input instead of a 400 error.",
      found: "TODO: e.g. found while running boundary-value cases in Postman.",
      outcome: "TODO: e.g. validation added on the server before release; prevented bad data being saved.",
    },
    icon: Network,
  },
  {
    id: "mobile", number: "03", category: "Mobile QA", title: "Cross-device Mobile Testing",
    summary: "Practical mobile quality checks across iOS, Android, tablets and simulators.",
    tags: ["iOS", "Android", "iPad", "Responsive UI"],
    details: ["Checked core user journeys across supported devices and screen sizes.", "Validated layouts, navigation, input behaviour and device-specific interactions.", "Covered functional, regression and exploratory scenarios.", "Documented reproducible defects with clear evidence and expected results."],
    bug: {
      issue: "TODO: e.g. the checkout button was hidden behind the keyboard on smaller iPhones.",
      found: "TODO: e.g. exploratory testing on an iPhone SE simulator.",
      outcome: "TODO: e.g. layout fixed before release; no user complaints on small screens.",
    },
    icon: MonitorSmartphone,
  },
  {
    id: "data", number: "04", category: "Data & Quality", title: "Database and Workflow Validation",
    summary: "Data-focused testing to verify that application workflows produce accurate and consistent results.",
    tags: ["SQL", "Jira", "Workflow QA", "Regression"],
    details: ["Used SQL queries to validate records and investigate data mismatches.", "Checked end-to-end workflows across UI and database layers.", "Translated requirements and acceptance criteria into focused test scenarios.", "Tracked defects and verification status through Jira-based workflows."],
    bug: {
      issue: "TODO: e.g. totals on screen did not match the records saved in the database.",
      found: "TODO: e.g. compared UI values against SQL query results after each workflow step.",
      outcome: "TODO: e.g. a rounding bug was fixed in the calculation service.",
    },
    icon: Database,
  },
];

// Add one object per job, newest first. The first one is marked CURRENT.
const experience = [
  { period: "Aug 2022 — Present", role: "QA Automation Engineer", company: "TODO: Company name", points: ["Build and maintain Playwright automation using JavaScript and a Page Object Model approach.", "Combine automation with functional, regression, smoke, API, SQL and mobile testing.", "Collaborate through Jira and Azure DevOps, with source control and CI/CD workflows.", "Investigate defects, validate fixes and communicate clear testing status to stakeholders."] },
];

function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

function TestRunner() {
  const [done, setDone] = useState(0);
  const [run, setRun] = useState(0);
  const total = runnerChecks.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDone(total); return; }
    setDone(0);
    let count = 0;
    let timer;
    const tick = () => {
      count += 1;
      setDone(count);
      if (count < total) timer = setTimeout(tick, 650);
    };
    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, [run, total]);

  const finished = done >= total;
  return (
    <div className="code-window runner">
      <div className="window-top">
        <span /><span /><span />
        <small>quality.spec.js</small>
        <button className="runner-rerun" onClick={() => setRun((r) => r + 1)} disabled={!finished} aria-label="Run the checks again"><RotateCcw size={11} /> Re-run</button>
      </div>
      <ul className="runner-list">
        {runnerChecks.map((check, i) => {
          const state = i < done ? "passed" : i === done ? "running" : "pending";
          return (
            <li key={check.label} className={`runner-row ${state}`}>
              <span className="runner-status">{state === "passed" ? <Check size={11} /> : null}</span>
              <span className="runner-label">{check.label}</span>
              <span className="runner-tag">{check.tag}</span>
            </li>
          );
        })}
      </ul>
      <div className="test-status" aria-live="polite">
        <span>{finished ? <><Check size={13} /> ALL CHECKS PASSED</> : <>RUNNING…</>}</span>
        <small>{Math.min(done, total)}/{total} passed</small>
      </div>
    </div>
  );
}

function ContactCards() {
  const [copied, setCopied] = useState(null);
  const shortUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const cards = [
    { id: "email", label: "Email", value: profile.email, copyValue: profile.email, href: `mailto:${profile.email}`, action: "Send email", icon: Mail },
    profile.phone && { id: "phone", label: "Phone", value: profile.phone, copyValue: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, action: "Call", icon: Phone },
    { id: "linkedin", label: "LinkedIn", value: shortUrl(profile.linkedin), copyValue: profile.linkedin, href: profile.linkedin, action: "Open profile", icon: Linkedin, external: true },
    { id: "github", label: "GitHub", value: shortUrl(profile.github), copyValue: profile.github, href: profile.github, action: "View code", icon: Github, external: true },
    profile.resume && { id: "resume", label: "Resume", value: "Latest CV · PDF", href: profile.resume, action: "Download", icon: Download, download: true },
  ].filter(Boolean);

  const copy = async (card) => {
    try {
      await navigator.clipboard.writeText(card.copyValue);
      setCopied(card.id);
      setTimeout(() => setCopied((c) => (c === card.id ? null : c)), 1800);
    } catch { /* clipboard blocked: the visible value can still be selected */ }
  };

  return (
    <div className="contact-grid">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article className="contact-card" key={card.id}>
            <span className="contact-card-icon"><Icon size={18} /></span>
            <span className="contact-card-label">{card.label}</span>
            <p className="contact-card-value">{card.value}</p>
            <div className="contact-card-actions">
              <a href={card.href} {...(card.external ? { target: "_blank", rel: "noreferrer" } : {})} {...(card.download ? { download: true } : {})}>
                {card.action} {card.download ? <Download size={13} /> : <ArrowUpRight size={13} />}
              </a>
              {card.copyValue && (
                <button className={copied === card.id ? "copy-btn copied" : "copy-btn"} onClick={() => copy(card)} aria-label={`Copy ${card.label}`}>
                  {copied === card.id ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
                </button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const filters = ["All", ...new Set(projects.map((p) => p.category))];
  const filteredProjects = useMemo(() => activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter), [activeFilter]);
  const selectedProject = selectedIndex === null ? null : filteredProjects[selectedIndex];
  const count = filteredProjects.length;

  const closeModal = () => setSelectedIndex(null);
  const step = (dir) => setSelectedIndex((i) => (i + dir + count) % count);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const closeMenu = () => setMenuOpen(false);
  return (
    <main>
      <div className="noise" />
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">{profile.initials}</span><span>bhavya<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"]].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> OPEN TO INTERNATIONAL OPPORTUNITIES</div>
          <p className="hero-kicker">Hello, I'm</p>
          <h1>Bhavya<br /><span>Malik<span className="accent">.</span></span></h1>
          <h2>{profile.role}</h2>
          <p className="hero-description">I help teams ship with confidence through thoughtful test strategy, reliable automation and a sharp eye for product quality.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            {profile.resume && <a className="button button-ghost" href={profile.resume} download>Download resume <Download size={16} /></a>}
          </div>
          <div className="hero-stats">
            {heroStats.map((s) => <div className="hero-stat" key={s.label}><strong>{s.value}<span>{s.suffix}</span></strong><small>{s.label}</small></div>)}
          </div>
          <div className="hero-meta"><span><BriefcaseBusiness size={15} /> {profile.location}</span></div>
        </div>
        <div className="hero-art" aria-label="Animated test run illustration">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="art-glow" />
          <TestRunner />
          <div className="floating-chip chip-playwright"><span className="chip-icon"><Zap size={16} /></span><span><b>Playwright</b><small>Automation</small></span></div>
          <div className="floating-chip chip-quality"><ShieldCheck size={18} /><span><b>Quality first</b><small>Every release</small></span></div>
        </div>
        <a href="#about" className="scroll-cue"><span className="scroll-line" /> SCROLL TO EXPLORE <ArrowDown size={14} /></a>
      </section>

      <section className="about-section section-wrap" id="about">
        <SectionHeading eyebrow="01 / ABOUT ME" title={"Quality is not a phase.\nIt's the mindset."} description="A little about how I approach software quality." />
        <div className="about-grid">
          <div className="about-main"><p className="about-lead">I'm a QA Automation Engineer focused on building dependable test coverage for real-world applications.</p><p>My work combines Playwright and JavaScript automation with hands-on functional, API, database and mobile testing. I enjoy understanding how a product works end to end, finding risks early and creating maintainable checks that help teams release with confidence.</p><p>I'm interested in collaborating with international product teams where quality engineering, clear communication and continuous improvement matter.</p></div>
          <div className="stats-grid"><div className="stat-card"><strong>4<span>+</span></strong><small>Years in software testing</small></div><div className="stat-card"><strong>01</strong><small>Core automation stack: Playwright</small></div><div className="stat-card"><strong>360<span>°</span></strong><small>Quality mindset across the lifecycle</small></div><div className="stat-card"><strong>∞</strong><small>Curiosity to keep improving</small></div></div>
        </div>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Tools I work with." description="A practical mix of automation, testing and delivery tools." />
        <div className="skills-grid">{skills.map((group, index) => <article className="skill-card" key={group.title}><div className="skill-card-top"><span>0{index + 1}</span><ArrowUpRight size={17} /></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
        <div className="tool-section">
          <span className="toolbelt-label">CORE STACK · HOW OFTEN I USE IT</span>
          <div className="tool-grid">
            {tools.map((tool) => { const Icon = tool.icon; return (
              <div className="tool-card" key={tool.name}>
                <span className="tool-icon"><Icon size={16} /></span>
                <div><b>{tool.name}</b><small>{tool.use}</small></div>
                <span className={`tool-badge ${tool.level.toLowerCase()}`}>{tool.level}</span>
              </div>
            ); })}
          </div>
        </div>
      </section>

      <section className="projects-section section-wrap" id="projects">
        <SectionHeading eyebrow="03 / SELECTED WORK" title="Quality, in practice." description="Representative case studies based on my testing experience. Examples are generalized and contain no confidential client information." />
        <div className="project-toolbar"><p><span className="live-dot" /> {count} CASE STUDIES</p><div className="filters">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => { setActiveFilter(filter); setSelectedIndex(null); }}>{filter}</button>)}</div></div>
        <div className="projects-grid">{filteredProjects.map((project, index) => { const Icon = project.icon; return <article className="project-card" key={project.id}><div className="project-card-head"><span>{project.number} / CASE STUDY</span><span className="project-icon"><Icon size={20} /></span></div><div className="project-card-body"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><button className="project-open" onClick={() => setSelectedIndex(index)}>Explore case study <ArrowUpRight size={16} /></button></article>; })}</div>
      </section>

      <section className="experience-section section-wrap" id="experience">
        <SectionHeading eyebrow="04 / EXPERIENCE" title="Building quality into delivery." description="A snapshot of my professional QA experience and responsibilities." />
        <div className="experience-layout"><div className="experience-intro"><span className="experience-icon"><BriefcaseBusiness size={22} /></span><p>Hands-on testing experience across web applications and business workflows, with a focus on automation and practical risk coverage.</p><span className="experience-note">PROFESSIONAL EXPERIENCE</span></div><div className="timeline">{experience.map((item, index) => <article className="timeline-item" key={item.period + item.role}><div className="timeline-marker" /><div className="timeline-top"><span>{item.period}</span>{index === 0 && <span className="current-pill">CURRENT</span>}</div><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></article>)}</div></div>
      </section>

      <section className="approach-section section-wrap">
        <div className="approach-panel"><div><span className="eyebrow">05 / MY APPROACH</span><h2>Good testing asks<br />better questions.</h2><p>I focus on understanding risk, choosing the right level of testing and making results useful to the whole team.</p></div><div className="approach-list"><div><span>01</span><p><b>Understand</b><small>Clarify requirements, workflows and risk.</small></p><Check /></div><div><span>02</span><p><b>Validate</b><small>Cover critical paths, edge cases and integrations.</small></p><Check /></div><div><span>03</span><p><b>Automate</b><small>Build reusable checks that are stable and maintainable.</small></p><Check /></div><div><span>04</span><p><b>Communicate</b><small>Share clear findings and actionable feedback.</small></p><Check /></div></div></div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <span className="eyebrow">06 / LET'S CONNECT</span><h2>Have a quality challenge<br />in mind<span className="accent">?</span></h2><p>I'm open to QA Automation Engineer opportunities and conversations with teams building great products.</p>
        <ContactCards />
      </section>

      <footer className="site-footer"><a className="brand" href="#home"><span className="brand-mark">{profile.initials}</span><span>bhavya<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} {profile.name} · Built for quality.</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={14} /></a></footer>

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onClick={closeModal}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" aria-label="Close case study" onClick={closeModal}><X /></button>
            <span className="eyebrow">{selectedProject.number} / {selectedProject.category}</span>
            <h2 id="modal-title">{selectedProject.title}</h2>
            <p className="modal-summary">{selectedProject.summary}</p>
            <h3>Scope & approach</h3>
            <ul>{selectedProject.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            {selectedProject.bug && (<>
              <h3>A tricky bug I caught</h3>
              <div className="bug-story">
                <div><span>ISSUE</span><p>{selectedProject.bug.issue}</p></div>
                <div><span>HOW I FOUND IT</span><p>{selectedProject.bug.found}</p></div>
                <div><span>OUTCOME</span><p>{selectedProject.bug.outcome}</p></div>
              </div>
            </>)}
            <h3>Tools</h3>
            <div className="project-tags">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            {count > 1 && (
              <div className="modal-nav">
                <button onClick={() => step(-1)}><ArrowLeft size={14} /> Previous</button>
                <small>{selectedIndex + 1} / {count}</small>
                <button onClick={() => step(1)}>Next <ArrowRight size={14} /></button>
              </div>
            )}
            <p className="modal-footnote">Representative case study. Details are generalized for portfolio use.</p>
          </div>
        </div>
      )}
    </main>
  );
}
