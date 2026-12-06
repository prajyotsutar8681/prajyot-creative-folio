import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AadhaarVisual, InterviewVisual, MriVisual, ReachFoundryVisual } from "@/components/project-visuals";
import { experience, links, projects, skills } from "@/data/portfolio";

const navItems = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
] as const;

const process = [
  ["01", "Understand", "Find the real problem, user, and constraints."],
  ["02", "Design", "Shape the architecture, experience, and technical approach."],
  ["03", "Build", "Develop the interface, APIs, data flows, and models."],
  ["04", "Test", "Evaluate behavior, performance, and model output."],
  ["05", "Ship", "Deploy, observe, and keep improving."],
] as const;

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) => entry.isIntersecting && entry.target.classList.add("is-visible"),
        ),
      { threshold: 0.14 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <p>{children}</p>
    </div>
  );
}

function ExternalButton({
  href,
  children,
  download,
}: {
  href: string;
  children: React.ReactNode;
  download?: boolean;
}) {
  return (
    <Button asChild variant="portfolioOutline" size="lg">
      <a
        href={href}
        target={download ? undefined : "_blank"}
        rel={download ? undefined : "noopener noreferrer"}
        title={download ? undefined : "Opens in a new tab"}
        download={download ? "Resume_Prajyot_Sutar.pdf" : undefined}
      >
        {children}
        <ArrowUpRight />
      </a>
    </Button>
  );
}

export function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  useReveal();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="portfolio-page">
      <div className="scroll-progress" ref={progressRef} />
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="wordmark" href="#top" aria-label="Prajyot Sutar — back to top">
          <span>PS</span>
          <b>PRAJYOT SUTAR</b>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <Button asChild className="header-cta">
          <a href="#contact">
            Let's talk <ArrowUpRight />
          </a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </header>
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map(([label, href], index) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}</span>
              {label}
            </a>
          ))}
        </nav>
      )}

      <main id="top">
        <section className="hero dark-section" aria-labelledby="hero-title">
          <div className="hero-grid" />
          <div className="hero-copy">
            <p className="eyebrow hero-reveal delay-1">
              <i /> Open to software development opportunities
            </p>
            <h1 id="hero-title" className="hero-title">
              <span className="hero-reveal delay-2">AI & FULL-STACK</span>
              <span className="hero-reveal delay-3 accent-text">DEVELOPER</span>
            </h1>
            <p className="hero-summary hero-reveal delay-4">
              Building intelligent applications, machine learning systems, and practical software
              experiences that solve real problems.
            </p>
            <div className="hero-actions hero-reveal delay-5">
              <Button asChild variant="portfolio" size="lg">
                <a href="#work">
                  View my work <ArrowDown />
                </a>
              </Button>
              <Button asChild variant="portfolioOutline" size="lg">
                <a href="#contact">
                  Let's connect <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
          <div className="hero-portrait hero-reveal delay-3">
            <span className="portrait-ring" />
            <div className="portrait-frame">
              <img src="/prajyot-headshot.jpg" alt="Prajyot Sutar" fetchPriority="high" />
            </div>
            <span className="portrait-index">CSE / 2027</span>
          </div>
          <div className="hero-meta hero-reveal delay-5">
            <span>
              <MapPin /> Maharashtra, India
            </span>
            <a href="#statement">
              Scroll to explore <ArrowDown />
            </a>
          </div>
        </section>

        <section id="statement" className="statement-section light-section">
          <SectionLabel number="01">Positioning</SectionLabel>
          <div className="statement-layout" data-reveal>
            <h2>
              I BUILD SOFTWARE
              <br />
              THAT TURNS <em>COMPLEX</em>
              <br />
              PROBLEMS INTO
              <br />
              USEFUL EXPERIENCES.
            </h2>
            <p>
              I work across <b>AI</b>, machine learning, full-stack development, data, and APIs —
              connecting intelligent systems to products people can actually use.
            </p>
          </div>
        </section>

        <section id="work" className="work-section dark-section">
          <SectionLabel number="02">Selected work</SectionLabel>
          <div className="section-heading" data-reveal>
            <h2>
              THINGS I'VE BUILT,
              <br />
              <span>EXPERIMENTED WITH</span>
              <br />
              AND SHIPPED.
            </h2>
            <p>
              Four projects that show how I move between product engineering, applied AI, and data.
            </p>
          </div>
          <div className="projects-list">
            {projects.map((project, index) => (
              <article
                className={`project-block ${index % 2 === 1 ? "project-reverse" : ""}`}
                key={project.slug}
                data-reveal
              >
                <div className="project-visual">
                  {project.slug === "interviewverse" ? (
                    <InterviewVisual />
                  ) : project.slug === "reachfoundry" ? (
                    <ReachFoundryVisual />
                  ) : project.slug === "brain-tumor" ? (
                    <MriVisual />
                  ) : (
                    <AadhaarVisual />
                  )}
                </div>
                <div className="project-info">
                  <div className="project-number">
                    <span>{project.number}</span>
                    <p>{project.category}</p>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <p className="project-role">
                    <span>MY CONTRIBUTION</span>
                    {project.role}
                  </p>
                  <div className="tag-list">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <ExternalButton href={project.github}>
                      <Github /> GitHub
                    </ExternalButton>
                    {project.live && <ExternalButton href={project.live}>Live demo</ExternalButton>}
                  </div>
                  <details className="project-details">
                    <summary>
                      Explore project details <span>+</span>
                    </summary>
                    <div>
                      <h4>Key features</h4>
                      <ul>
                        {project.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="impact-section accent-section">
          <div data-reveal>
            <p className="eyebrow">Built with measurable impact</p>
            <div className="impact-grid">
              <span>
                <b>04</b>
                <small>
                  Featured
                  <br />
                  projects
                </small>
              </span>
              <span>
                <b>02</b>
                <small>
                  Software
                  <br />
                  internships
                </small>
              </span>
              <span>
                <b>93%</b>
                <small>
                  Hybrid model
                  <br />
                  performance
                </small>
              </span>
              <span>
                <b>2025</b>
                <small>
                  UIDAI
                  <br />
                  Hackathon
                </small>
              </span>
            </div>
          </div>
        </section>

        <section id="about" className="about-section light-section">
          <SectionLabel number="03">About me</SectionLabel>
          <div className="about-layout" data-reveal>
            <div className="about-image">
              <img src="/prajyot-headshot.jpg" alt="Portrait of Prajyot Sutar" loading="lazy" />
              <span>
                BASED IN
                <br />
                MAHARASHTRA
              </span>
            </div>
            <div className="about-copy">
              <h2>
                GET TO
                <br />
                <em>KNOW ME.</em>
              </h2>
              <p className="about-lead">
                I'm Prajyot Prashant Sutar, a final-year Computer Science Engineering student
                focused on AI, machine learning, and full-stack software development.
              </p>
              <p>
                I enjoy turning ideas into working products and building systems that combine
                intelligent models with practical software engineering.
              </p>
              <div className="about-actions">
                <ExternalButton href="/Resume_Prajyot_Sutar.pdf">View resume</ExternalButton>
                <ExternalButton href="/Resume_Prajyot_Sutar.pdf" download>
                  <Download /> Download
                </ExternalButton>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="skills-section dark-section">
          <SectionLabel number="04">Technical toolkit</SectionLabel>
          <div className="skills-heading" data-reveal>
            <h2>
              TOOLS I USE
              <br />
              TO <span>BUILD & SHIP.</span>
            </h2>
          </div>
          <div className="skills-list" data-reveal>
            {skills.map((group, index) => (
              <div className="skill-row" key={group.label}>
                <span>0{index + 1}</span>
                <h3>{group.label}</h3>
                <div>
                  {group.items.map((skill) => (
                    <b key={skill}>{skill}</b>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="experience-section light-section">
          <SectionLabel number="05">Experience</SectionLabel>
          <h2 className="experience-title" data-reveal>
            LEARNING BY
            <br />
            <em>BUILDING.</em>
          </h2>
          <div className="experience-list">
            {experience.map((item) => (
              <article key={item.number} data-reveal>
                <span className="exp-number">{item.number}</span>
                <div className="exp-main">
                  <p>{item.date}</p>
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                  <p>{item.summary}</p>
                </div>
                <div className="exp-facts">
                  {item.facts.map((fact) => (
                    <span key={fact}>{fact}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="credentials-grid" data-reveal>
            <div>
              <p className="eyebrow">Education</p>
              <h3>B.Tech in Computer Science Engineering</h3>
              <p>Government College of Engineering, Kolhapur · June 2027</p>
              <b>CGPA 7.3</b>
            </div>
            <div>
              <p className="eyebrow">Certifications</p>
              <ul>
                <li>
                  Software Engineering Job Simulation <span>Walmart Global Tech</span>
                </li>
                <li>
                  AI Tools Expert <span>be10X</span>
                </li>
                <li>
                  Power BI Data Visualization <span>Office Masters</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Beyond the code</p>
              <h3>UIDAI Hackathon 2025</h3>
              <p>Built an analytics platform for Aadhaar adoption and demographic datasets.</p>
              <b>Active LeetCode practitioner</b>
            </div>
          </div>
        </section>

        <section className="process-section dark-section">
          <SectionLabel number="06">Working process</SectionLabel>
          <div className="process-heading" data-reveal>
            <h2>
              HOW I<br />
              <span>BUILD.</span>
            </h2>
            <p>A practical loop from ambiguity to a product in the hands of users.</p>
          </div>
          <div className="process-list">
            {process.map(([number, title, body]) => (
              <div key={number} data-reveal>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{body}</p>
                <ArrowUpRight />
              </div>
            ))}
          </div>
        </section>
        <section className="philosophy-section light-section">
          <p className="eyebrow">A working philosophy</p>
          <blockquote data-reveal>
            GOOD SOFTWARE ISN'T JUST ABOUT WRITING CODE.{" "}
            <em>IT'S ABOUT SOLVING THE RIGHT PROBLEM.</em>
          </blockquote>
          <p>
            I enjoy working at the intersection of AI and software engineering — building systems
            that are technically meaningful and genuinely useful.
          </p>
        </section>

        <section id="contact" className="contact-section accent-section">
          <div data-reveal>
            <p className="eyebrow">Available for SDE opportunities</p>
            <h2>
              HAVE AN IDEA?
              <br />
              <span>LET'S BUILD IT.</span>
            </h2>
            <p>
              Whether you're looking for a software developer, AI builder, or someone who enjoys
              turning difficult problems into working products — let's talk.
            </p>
            <div className="contact-actions">
              <Button asChild variant="portfolio" size="lg">
                <a href={links.emailCompose} target="_blank" rel="noopener noreferrer">
                  <Mail /> Email me
                </a>
              </Button>
              <ExternalButton href={links.linkedin}>
                <Linkedin /> LinkedIn
              </ExternalButton>
              <ExternalButton href={links.github}>
                <Github /> GitHub
              </ExternalButton>
            </div>
            <div className="direct-contact">
              <a href={links.email}>prajyotsutar8681@gmail.com</a>
              <a href={links.phone}>
                <Phone /> +91 8275502257
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer dark-section">
        <div className="footer-top">
          <p>AI & FULL-STACK DEVELOPER</p>
          <a href="#top">
            Back to top <ArrowUpRight />
          </a>
        </div>
        <h2>
          PRAJYOT
          <br />
          <span>SUTAR</span>
        </h2>
        <div className="footer-bottom">
          <span>© 2026 Prajyot Sutar</span>
          <nav>
            {navItems.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div>
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={links.email}>Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
