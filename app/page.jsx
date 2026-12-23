"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Check, ChevronDown, Code2, Database, Download, ExternalLink, Github,
  Linkedin, Mail, Menu, MonitorSmartphone, Moon, Network, ShieldCheck,
  Sparkles, Terminal, X, Zap,
} from "lucide-react";

const profile = {
  name: "Bhavya Malik",
  initials: "BM",
  role: "QA Automation Engineer",
  location: "Delhi NCR, India · Open to international remote opportunities",
  email: "YOUR_EMAIL@example.com", // Replace with your professional email.
  linkedin: "https://www.linkedin.com/in/YOUR-LINKEDIN", // Replace with your LinkedIn URL.
  github: "https://github.com/YOUR-GITHUB", // Replace with your GitHub URL.
  experience: "4+ years",
};

const skills = [
  { title: "Automation", items: ["Playwright", "JavaScript", "Page Object Model", "Data-driven testing", "Reusable test utilities", "Parallel execution"] },
  { title: "Testing", items: ["Functional testing", "Regression testing", "Smoke testing", "End-to-end testing", "Exploratory testing", "Mobile testing"] },
  { title: "API & Data", items: ["Postman", "REST API validation", "SQL", "Database validation", "JSON / CSV test data"] },
  { title: "Tools & Delivery", items: ["Jira", "Azure DevOps", "GitHub", "Jenkins", "GitHub Actions", "Azure CI/CD"] },
];

const projects = [
  {
    id: "framework", number: "01", category: "Automation", title: "Playwright Automation Framework",
    summary: "A maintainable end-to-end automation approach built around reusable page objects and data-driven test execution.",
    tags: ["Playwright", "JavaScript", "POM", "JSON / CSV"],
    details: ["Organized tests, page objects, utilities, configuration and test data into clear layers.", "Used reusable locators and shared actions to reduce duplication and simplify maintenance.", "Supported tagged execution for smoke and regression coverage.", "Designed for parallel execution, trace-based debugging and HTML / Allure reporting."],
    icon: Code2,
  },
  {
    id: "api", number: "02", category: "API Testing", title: "API Validation Suite",
    summary: "A structured API testing approach covering response correctness, negative paths and service-level checks.",
    tags: ["Postman", "REST API", "JSON", "Assertions"],
    details: ["Validated status codes, response payloads, headers and key business rules.", "Covered positive, negative, boundary and invalid-input scenarios.", "Organized repeatable requests and environment-specific variables.", "Connected API findings with end-to-end user workflows."],
    icon: Network,
  },
  {
    id: "mobile", number: "03", category: "Mobile QA", title: "Cross-device Mobile Testing",
    summary: "Practical mobile quality checks across iOS, Android, tablets and simulators.",
    tags: ["iOS", "Android", "iPad", "Responsive UI"],
    details: ["Checked core user journeys across supported devices and screen sizes.", "Validated layouts, navigation, input behaviour and device-specific interactions.", "Covered functional, regression and exploratory scenarios.", "Documented reproducible defects with clear evidence and expected results."],
    icon: MonitorSmartphone,
  },
  {
    id: "data", number: "04", category: "Data & Quality", title: "Database and Workflow Validation",
    summary: "Data-focused testing to verify that application workflows produce accurate and consistent results.",
    tags: ["SQL", "Jira", "Workflow QA", "Regression"],
    details: ["Used SQL queries to validate records and investigate data mismatches.", "Checked end-to-end workflows across UI and database layers.", "Translated requirements and acceptance criteria into focused test scenarios.", "Tracked defects and verification status through Jira-based workflows."],
    icon: Database,
  },
];

const experience = [
  { period: "Aug 2022 — Present", role: "QA Automation Engineer", company: "Professional QA experience", points: ["Build and maintain Playwright automation using JavaScript and a Page Object Model approach.", "Combine automation with functional, regression, smoke, API, SQL and mobile testing.", "Collaborate through Jira and Azure DevOps, with source control and CI/CD workflows.", "Investigate defects, validate fixes and communicate clear testing status to stakeholders."] },
];

function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const filters = ["All", ...new Set(projects.map((p) => p.category))];
  const filteredProjects = useMemo(() => activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter), [activeFilter]);

  const closeMenu = () => setMenuOpen(false);
  return (
    <main>
      <div className="noise" />
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">BM</span><span>bhavya<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[ ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"] ].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> OPEN TO INTERNATIONAL OPPORTUNITIES</div>
          <p className="hero-kicker">Hello, I'm</p>
          <h1>Bhavya<br /><span>Malik<span className="accent">.</span></span></h1>
          <h2>QA Automation Engineer</h2>
          <p className="hero-description">I help teams ship with confidence through thoughtful test strategy, reliable automation and a sharp eye for product quality.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href="#contact">Get in touch <ArrowDownRight size={17} /></a>
          </div>
          <div className="hero-meta"><span><BriefcaseBusiness size={15} /> {profile.experience} in software testing</span><span><span className="meta-separator">/</span> {profile.location}</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract automation illustration">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="art-glow" />
          <div className="code-window">
            <div className="window-top"><span /><span /><span /><small>quality.spec.js</small></div>
            <div className="code-lines"><p><i>01</i><b>test</b>(<em>'user journey'</em>, <b>async</b> ({'{'} page {'}'}) =&gt; {'{'}</p><p><i>02</i>  <b>await</b> page.<strong>goto</strong>(<em>'/dashboard'</em>);</p><p><i>03</i>  <b>await</b> expect(page).<strong>toBeVisible</strong>();</p><p><i>04</i>  <span className="code-green">// confidence, built in</span></p><p><i>05</i>{'}'});</p></div>
            <div className="test-status"><span><Check size={13} /> TEST PASSED</span><small>reliable by design</small></div>
          </div>
          <div className="floating-chip chip-playwright"><span className="chip-icon"><Zap size={16} /></span><span><b>Playwright</b><small>Automation</small></span></div>
          <div className="floating-chip chip-quality"><ShieldCheck size={18} /><span><b>Quality first</b><small>Every release</small></span></div>
          <div className="hero-index">01 <span> / 05</span></div>
        </div>
        <a href="#about" className="scroll-cue"><span className="scroll-line" /> SCROLL TO EXPLORE <ArrowDown size={14} /></a>
      </section>

      <section className="about-section section-wrap" id="about">
        <SectionHeading eyebrow="01 / ABOUT ME" title="Quality is not a phase.\nIt's the mindset." description="A little about how I approach software quality." />
        <div className="about-grid">
          <div className="about-main"><p className="about-lead">I'm a QA Automation Engineer focused on building dependable test coverage for real-world applications.</p><p>My work combines Playwright and JavaScript automation with hands-on functional, API, database and mobile testing. I enjoy understanding how a product works end to end, finding risks early and creating maintainable checks that help teams release with confidence.</p><p>I'm interested in collaborating with international product teams where quality engineering, clear communication and continuous improvement matter.</p></div>
          <div className="stats-grid"><div className="stat-card"><strong>4<span>+</span></strong><small>Years in software testing</small></div><div className="stat-card"><strong>01</strong><small>Core automation stack: Playwright</small></div><div className="stat-card"><strong>360<span>°</span></strong><small>Quality mindset across the lifecycle</small></div><div className="stat-card"><strong>∞</strong><small>Curiosity to keep improving</small></div></div>
        </div>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Tools I work with." description="A practical mix of automation, testing and delivery tools." />
        <div className="skills-grid">{skills.map((group, index) => <article className="skill-card" key={group.title}><div className="skill-card-top"><span>0{index + 1}</span><ArrowUpRight size={17} /></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
        <div className="toolbelt"><span className="toolbelt-label">CORE STACK</span><div className="toolbelt-items"><span><Code2 /> Playwright</span><span><Terminal /> JavaScript</span><span><Database /> SQL</span><span><Network /> Postman</span><span><MonitorSmartphone /> Mobile QA</span></div></div>
      </section>

      <section className="projects-section section-wrap" id="projects">
        <SectionHeading eyebrow="03 / SELECTED WORK" title="Quality, in practice." description="Representative case studies based on my testing experience. Examples are generalized and contain no confidential client information." />
        <div className="project-toolbar"><p><span className="live-dot" /> {filteredProjects.length} CASE STUDIES</p><div className="filters">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div></div>
        <div className="projects-grid">{filteredProjects.map((project) => { const Icon = project.icon; return <article className="project-card" key={project.id}><div className="project-card-head"><span>{project.number} / CASE STUDY</span><span className="project-icon"><Icon size={20} /></span></div><div className="project-card-body"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><button className="project-open" onClick={() => setSelectedProject(project)}>Explore case study <ArrowUpRight size={16} /></button></article>; })}</div>
      </section>

      <section className="experience-section section-wrap" id="experience">
        <SectionHeading eyebrow="04 / EXPERIENCE" title="Building quality into delivery." description="A snapshot of my professional QA experience and responsibilities." />
        <div className="experience-layout"><div className="experience-intro"><span className="experience-icon"><BriefcaseBusiness size={22} /></span><p>Hands-on testing experience across web applications and business workflows, with a focus on automation and practical risk coverage.</p><span className="experience-note">PROFESSIONAL EXPERIENCE</span></div><div className="timeline">{experience.map((item) => <article className="timeline-item" key={item.role}><div className="timeline-marker" /><div className="timeline-top"><span>{item.period}</span><span className="current-pill">CURRENT</span></div><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></article>)}</div></div>
      </section>

      <section className="approach-section section-wrap">
        <div className="approach-panel"><div><span className="eyebrow">05 / MY APPROACH</span><h2>Good testing asks<br />better questions.</h2><p>I focus on understanding risk, choosing the right level of testing and making results useful to the whole team.</p></div><div className="approach-list"><div><span>01</span><p><b>Understand</b><small>Clarify requirements, workflows and risk.</small></p><Check /></div><div><span>02</span><p><b>Validate</b><small>Cover critical paths, edge cases and integrations.</small></p><Check /></div><div><span>03</span><p><b>Automate</b><small>Build reusable checks that are stable and maintainable.</small></p><Check /></div><div><span>04</span><p><b>Communicate</b><small>Share clear findings and actionable feedback.</small></p><Check /></div></div></div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <span className="eyebrow">06 / LET'S CONNECT</span><h2>Have a quality challenge<br />in mind<span className="accent">?</span></h2><p>I'm open to QA Automation Engineer opportunities and conversations with teams building great products.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a>
        <div className="contact-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ExternalLink size={13} /></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ExternalLink size={13} /></a><a href={`mailto:${profile.email}`}><Mail size={17} /> Email <ExternalLink size={13} /></a></div>
      </section>

      <footer className="site-footer"><a className="brand" href="#home"><span className="brand-mark">BM</span><span>bhavya<span className="brand-dot">.</span></span></a><span>Designed with care · Built for quality.</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={14} /></a></footer>

      {selectedProject && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}><div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" aria-label="Close case study" onClick={() => setSelectedProject(null)}><X /></button><span className="eyebrow">{selectedProject.number} / {selectedProject.category}</span><h2 id="modal-title">{selectedProject.title}</h2><p className="modal-summary">{selectedProject.summary}</p><h3>Scope & approach</h3><ul>{selectedProject.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="project-tags">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><p className="modal-footnote">Representative case study. Details are generalized for portfolio use.</p></div></div>}
    </main>
  );
}
