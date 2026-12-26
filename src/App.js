import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { portfolioConfig as profile } from "./config/portfolio";
import "./App.css";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/experience", "Experience"],
  ["/education", "Education"],
  ["/skills", "Skills"],
];
const github = "https://github.com/saurbh76623";
const linkedin = "https://www.linkedin.com/in/saurabh-gupta-444324212/";
function Arrow() {
  return <span aria-hidden="true">↗</span>;
}
function Icon({ type = "ai" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "data" ? (
        <>
          <path d="M5 5v22h23M10 21v-6m7 6V9m7 12V5" />
          <path d="m8 10 8-5 8-2" opacity=".4" />
        </>
      ) : type === "code" ? (
        <>
          <rect x="3" y="5" width="26" height="22" rx="4" />
          <path d="m12 12-4 4 4 4m8-8 4 4-4 4m-2-10-4 12" />
        </>
      ) : (
        <>
          <path d="m8 8 8 8m8-8-8 8m-8 8 8-8 8 8M8 8h16v16H8Z" opacity=".5" />
          <circle cx="8" cy="8" r="3" />
          <circle cx="24" cy="8" r="3" />
          <circle cx="16" cy="16" r="3" />
          <circle cx="8" cy="24" r="3" />
          <circle cx="24" cy="24" r="3" />
        </>
      )}
    </svg>
  );
}
function ExternalLink({ href, children, className = "" }) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
    document.title = `${pathname === "/" ? "Saurabh Gupta" : `${pathname.slice(1, 2).toUpperCase()}${pathname.slice(2)} · Saurabh Gupta`} | AI & Data`;
  }, [pathname]);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" to="/" aria-label="Saurabh Gupta home">
          <span className="wordmark">
            sg<span>.</span>
          </span>
          <span className="brand-label">
            Saurabh Gupta<small>AI/ML ENGINEER</small>
          </span>
        </Link>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close −" : "Menu +"}
        </button>
        <nav
          id="main-navigation"
          className={open ? "main-nav is-open" : "main-nav"}
          aria-label="Main navigation"
        >
          {links.map(([to, label]) => (
            <NavLink end to={to} key={to}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/contact" className="nav-contact">
            Let’s talk <Arrow />
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
function SectionHeading({ number, eyebrow, title, children }) {
  const { pathname } = useLocation();
  const Heading = pathname === "/" ? "h2" : "h1";
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{number} /</span> {eyebrow}
        </p>
        <Heading>{title}</Heading>
      </div>
      {children}
    </div>
  );
}
function Home() {
  return (
    <>
      <div className="hero-shell">
        <div className="hero-network" aria-hidden="true">
          <svg viewBox="0 0 800 700" fill="none">
            <path d="M30 360 200 180 410 270 610 70 760 230 560 420 710 620 400 540 180 650 200 180M30 360 400 540 410 270 560 420 760 230M180 650 560 420 610 70" />
            {[
              [30, 360],
              [200, 180],
              [410, 270],
              [610, 70],
              [760, 230],
              [560, 420],
              [710, 620],
              [400, 540],
              [180, 650],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />
            ))}
          </svg>
        </div>
        <section className="hero page-width">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> INTELLIGENT SYSTEMS. REAL
              POSSIBILITIES.
            </p>
            <h1>
              Hi, I’m Saurabh.
              <br />I turn data into
              <br />
              <em>possibilities.</em>
            </h1>
            <p className="hero-description">{profile.summary}</p>
            <div className="hero-actions">
              <Link to="/projects" className="button button-dark">
                Explore my work <Arrow />
              </Link>
              <Link to="/contact" className="text-link">
                Get in touch <Arrow />
              </Link>
            </div>
            <div className="hero-note">
              <span className="small-label">BASED IN</span>
              <span>{profile.location}</span>
              <span className="note-divider" />
              <ExternalLink href={github}>
                GitHub <Arrow />
              </ExternalLink>
              <ExternalLink href={linkedin}>
                LinkedIn <Arrow />
              </ExternalLink>
            </div>
          </div>
          <div className="portrait-composition">
            <div className="portrait-topline">
              <span className="portrait-cross">+</span>
              <span>ENGINEERING × INTELLIGENCE</span>
              <span className="portrait-cross">+</span>
            </div>
            <div className="portrait-frame">
              <img
                src="/portrait.png"
                alt="Saurabh Gupta wearing glasses and white headphones"
                width="1302"
                height="1276"
                fetchPriority="high"
              />
            </div>
            <div className="portrait-label">
              <span className="portrait-label-icon">
                <Icon />
              </span>
              <span>
                <strong>Built with curiosity.</strong>
                <small>Focused on practical impact.</small>
              </span>
            </div>
            <div className="portrait-caption">
              <span>SAURABH GUPTA</span>
              <span>AI/ML ENGINEER</span>
            </div>
          </div>
        </section>
        <div className="hero-footer page-width">
          <span>AI / DATA / DEVELOPMENT</span>
          <a href="#expertise">
            Explore what I do <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <div className="expertise-strip">
        <div className="page-width">
          <span>Python</span>
          <i>✳</i>
          <span>Machine learning</span>
          <i>✳</i>
          <span>Generative AI</span>
          <i>✳</i>
          <span>Data analytics</span>
          <i>✳</i>
          <span>Full stack development</span>
        </div>
      </div>
      <div className="page-width">
        <Capabilities />
        <Projects preview />
        <About preview />
        <Education preview />
      </div>
      <ContactBanner />
    </>
  );
}
function Capabilities() {
  const capabilities = [
    {
      type: "ai",
      title: "Intelligent applications",
      description:
        "Conversational AI, LLM workflows, and multi-agent systems that connect ideas with useful applications.",
      tags: ["Generative AI", "CrewAI", "LangChain"],
    },
    {
      type: "data",
      title: "Clarity through data",
      description:
        "From exploratory analysis to interactive dashboards—making patterns visible and insights easier to use.",
      tags: ["Python", "SQL", "Power BI"],
    },
    {
      type: "code",
      title: "Ideas into interfaces",
      description:
        "Responsive frontends and API integrations that bring data and intelligent systems into everyday workflows.",
      tags: ["React", "FastAPI", "REST APIs"],
    },
  ];
  return (
    <section id="expertise" className="content-section capability-section">
      <div className="capability-heading">
        <p className="eyebrow">THE INTERSECTION OF IDEAS & EXECUTION</p>
        <h2>
          Different disciplines.
          <br />
          <em>One practical mindset.</em>
        </h2>
        <p>
          I bring engineering thinking to the way I explore data, build
          intelligent systems, and develop software.
        </p>
      </div>
      <div className="capability-grid">
        {capabilities.map((item, index) => (
          <article className="capability-card" key={item.type}>
            <div className="capability-top">
              <span className="capability-icon">
                <Icon type={item.type} />
              </span>
              <span className="small-label">0{index + 1}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="capability-tools">{item.tags.join(" / ")}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Projects({ preview = false }) {
  return (
    <section className="content-section projects-section">
      <SectionHeading
        number="01"
        eyebrow="SELECTED WORK"
        title={preview ? "Ideas, put into practice." : "Built with curiosity."}
      >
        {preview && (
          <Link to="/projects" className="text-link">
            All projects <Arrow />
          </Link>
        )}
      </SectionHeading>
      {!preview && (
        <p className="section-intro">
          A selection of my work across intelligent agents, machine learning,
          and data analytics. Explore the code behind each project.
        </p>
      )}
      <div className="project-grid">
        {profile.projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <ExternalLink
              href={project.link}
              className={`project-art project-art-${index}`}
            >
              <span className="project-art-label">
                {
                  ["DATA / ANALYTICS", "AI / AUTOMATION", "ML / CLUSTERING"][
                    index
                  ]
                }
              </span>
              <ProjectGraphic index={index} />
              <span className="round-arrow">
                <Arrow />
              </span>
            </ExternalLink>
            <div className="project-meta">
              <span>0{index + 1}</span>
              <span>{project.period}</span>
            </div>
            <h3>
              <ExternalLink href={project.link}>{project.title}</ExternalLink>
            </h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <ExternalLink
              href={project.link}
              className="text-link project-source"
            >
              View source <Arrow />
            </ExternalLink>
          </article>
        ))}
      </div>
    </section>
  );
}
function ProjectGraphic({ index }) {
  if (index === 0)
    return (
      <div className="dashboard-graphic" aria-hidden="true">
        <div className="graphic-title">
          Ride insights <span>↗</span>
        </div>
        <div className="chart-columns">
          {[36, 65, 48, 85, 62, 100, 77].map((height, i) => (
            <span key={i} style={{ height: `${height}%` }} />
          ))}
        </div>
        <div className="chart-baseline">
          BOOKINGS <span>REVENUE</span>
        </div>
      </div>
    );
  if (index === 1)
    return (
      <div className="agent-graphic" aria-hidden="true">
        <span className="agent-node">Research</span>
        <span className="agent-line">↓</span>
        <span className="agent-core">✳</span>
        <span className="agent-line">↓</span>
        <span className="agent-node">Write & create</span>
      </div>
    );
  return (
    <div className="cluster-graphic" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          className={`cluster-dot group-${i % 3}`}
          style={{
            left: `${14 + ((i * 29) % 75)}%`,
            top: `${16 + ((i * 17) % 70)}%`,
          }}
        />
      ))}
      <span className="cluster-axis">UNDERSTAND THE PATTERNS ↗</span>
    </div>
  );
}
function About({ preview = false }) {
  return (
    <section className="content-section about-section">
      <SectionHeading
        number="02"
        eyebrow="A LITTLE ABOUT ME"
        title="Engineering meets exploration."
      />
      <div className="about-layout">
        <p className="about-statement">
          A foundation in engineering.
          <br />A fascination with <em>intelligence.</em>
        </p>
        <div>
          <p>{profile.bio}</p>
          <p>
            My work connects Python, machine learning, and full stack
            development—from understanding data to building applications people
            can use.
          </p>
          {preview ? (
            <Link to="/about" className="text-link">
              More about my journey <Arrow />
            </Link>
          ) : (
            <Link to="/experience" className="text-link">
              Explore my experience <Arrow />
            </Link>
          )}
        </div>
      </div>
      {!preview && (
        <div className="about-details">
          <div>
            <span className="small-label">EDUCATION</span>
            <h3>NITK Surathkal</h3>
            <p>
              {profile.education[0].field} · {profile.education[0].period}
            </p>
          </div>
          <div>
            <span className="small-label">FOCUS</span>
            <h3>AI, data & useful software</h3>
            <p>LLMs, conversational AI, machine learning, and analytics.</p>
          </div>
          <div>
            <span className="small-label">CONNECT</span>
            <h3>Let’s build something</h3>
            <a href={`mailto:${profile.email}`}>{profile.email} ↗</a>
          </div>
        </div>
      )}
    </section>
  );
}
function Education({ preview = false }) {
  return (
    <section className="content-section">
      <SectionHeading
        number="03"
        eyebrow="EDUCATION & QUALIFICATIONS"
        title="A foundation for what’s next."
      >
        {preview && (
          <Link to="/education" className="text-link">
            Education details <Arrow />
          </Link>
        )}
      </SectionHeading>
      <div className="education-list">
        {(preview ? profile.education.slice(0, 1) : profile.education).map(
          (edu) => (
            <article className="education-row" key={edu.school}>
              <div className="education-monogram">{edu.monogram}</div>
              <div className="education-main">
                <p className="small-label">{edu.degree}</p>
                <h3>{edu.school}</h3>
                <p>{edu.field}</p>
              </div>
              {(edu.period || edu.cgpa || edu.percentage) && (
                <div className="education-result">
                  {edu.period && <span>{edu.period}</span>}
                  {edu.cgpa && (
                    <strong>
                      {edu.cgpa}
                      <small> CGPA</small>
                    </strong>
                  )}
                  {edu.percentage && (
                    <>
                      <span>{edu.resultLabel}</span>
                      <strong>{edu.percentage}</strong>
                    </>
                  )}
                </div>
              )}
            </article>
          ),
        )}
      </div>
      {!preview && (
        <div className="coursework">
          <h3>Additional coursework</h3>
          <div className="tags">
            {profile.skills.Courses.map((course) => (
              <span key={course}>{course}</span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
function Experience() {
  return (
    <section className="content-section">
      <SectionHeading
        number="04"
        eyebrow="EXPERIENCE & ACHIEVEMENTS"
        title="Learning by building."
      />
      <div className="experience-list">
        {profile.experience.map((exp, index) => (
          <article className="experience-row" key={exp.company}>
            <div className="experience-date">
              <span className="experience-marker" aria-hidden="true">
                <Icon type={index === 2 ? "code" : "ai"} />
              </span>
              <p>{exp.period}</p>
              <span>{exp.location}</span>
            </div>
            <div>
              <p className="small-label">{exp.company}</p>
              <h3>{exp.position}</h3>
              {exp.employmentType && (
                <span className="employment-type">{exp.employmentType}</span>
              )}
              <ul>
                {exp.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Skills() {
  return (
    <section className="content-section">
      <SectionHeading
        number="05"
        eyebrow="TOOLS OF THE TRADE"
        title="The toolkit behind the work."
      />
      <p className="section-intro">
        The languages, frameworks, and tools I use to explore data and build
        applications.
      </p>
      <div className="skills-grid">
        {Object.entries(profile.skills)
          .filter(([name]) => name !== "Courses")
          .map(([name, skills], i) => (
            <article className="skill-group" key={name}>
              <div className="skill-top">
                <span className="capability-icon">
                  <Icon
                    type={i === 0 ? "data" : i === 1 || i === 3 ? "code" : "ai"}
                  />
                </span>
                <span className="small-label">0{i + 1}</span>
              </div>
              <h3>{name}</h3>
              <div className="tags">
                {skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}
function ContactBanner() {
  return (
    <section className="contact-banner">
      <div className="contact-orbit" aria-hidden="true">
        <span />
        <span />
        <span />
        <Icon />
      </div>
      <div className="page-width">
        <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
        <h2>
          Let’s make it <em>happen.</em>
        </h2>
        <Link to="/contact" className="button button-dark">
          Start a conversation <Arrow />
        </Link>
      </div>
    </section>
  );
}
function Contact() {
  const [draft, setDraft] = useState({ name: "", email: "", message: "" });
  const [opened, setOpened] = useState(false);
  function submit(event) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${draft.name}`);
    const body = encodeURIComponent(
      `${draft.message}\n\nFrom: ${draft.name}\nReply to: ${draft.email}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }
  return (
    <section className="content-section">
      <SectionHeading
        number="06"
        eyebrow="GET IN TOUCH"
        title="Good things start with a hello."
      />
      <div className="contact-layout">
        <div>
          <p className="section-intro">
            Have an opportunity, an idea, or a question about my work? I’d love
            to hear from you.
          </p>
          <div className="contact-detail">
            <span className="small-label">EMAIL</span>
            <a href={`mailto:${profile.email}`}>{profile.email} ↗</a>
          </div>
          <div className="contact-detail">
            <span className="small-label">PHONE</span>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          </div>
          <div className="contact-detail">
            <span className="small-label">LOCATION</span>
            <span>{profile.location}</span>
          </div>
          <div className="social-links">
            <ExternalLink href={github}>GitHub ↗</ExternalLink>
            <ExternalLink href={linkedin}>LinkedIn ↗</ExternalLink>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="How should I call you?"
          />
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={draft.email}
            onChange={(e) => setDraft({ ...draft, email: e.target.value })}
            placeholder="you@example.com"
          />
          <label htmlFor="message">What’s on your mind?</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            value={draft.message}
            onChange={(e) => setDraft({ ...draft, message: e.target.value })}
            placeholder="Tell me a little about your idea…"
          />
          <p className="form-note">
            This opens a draft in your email app. Review it and press send
            there.
          </p>
          <button type="submit" className="button button-dark">
            Open email draft <Arrow />
          </button>
          {opened && (
            <p role="status" className="form-note">
              Your email app was requested. If it didn’t open, email me directly
              at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
function NotFound() {
  return (
    <section className="content-section">
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1>Let’s get you back.</h1>
      <Link className="button button-dark" to="/">
        Back to home <Arrow />
      </Link>
    </section>
  );
}
function Footer() {
  return (
    <footer className="site-footer page-width">
      <Link to="/" className="wordmark">
        sg<span>.</span>
      </Link>
      <p>© {new Date().getFullYear()} Saurabh Gupta</p>
      <div>
        <ExternalLink href={github}>GitHub ↗</ExternalLink>
        <a href={`mailto:${profile.email}`}>Say hello ↗</a>
      </div>
    </footer>
  );
}
function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          {[
            ["about", <About />],
            ["projects", <Projects />],
            ["education", <Education />],
            ["experience", <Experience />],
            ["skills", <Skills />],
            ["contact", <Contact />],
          ].map(([path, element]) => (
            <Route
              key={path}
              path={`/${path}`}
              element={
                <div className="page-width interior-page">{element}</div>
              }
            />
          ))}
          <Route
            path="*"
            element={
              <div className="page-width">
                <NotFound />
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
export default App;
