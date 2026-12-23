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
    id: "health-insurance", number: "01", category: "Automation", title: "US Health Insurance – Enterprise Platform",
    summary: "An enterprise US health insurance platform where I developed a Playwright automation framework from scratch, built a 500+ test-case suite and contributed to sprint delivery and QA coordination.",
    tags: ["Playwright", "JavaScript", ".NET", "AWS", "MySQL", "Jenkins", "Jira", "Scrum"],
    architecture: ["Playwright framework", "Page objects", "Reusable utilities", "Test data", "500+ test cases"],
    details: [
      "Developed a Playwright automation framework from scratch using JavaScript.",
      "Built and maintained an automation suite containing more than 500 test cases, with further coverage planned.",
      "Tested end-to-end product functionality, including product and competitor management workflows.",
      "Contributed to new product features and developments from initial implementation through QA validation.",
      "Coordinated sprint activities by creating and managing sprints, epics and Jira tickets, tracking progress and following up on completion.",
      "Worked with the client and internal teams to communicate QA status, clarify requirements and support delivery."
    ],
    icon: Code2,
  },
  {
    id: "cpa-elearning", number: "02", category: "Automation", title: "US CPA E-Learning Platform",
    summary: "A US-focused e-learning platform for Certified Public Accountants. Combined hands-on manual testing, API and database validation, Playwright automation across 5+ websites, and QA team leadership.",
    tags: ["Playwright", "JavaScript", "WordPress", "Postman", "PHPMyAdmin", "Azure DevOps", "Jira"],
    details: [
      "Led a team of 3 QA engineers and coordinated manual and automation testing activities.",
      "Performed functional and non-functional testing of the platform, including complete user journeys from registration through course selection and purchase.",
      "Built and executed Playwright automation for complete end-to-end user journeys, purchase workflows and UI functionality across 5+ websites for the same client.",
      "Performed API testing using Postman and validated database records to confirm that API requests saved the expected data.",
      "Conducted mobile testing using device simulators.",
      "Delivered functionality demonstrations to the client and provided bi-weekly status updates covering QA progress and issues.",
      "Worked with the client and development team to clarify requirements, track defects and verify fixes."
    ],
    icon: GraduationCap,
  },
  {
    id: "hrms", number: "03", category: "Manual QA", title: "Human Resource Management System (HRMS)",
    summary: "Manual testing of an HRMS platform covering core employee and administrator workflows, role-based access and permissions.",
    tags: ["Laravel", "PHP", "Jira", "Manual Testing", "Regression", "Role-based Access"],
    details: [
      "Tested recruitment, onboarding, payroll, leave management, punch-in/punch-out and timesheet workflows.",
      "Validated end-to-end activities across employee, manager and administrator areas.",
      "Tested admin portal functionality, user registration and role-based access controls.",
      "Verified permission settings and access restrictions for different user roles.",
      "Performed functional and regression testing and tracked defects in Jira."
    ],
    icon: BriefcaseBusiness,
  },
  {
    id: "gov-training", number: "04", category: "Manual QA", title: "Government Training Management System",
    summary: "A PHP and Moodle-based training management system delivered for a government project, covering the application lifecycle through deployment and user enablement.",
    tags: ["PHP", "Moodle", "Manual Testing", "Functional Testing", "Non-functional Testing", "iOS", "Android", "Government server deployment"],
    details: [
      "Handled QA activities across the project lifecycle, from initial testing through delivery.",
      "Performed end-to-end functional and non-functional testing of the training application.",
      "Tested the mobile application on iOS and Android.",
      "Conducted more than 10 live training sessions for government school teachers.",
      "Delivered 15 application demonstrations to senior government officials.",
      "Supported deployment of the application to a government data-centre server."
    ],
    icon: ShieldCheck,
  },
  {
    id: "university-elearning", number: "05", category: "Manual QA", title: "University Course E-Learning Platform",
    summary: "A professional e-learning platform offering courses from different universities, with coverage across course content, learner journeys and supported browsers and mobile devices.",
    tags: ["Manual Testing", "Jira", "TestRail", "Ghost Inspector", "Cross-browser", "iOS", "Android"],
    details: [
      "Tested course content, learning materials and key platform functionality.",
      "Executed end-to-end learner journeys and regression testing across releases.",
      "Created and managed test cases in TestRail and logged, tracked and retested defects in Jira.",
      "Used Ghost Inspector to execute automated scenarios; this work was tool-based execution rather than building a separate automation framework.",
      "Performed cross-browser testing on Chrome, Firefox and Safari, plus mobile testing on iOS and Android."
    ],
    icon: GraduationCap,
  },
  {
    id: "powerbi", number: "06", category: "Manual QA", title: "Power BI Dashboard Testing",
    summary: "Manual QA for a Power BI dashboard project, focusing on dashboard behaviour, data accuracy and validation against requirements.",
    tags: ["Power BI", "Jira", "Manual Testing", "Dashboard Testing", "Data Validation"],
    details: [
      "Tested Power BI dashboards and verified the accuracy and integrity of displayed data.",
      "Checked data corrections and validated dashboard outputs against expected results.",
      "Reviewed requirements captured in Jira tickets and tested the related functionality.",
      "Shared testing updates and findings with the client."
    ],
    icon: Database,
  },
  {
    id: "travel-platform", number: "07", category: "Manual QA", title: "Travel Booking Platform",
    summary: "A multi-service travel platform covering bus, hotel, restaurant and holiday-package bookings, with testing focused on complete customer journeys.",
    tags: ["Travel Domain", "Manual Testing", "End-to-end Testing", "Booking Workflows", "Regression"],
    details: [
      "Tested complete customer journeys from user registration through booking and successful purchase.",
      "Covered booking workflows for buses, hotels, restaurants and holiday packages.",
      "Validated key user-facing steps and the end-to-end booking experience."
    ],
    icon: Globe,
  },
  {
    id: "portfolio", number: "08", category: "Automation", title: "This Portfolio, Tested End to End",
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
        <SectionHeading eyebrow="03 / PROJECTS" title="Quality, in practice." description="Real projects from my QA career. Client names and confidential details are left out." />
        <div className="project-toolbar"><p><span className="live-dot" /> {filteredProjects.length} PROJECTS</p><div className="filters">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => { setActiveFilter(filter); setSelectedIndex(null); }}>{filter}</button>)}</div></div>
        <div className="projects-grid">{filteredProjects.map((project, index) => { const Icon = project.icon; return <article className="project-card" key={project.id}><div className="project-card-head"><span>{project.number} / PROJECT</span><span className="project-icon"><Icon size={20} /></span></div><div className="project-card-body"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><button className="project-open" onClick={() => setSelectedIndex(index)}>View project details <ArrowUpRight size={16} /></button></article>; })}</div>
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
            <button className="modal-close" aria-label="Close project details" onClick={closeModal}><X /></button>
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
            <p className="modal-footnote">Real project from my career. Client names and confidential details are omitted.</p>
          </div>
        </div>
      )}
    </main>
  );
}
