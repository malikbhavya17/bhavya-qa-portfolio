"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Check, Code2, Copy, Database, Download, ExternalLink, Github,
  Linkedin, Mail, Menu, MonitorSmartphone, Network, Phone, RotateCcw, ShieldCheck,
  Terminal, X, Zap, Sparkles, Bot, Globe, GraduationCap, Workflow,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────
// Edit your details here. The content below comes from your resume.
// ─────────────────────────────────────────────────────────────
const profile = {
  name: "Bhavya Malik",
  initials: "BM",
  role: "QA Automation Engineer · SDET",
  location: "Delhi NCR, India · Open to international remote opportunities",
  email: "malikbhavya17@gmail.com",
  phone: "", // Optional: e.g. "+91 98xxxxxxx". Leave "" to hide the phone card.
  linkedin: "https://www.linkedin.com/in/bhavyamalik57",
  github: "https://github.com/malikbhavya17/bhavya-qa-portfolio",
  repo: "https://github.com/malikbhavya17/bhavya-qa-portfolio", // this site's source code
  resume: "/resume.pdf", // Your CV lives at public/resume.pdf; replace that file to update it.
  experience: "4+ years in software testing · 2.5+ years in Playwright automation",
};

// Small numbers shown in the hero.
const heroStats = [
  { value: "4", suffix: "+", label: "Years in software testing" },
  { value: "2.5", suffix: "+", label: "Years with Playwright" },
  { value: "5", suffix: "", label: "Product domains tested" },
];

// Results shown in the About section.
const results = [
  { value: "POM", suffix: "", label: "Page Object Model framework design" },
  { value: "API", suffix: "", label: "REST API testing with Postman" },
  { value: "SQL", suffix: "", label: "Backend and database validation" },
  { value: "CI/CD", suffix: "", label: "Automated test execution pipelines" },
];

// The animated "test runner" card in the hero.
const runnerChecks = [
  { label: "Login & onboarding flows", tag: "e2e" },
  { label: "REST API payloads & auth", tag: "api" },
  { label: "Database matches UI", tag: "sql" },
  { label: "AI-generated edge cases", tag: "ai" },
  { label: "Regression suite in CI", tag: "ci" },
];

const skills = [
  { title: "AI-Assisted QA", items: ["GitHub Copilot", "ChatGPT", "Claude AI", "Test scenario brainstorming", "Test data assistance", "Log and failure analysis"] },
  { title: "Automation", items: ["Playwright (JavaScript)", "Page Object Model", "Data-driven testing", "Framework design", "Reusable component libraries", "Cross-browser automation"] },
  { title: "Testing", items: ["Functional", "Regression", "Smoke & sanity", "Integration", "UAT", "Exploratory", "Mobile app", "Cross-browser"] },
  { title: "API & Data", items: ["REST API testing", "Postman", "Request / response validation", "Authentication testing", "SQL queries", "Database validation"] },
  { title: "CI/CD & Tools", items: ["Jenkins", "GitHub Actions", "Azure DevOps", "Git / GitHub", "BrowserStack", "Playwright Trace Viewer", "Jira", "Azure Boards"] },
  { title: "Domains", items: ["E-learning", "HRMS", "US health insurance", "Travel & booking", "E-commerce", "WordPress CMS", "Power BI / analytics"] },
];

// level: "Daily" | "Regular" | "Learning". Set each one honestly.
const tools = [
  { name: "Playwright", use: "UI and end-to-end automation", level: "Daily", icon: Code2 },
  { name: "JavaScript", use: "Test code, page objects and utilities", level: "Daily", icon: Terminal },
  { name: "GitHub Copilot", use: "Faster, framework-aligned test code", level: "Daily", icon: Sparkles },
  { name: "Postman", use: "REST API and auth-flow validation", level: "Daily", icon: Network },
  { name: "SQL", use: "Backend data and UI-to-DB checks", level: "Daily", icon: Database },
  { name: "ChatGPT & Claude AI", use: "Scenarios, test data and edge cases", level: "Regular", icon: Bot },
  { name: "Jenkins & GitHub Actions", use: "Running suites in CI/CD pipelines", level: "Regular", icon: Zap },
  { name: "Azure DevOps", use: "Work items, pipelines and sprint tracking", level: "Regular", icon: Workflow },
  { name: "Jira", use: "Defects, triage and sprint tracking", level: "Daily", icon: BriefcaseBusiness },
];

// bug (optional): a real, anonymised bug story shown in the case-study pop-up as
// { issue: "...", found: "...", outcome: "..." }. Add one to any project below.
const projects = [
  {
    id: "framework", number: "01", category: "Automation", title: "Playwright Framework from Scratch",
    summary: "The QA team's first automation framework: Playwright and JavaScript with page objects, reusable components and data-driven tests, for e-learning web apps serving US clients.",
    tags: ["Playwright", "JavaScript", "POM", "Jenkins", "GitHub Actions"],
    architecture: ["Test specs", "Page objects", "Reusable utilities", "Test data & config", "Reports / traces"],
    details: ["Designed the framework from scratch with the Page Object Model, reusable components and data-driven tests.", "Created reusable test coverage for critical end-to-end workflows based on business requirements.", "Organised tests for maintainability and repeatable regression execution.", "Integrated the suites with Jenkins and GitHub Actions for continuous runs in staging and production-like environments."],
    bug: {
      issue: "Some regression tests failed intermittently in CI, so the team could no longer trust a red build.",
      found: "Stepped through the failing runs in Playwright Trace Viewer to find the timing and waiting problems behind each flaky test.",
      outcome: "Improved test reliability by replacing weak waits with condition-based waits and reviewing retry behaviour.",
    },
    icon: Code2,
  },
  {
    id: "ai", number: "02", category: "AI in QA", title: "AI-Assisted Test Engineering",
    summary: "Using GitHub Copilot, ChatGPT and Claude AI to write tests faster, find more edge cases and debug failures sooner.",
    tags: ["GitHub Copilot", "ChatGPT", "Claude AI", "Prompt engineering"],
    details: ["Use GitHub Copilot to assist with test code and repetitive automation tasks.", "Use ChatGPT and Claude AI to brainstorm scenarios, test data and edge cases.", "Review AI-generated suggestions against requirements and existing framework conventions before adopting them.", "Use AI assistance to help interpret logs and investigate failures; validate findings independently."],
    icon: Sparkles,
  },
  {
    id: "api", number: "03", category: "API & Data", title: "API and Database Validation",
    summary: "Checking that services and data are right underneath the UI: REST payloads, authentication flows, integrations and database consistency.",
    tags: ["Postman", "REST API", "SQL", "Auth flows"],
    details: ["Validated request and response payloads, HTTP status codes and authentication flows in Postman.", "Tested third-party system integrations end to end.", "Wrote SQL queries for backend validation and UI-to-database consistency checks.", "Covered positive, negative and boundary scenarios."],
    icon: Network,
  },
  {
    id: "cross", number: "04", category: "Cross-platform", title: "Cross-browser and Mobile Regression",
    summary: "Making sure core journeys work for every user, on every browser and device the product supports.",
    tags: ["BrowserStack", "Chrome", "Firefox", "Edge", "Mobile"],
    details: ["Ran cross-browser and cross-platform regression across Chrome, Firefox and Edge on BrowserStack.", "Tested mobile app journeys, layouts and device-specific behaviour.", "Covered functional, regression, smoke, sanity and exploratory testing.", "Logged reproducible defects with clear evidence and expected results."],
    icon: MonitorSmartphone,
  },
  {
    id: "portfolio", number: "05", category: "Automation", title: "This Portfolio, Tested End to End",
    summary: "A personal portfolio project demonstrating a modern Next.js interface and a place to showcase QA automation work.",
    tags: ["Playwright", "POM", "GitHub Actions", "Vercel", "Next.js"],
    details: ["Built with Next.js and React components.", "Includes responsive navigation, project filters, interactive case-study dialogs and contact actions.", "Hosted on Vercel with source code maintained in GitHub.", "The portfolio can be extended with public demo repositories and verified automation examples."],
    bug: {
      issue: "After the hero card grew taller, its floating badges covered \"ALL CHECKS PASSED\" and the Re-run button.",
      found: "Spotted it in screenshots captured with Playwright for the README.",
      outcome: "Repositioned the badges and added a regression test that checks they never overlap; it fails on the old layout and passes on the fix.",
    },
    link: { label: "View source on GitHub", href: profile.repo },
    icon: Github,
  },
];

// Add one object per job, newest first. The first one is marked CURRENT.
const experience = [
  { period: "Aug 2022 — Present", role: "QA Automation Engineer", company: "Intelegencia Pvt Ltd", points: [
    "Develop and maintain a Playwright automation framework using JavaScript, Page Object Model and data-driven testing.",
    "Create and maintain automated UI tests, reusable page objects, utilities and test data.",
    "Perform functional, smoke, regression and exploratory testing for web applications.",
    "Test REST APIs using Postman and validate application data using SQL queries.",
    "Support cross-browser and mobile testing across supported devices and environments.",
    "Work with Jira, Azure DevOps, GitHub and CI/CD workflows using Jenkins and GitHub Actions.",
    "Collaborate with developers and stakeholders in Agile/Scrum delivery, including defect reporting, triage and sprint activities."
  ] },
];

const education = [
  { degree: "MBA", school: "AKTU, Lucknow", years: "2018 — 2020" },
  { degree: "BCA", school: "CCS University, Meerut", years: "2014 — 2017" },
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
          {[["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Availability", "#availability"]].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> OPEN TO INTERNATIONAL OPPORTUNITIES</div>
          <p className="hero-kicker">Hello, I'm</p>
          <h1>Bhavya<br /><span>Malik<span className="accent">.</span></span></h1>
          <h2>{profile.role}</h2>
          <p className="hero-description">I build maintainable Playwright automation, validate APIs and data, and help teams release reliable software with confidence.</p>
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
          <div className="floating-chip chip-quality"><Sparkles size={18} /><span><b>AI-enabled QA</b><small>Copilot · Claude</small></span></div>
        </div>
        <a href="#about" className="scroll-cue"><span className="scroll-line" /> SCROLL TO EXPLORE <ArrowDown size={14} /></a>
      </section>

      <section className="about-section section-wrap" id="about">
        <SectionHeading eyebrow="01 / ABOUT ME" title={"Quality is not a phase.\nIt's the mindset."} description="A little about how I approach software quality." />
        <div className="about-grid">
          <div className="about-main"><p className="about-lead">I&apos;m a QA Automation Engineer with 4+ years of software testing experience, including 2.5+ years working with Playwright and JavaScript.</p><p>I work with a hybrid, data-driven automation approach using the Page Object Model, reusable utilities and structured test data. My testing experience also includes REST API validation with Postman, SQL/database checks, functional and regression testing, and practical mobile testing on iOS, Android and simulators.</p><p>I&apos;ve contributed to products across e-learning, HRMS, US health insurance, travel and CMS/e-commerce domains. I use AI tools such as GitHub Copilot, ChatGPT and Claude as assistants for test design and coding, while validating their output against requirements and expected behaviour.</p></div>
          <div className="stats-grid">{results.map((r) => <div className="stat-card" key={r.label}><strong>{r.value}<span>{r.suffix}</span></strong><small>{r.label}</small></div>)}</div>
        </div>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Tools I work with." description="Automation, AI-assisted testing, APIs, data and delivery, plus the domains I have tested." />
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
        <SectionHeading eyebrow="03 / SELECTED WORK" title="Quality, in practice." description="Work from my current role, described without confidential client details." />
        <div className="project-toolbar"><p><span className="live-dot" /> {count} CASE STUDIES</p><div className="filters">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => { setActiveFilter(filter); setSelectedIndex(null); }}>{filter}</button>)}</div></div>
        <div className="projects-grid">{filteredProjects.map((project, index) => { const Icon = project.icon; return <article className="project-card" key={project.id}><div className="project-card-head"><span>{project.number} / CASE STUDY</span><span className="project-icon"><Icon size={20} /></span></div><div className="project-card-body"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><button className="project-open" onClick={() => setSelectedIndex(index)}>Explore case study <ArrowUpRight size={16} /></button></article>; })}</div>
      </section>

      <section className="experience-section section-wrap" id="experience">
        <SectionHeading eyebrow="04 / EXPERIENCE" title="Building quality into delivery." description="A snapshot of my professional QA experience and responsibilities." />
        <div className="experience-layout"><div className="experience-intro"><span className="experience-icon"><BriefcaseBusiness size={22} /></span><p>Automation-first QA across e-learning, HRMS, US health insurance, travel and e-commerce products, working in Agile/Scrum teams.</p><span className="experience-note">EDUCATION</span><ul className="education-list">{education.map((e) => <li key={e.degree}><GraduationCap size={15} /><span><b>{e.degree}</b><small>{e.school} · {e.years}</small></span></li>)}</ul></div><div className="timeline">{experience.map((item, index) => <article className="timeline-item" key={item.period + item.role}><div className="timeline-marker" /><div className="timeline-top"><span>{item.period}</span>{index === 0 && <span className="current-pill">CURRENT</span>}</div><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></article>)}</div></div>
      </section>

      <section className="approach-section section-wrap">
        <div className="approach-panel"><div><span className="eyebrow">05 / MY APPROACH</span><h2>Good testing asks<br />better questions.</h2><p>I focus on understanding risk, choosing the right level of testing and making results useful to the whole team.</p></div><div className="approach-list"><div><span>01</span><p><b>Understand</b><small>Clarify requirements, workflows and risk.</small></p><Check /></div><div><span>02</span><p><b>Validate</b><small>Cover critical paths, edge cases and integrations.</small></p><Check /></div><div><span>03</span><p><b>Automate</b><small>Build reusable checks that are stable and maintainable.</small></p><Check /></div><div><span>04</span><p><b>Communicate</b><small>Share clear findings and actionable feedback.</small></p><Check /></div></div></div>
      </section>

      <section className="availability-section section-wrap" id="availability">
        <div className="availability-panel">
          <div>
            <span className="eyebrow">06 / WORKING TOGETHER</span>
            <h2>Open to international<br />remote opportunities<span className="accent">.</span></h2>
            <p>Based in India and interested in working with international product teams remotely. Open to full-time and contract opportunities, with flexibility to collaborate across time zones.</p>
          </div>
          <div className="availability-facts">
            <div><span>LOCATION</span><b>India (IST)</b></div>
            <div><span>WORK MODEL</span><b>Remote</b></div>
            <div><span>ENGAGEMENT</span><b>Full-time / Contract</b></div>
            <div><span>FOCUS</span><b>QA Automation · Playwright</b></div>
          </div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <span className="eyebrow">07 / LET'S CONNECT</span><h2>Have a quality challenge<br />in mind<span className="accent">?</span></h2><p>I'm open to QA Automation Engineer opportunities and conversations with teams building great products.</p>
        <ContactCards />
      </section>

      <footer className="site-footer"><a className="brand" href="#home"><span className="brand-mark">{profile.initials}</span><span>bhavya<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} {profile.name} · Built for quality · <a className="footer-source" href={profile.repo} target="_blank" rel="noreferrer"><Github size={12} /> View source on GitHub</a></span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={14} /></a></footer>

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onClick={closeModal}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" aria-label="Close case study" onClick={closeModal}><X /></button>
            <span className="eyebrow">{selectedProject.number} / {selectedProject.category}</span>
            <h2 id="modal-title">{selectedProject.title}</h2>
            <p className="modal-summary">{selectedProject.summary}</p>
            <h3>Scope & approach</h3>
            <ul>{selectedProject.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            {selectedProject.architecture && (
              <>
                <h3>Framework structure</h3>
                <p className="architecture-note">A simplified view of how the framework components work together.</p>
                <div className="architecture-flow">
                  {selectedProject.architecture.map((layer, index) => (
                    <div className="architecture-step" key={layer}>
                      <span>0{index + 1}</span><b>{layer}</b>
                    </div>
                  ))}
                </div>
              </>
            )}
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
            {selectedProject.link && <a className="modal-link" href={selectedProject.link.href} target="_blank" rel="noreferrer"><Github size={14} /> {selectedProject.link.label} <ArrowUpRight size={14} /></a>}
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
