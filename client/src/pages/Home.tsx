import CosmicParticles from "@/components/CosmicParticles";
import HeroIngestionVortex, { VortexHud } from "@/components/HeroIngestionVortex";
import { LazyMotion, MotionConfig, domAnimation, m, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Check, Code2, Database, Menu, Radio, Send, X, Github, AlertCircle, Mic, Sparkles, Target } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "StoreMind",
    kind: "AI · RETAIL",
    description: "Agent-readiness and commerce intelligence for messy seller catalogs—with a hard gate that blocks unready products.",
    tags: ["Vertex AI", "Firestore", "Cloud Run"],
    visual: "stream",
    url: "https://github.com/Crunchygrunt/Retail_Revoluts_StoreMind",
    architecture: [
      "Seller catalog\nCSV · photos",
      "Layer 0\nValidate & normalize",
      "Gemini\nStructure catalog",
      "Reflexion\nGrounded repair",
      "Readiness gate\nFail closed",
      "ACP · UCP · ONDC\nStorefront + MCP",
    ],
    stacks: [
      ["AI & intelligence", "Vertex AI · Gemini · Gemini Embeddings"],
      ["Application", "Python · FastAPI · React · Vite"],
      ["Cloud & data", "Cloud Run · Firestore · Cloud Storage · Firebase Hosting"],
      ["Commerce protocols", "ACP · UCP · ONDC · MCP"],
    ],
  },
  {
    number: "02",
    title: "ATLAS",
    kind: "LLM TELEMETRY · OBSERVABILITY",
    description: "An evaluation pipeline that turns LLM-agent decisions into a tested warehouse and live leaderboard.",
    tags: ["Python", "DuckDB + dbt", "Prefect"],
    visual: "aster",
    url: "https://github.com/Crunchygrunt/Email_RL",
    architecture: [
      "LLM agent\nInbox triage",
      "Telemetry hooks\nRuntime + client",
      "Parquet events\nJoined by email_id",
      "DuckDB + dbt\nStage → mart",
      "Quality gate\n3 validation layers",
      "Streamlit\nLeaderboard + traces",
    ],
    stacks: [
      ["Language & environment", "Python 3.11+ · OpenEnv"],
      ["Warehouse", "DuckDB · Parquet · dbt"],
      ["Orchestration & CI", "Prefect · GitHub Actions"],
      ["Experience", "Streamlit dashboard · OpenAI-compatible LLMs"],
    ],
  },
  {
    number: "03",
    title: "Community Impact Intelligence",
    kind: "CSR · IN PROGRESS",
    status: "IN PROGRESS",
    description: "A voice-led evidence and intelligence loop that helps CSR teams understand community needs, decide what to investigate, and measure whether interventions work.",
    tags: ["Voice evidence", "Community needs", "Outcome measurement"],
    visual: "impact",
    stackLabel: "THREE PRODUCT PILLARS",
    architecture: [
      "Voice capture\nWhat happened?",
      "Evidence\nWhat did people say?",
      "Needs intelligence\nWhat needs attention?",
      "CSR action\nInvestigate or respond",
      "Outcome measurement\nDid it work?",
    ],
    stacks: [
      ["Evidence", "Voice-based capture of what happened and what people said."],
      ["Intelligence", "Surface community needs and guide CSR teams on what to investigate or do."],
      ["Impact", "Measure whether interventions produce the intended outcomes."],
      ["Product direction", "Voice capture is the entry point; needs intelligence is the differentiator; outcome measurement is the value proposition."],
    ],
  },
];

const skillGroups = [
  { title: "Data & systems", icon: Database, items: ["Data pipelines", "Distributed systems", "SQL & modeling", "Cloud infrastructure"] },
  { title: "AI & intelligence", icon: BrainCircuit, items: ["Applied AI", "LLM applications", "Retrieval systems", "Evaluation"] },
  { title: "Engineering", icon: Code2, items: ["Python", "TypeScript", "APIs & services", "Testing & reliability"] },
];

const navItems = ["About", "Projects", "Skills", "Contact"];

type ContactField = "name" | "email" | "message";

function getContactFieldError(field: ContactField, value: string): string {
  const normalized = value.trim();
  if (!normalized) {
    return field === "name"
      ? "Please enter your name."
      : field === "email"
      ? "Please enter your email address."
      : "Please add a message.";
  }
  if (field === "name" && normalized.length > 100) return "Your name must be 100 characters or fewer.";
  if (field === "email" && (normalized.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized))) {
    return "Enter a valid email address, such as name@example.com.";
  }
  if (field === "message" && normalized.length > 5000) return "Your message must be 5,000 characters or fewer.";
  return "";
}

function ProjectVisual({ type }: { type: string }) {
  const reduceMotion = useReducedMotion();
  const artRef = useRef<HTMLDivElement>(null);
  const inView = useInView(artRef, { margin: "48px 0px" });

  if (type === "stream") {
    return (
      <div className="project-art stream-art" aria-hidden="true">
        <div className="stream-top">
          <span className="live-badge">● LIVE</span>
        </div>
        <div className="flow-map">
          <div className="flow-node">
            <span className="node-icon"><Database size={16} /></span>
            <b>Sources</b>
            <small>12 connected</small>
          </div>
          <div className="flow-lines"><i /><i /><i /></div>
          <div className="flow-core">↗</div>
          <div className="flow-lines"><i /><i /><i /></div>
          <div className="flow-node">
            <span className="node-icon"><Radio size={16} /></span>
            <b>Warehouse</b>
            <small>99.98% uptime</small>
          </div>
        </div>
        <div className="spark-bars">
          {[26, 39, 30, 50, 35, 62, 41, 72, 52, 84, 57, 70, 48, 92, 65, 78, 54, 88, 63, 100, 72, 84, 58, 92, 69, 81, 53, 77, 64, 94, 70, 86, 62, 98].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    );
  }

  if (type === "aster") {
    return (
      <div ref={artRef} className="project-art aster-art" aria-hidden="true">
        <m.div
          className="aster-orbit orbit-one"
          initial={{ rotate: -31 }}
          animate={{ rotate: reduceMotion || !inView ? -31 : 329 }}
          transition={{ duration: inView && !reduceMotion ? 72 : 0, repeat: inView && !reduceMotion ? Infinity : 0, ease: "linear" }}
        />
        <m.div
          className="aster-orbit orbit-two"
          initial={{ rotate: 38 }}
          animate={{ rotate: reduceMotion || !inView ? 38 : -322 }}
          transition={{ duration: inView && !reduceMotion ? 96 : 0, repeat: inView && !reduceMotion ? Infinity : 0, ease: "linear" }}
        />
        <m.div
          className="aster-core"
          animate={reduceMotion || !inView ? { y: 0 } : { y: [0, -3, 0] }}
          transition={{ duration: inView && !reduceMotion ? 6 : 0, repeat: inView && !reduceMotion ? Infinity : 0, ease: "easeInOut" }}
        >
          <BrainCircuit size={28} />
        </m.div>
        <div className="aster-node node-a">01 <span>Research notes</span></div>
        <div className="aster-node node-b">02 <span>Trusted sources</span></div>
        <div className="aster-node node-c">03 <span>Clear answers</span></div>
        <span className="aster-spark spark-a">✳</span>
        <span className="aster-spark spark-b">✦</span>
        <div className="aster-caption">KNOWLEDGE, IN ORBIT</div>
      </div>
    );
  }

  return (
    <div className="project-art impact-art" aria-hidden="true">
      <div className="impact-flow">
        <m.div className="impact-step" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.42, delay: 0 }}>
          <span className="impact-step-icon"><Mic size={17} /></span>
          <b>Evidence</b>
          <small>Voice &amp; lived experience</small>
        </m.div>
        <ArrowRight className="impact-arrow" size={14} />
        <m.div className="impact-step" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.42, delay: 0.12 }}>
          <span className="impact-step-icon"><Sparkles size={17} /></span>
          <b>Intelligence</b>
          <small>Understand community needs</small>
        </m.div>
        <ArrowRight className="impact-arrow" size={14} />
        <m.div className="impact-step" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.42, delay: 0.24 }}>
          <span className="impact-step-icon"><Target size={17} /></span>
          <b>Impact</b>
          <small>Measure intended outcomes</small>
        </m.div>
      </div>
      <div className="impact-foot">CAPTURE <span /> UNDERSTAND <span /> MEASURE</div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [emailError, setEmailError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const modal = document.querySelector<HTMLElement>(".project-modal");
    const focusable = () =>
      Array.from(
        modal?.querySelectorAll<HTMLElement>(
          'button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
        ) || []
      );
    const closeButton = modal?.querySelector<HTMLElement>(".modal-close");
    closeButton?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) {
        event.preventDefault();
        modal?.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [activeProject]);

  useEffect(() => {
    if (contactStatus !== "sent") return;
    const timer = window.setTimeout(() => setContactStatus("idle"), 6000);
    return () => window.clearTimeout(timer);
  }, [contactStatus]);

  const updateFieldError = (field: ContactField, value: string) => {
    const error = getContactFieldError(field, value);
    setFieldErrors((previous) => {
      const next = { ...previous };
      if (error) next[field] = error;
      else delete next[field];
      return next;
    });
    return error;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };
    const errors: Partial<Record<ContactField, string>> = {};
    (Object.keys(values) as ContactField[]).forEach((field) => {
      const error = getContactFieldError(field, values[field]);
      if (error) errors[field] = error;
    });
    setFieldErrors(errors);
    setEmailError(errors.email || "");
    const firstInvalid = (Object.keys(values) as ContactField[]).find((field) => errors[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    setContactStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: formData.get("website") }),
      });
      const result = await response.json().catch(() => ({ ok: false }));
      if (!response.ok || !result.ok) throw new Error(result.message || "Message could not be sent.");

      if (!result.ignored) {
        const configResponse = await fetch("/api/contact/config", { cache: "no-store" });
        const config = await configResponse.json().catch(() => ({}));
        if (!configResponse.ok || !config.accessKey) throw new Error("Email delivery is not configured.");

        const delivery = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: config.accessKey,
            name: result.submission.name,
            email: result.submission.email,
            message: result.submission.message,
            subject: "New portfolio inquiry — Yuvraj Singh",
            from_name: "Yuvraj Singh Portfolio",
            replyto: result.submission.email,
          }),
        });
        const deliveryResult = await delivery.json().catch(() => ({ success: false }));
        if (!delivery.ok || deliveryResult.success !== true) throw new Error("Message could not be delivered.");
      }

      form.reset();
      setEmailError("");
      setFieldErrors({});
      setContactStatus("sent");
    } catch {
      setContactStatus("error");
    }
  };

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className="site-shell">
          <CosmicParticles />
          <div className="cosmic-glow glow-one" />
          <div className="cosmic-glow glow-two" />
          <div className="pipeline-persistent-visual">
            <div className="pipeline-parallax-layer">
              <m.div
                className="hero-visual"
                role="img"
                aria-label="A cosmic orbital display with a luminous planet, glowing rings, and orbiting markers"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="orbit orbit-large" />
                <div className="orbit orbit-mid" />
                <div className="orbit orbit-small" />
                <div className="planet-halo" />
                <div className="planet">
                  <div className="planet-shine" />
                </div>
                <div className="planet-ring" />
                <span className="orbit-dot dot-blue" />
                <span className="orbit-dot dot-white" />
                <span className="orbit-dot dot-cyan" />
                <div className="floating-card card-status">
                  <span className="status-pulse" />
                  <div>
                    <b>Building in orbit</b>
                    <small>Reliable systems, real impact</small>
                  </div>
                </div>
                <div className="floating-card card-code">
                  <span className="code-icon">&lt;/&gt;</span>
                  <div>
                    <b>System online</b>
                    <small>All signals nominal</small>
                  </div>
                </div>
              </m.div>
              <HeroIngestionVortex />
            </div>
            <VortexHud />
          </div>

          <header className="site-header">
            <a className="wordmark" href="#home" aria-label="Yuvraj Singh, home">
              <span className="mark">Y<span>.</span></span>
              <span className="wordmark-name">YUVRAJ SINGH</span>
            </a>
            <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                  {item}
                </a>
              ))}
              <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
                Let's talk <ArrowUpRight size={14} />
              </a>
            </nav>
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </header>

          <main>
            <section className="hero section-wrap" id="home">
              <m.div
                className="hero-copy"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="eyebrow">
                  <span className="status-pulse" /> SOFTWARE ENGINEER <span className="eyebrow-divider">/</span> INDEPENDENT BUILDER
                </div>
                <h1>
                  Yuvraj
                  <br />
                  <span className="name-second">
                    Singh<span className="name-period">.</span>
                  </span>
                </h1>
                <p className="hero-role">Software Engineer · Independent Builder</p>
                <p className="hero-tagline">I like understanding things. I like building them even more.</p>
                <p className="hero-supporting">
                  Working across data engineering, software, and applied AI to turn complex problems into dependable systems and ideas into products people can actually use.
                </p>
                <div className="hero-actions">
                  <a className="button-primary" href="#projects">
                    Explore my work <ArrowRight size={17} />
                  </a>
                  <a className="button-quiet" href="#contact">
                    Get in touch <ArrowUpRight size={16} />
                  </a>
                </div>
                <div className="hero-footnote">
                  <span className="footnote-line" />
                  <span>Curious enough to explore. Grounded enough to engineer.</span>
                </div>
              </m.div>
              <div className="hero-visual-spacer" aria-hidden="true" />
            </section>

            <div className="scroll-cue">
              <a href="#about">
                <span>SCROLL TO EXPLORE</span>
                <ArrowDown size={15} />
              </a>
              <span className="scroll-line" />
            </div>

            <section className="about section-wrap section-pad" id="about">
              <div className="section-kicker">
                <span>01</span> A LITTLE ABOUT ME
              </div>
              <div className="about-layout">
                <div className="about-heading">
                  <h2>
                    I build things at the
                    <br />
                    intersection of <em>engineering and curiosity.</em>
                  </h2>
                  <p className="about-note">This is how I think: understand the problem, then build something dependable.</p>
                </div>
                <div className="about-copy">
                  <p className="about-lead">
                    I'm interested in understanding how things work, solving problems that matter, and building systems that make complex things simpler.
                  </p>
                  <p>
                    My work spans data engineering, software development, and applied AI. I enjoy working beneath the surface—understanding how data moves, how systems connect, where things break, and what it takes to make them reliable.
                  </p>
                  <p>
                    Beyond the day-to-day, I explore ideas, experiment with emerging technologies, and build products of my own—from making AI agents more observable to turning messy information into useful intelligence and applying technology to real-world challenges.
                  </p>
                  <p>
                    I believe good engineering is about more than making things work. It's about understanding the problem, making thoughtful decisions, and building something that lasts.
                  </p>
                  <a className="text-link" href="#contact">
                    A little more about how I work <ArrowRight size={16} />
                  </a>
                </div>
              </div>
              <div className="about-stats">
                <div>
                  <strong>
                    01<span>—</span>
                  </strong>
                  <span>
                    Engineering mindset<small>Understand systems. Build them to last.</small>
                  </span>
                </div>
                <div>
                  <strong>∞</strong>
                  <span>
                    Always exploring<small>New technologies. New possibilities.</small>
                  </span>
                </div>
                <div>
                  <strong>
                    AI<span>+</span>
                  </strong>
                  <span>
                    Practical innovation<small>Ideas that solve real problems.</small>
                  </span>
                </div>
              </div>
            </section>

            <section className="projects section-wrap section-pad" id="projects">
              <div className="section-head">
                <div>
                  <div className="section-kicker">
                    <span>02</span> SELECTED WORK · THIS IS WHAT I BUILD
                  </div>
                  <h2>
                    Built with <em>intention.</em>
                  </h2>
                </div>
                <a className="text-link desktop-link" href="#contact">
                  Have a project in mind? <ArrowUpRight size={15} />
                </a>
              </div>
              <div className="project-grid">
                {projects.map((project, index) => (
                  <m.article
                    className={`project-card project-${project.visual}`}
                    key={project.number}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.16 }}
                    transition={{ duration: 0.58, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="project-image">
                      <ProjectVisual type={project.visual} />
                      <span className="project-index">
                        {project.number}
                        <span className="project-index-label">{project.visual === "impact" ? "Community Impact" : project.title}</span>
                      </span>
                      {project.status && <span className="project-status">{project.status}</span>}
                    </div>
                    <div className="project-info">
                      <div className="project-kind">{project.kind}</div>
                      <h3>
                        {project.title}
                        <span className="project-arrow">
                          <ArrowUpRight size={18} />
                        </span>
                      </h3>
                      <p>{project.description}</p>
                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <div className="project-actions">
                        <button className="project-details-link" type="button" onClick={() => setActiveProject(project)}>
                          Explore architecture <ArrowRight size={13} />
                        </button>
                        {project.url && (
                          <a className="project-github" href={project.url} target="_blank" rel="noopener noreferrer">
                            <Github size={14} /> View repository <ArrowUpRight size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </m.article>
                ))}
              </div>
              <div className="mobile-project-link">
                <a className="text-link" href="#contact">
                  Have a project in mind? <ArrowUpRight size={15} />
                </a>
              </div>
            </section>

            <section className="skills section-wrap section-pad" id="skills">
              <div className="section-kicker">
                <span>03</span> THE TOOLKIT
              </div>
              <div className="skills-intro">
                <h2>
                  Practical by craft.
                  <br />
                  <em>Curious by default.</em>
                </h2>
                <p>A toolkit is only as good as the problems it helps solve. These are the tools and ideas I reach for most.</p>
              </div>
              <div className="skills-grid">
                {skillGroups.map((group, i) => {
                  const Icon = group.icon;
                  return (
                    <article className="skill-card" key={group.title}>
                      <div className="skill-card-top">
                        <span className="skill-index">0{i + 1}</span>
                        <Icon size={19} strokeWidth={1.5} />
                      </div>
                      <h3>{group.title}</h3>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item}>
                            <span className="skill-marker" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="contact section-wrap section-pad" id="contact">
              <div className="contact-heading">
                <div className="section-kicker">
                  <span>04</span> OPEN CHANNEL
                </div>
                <h2>
                  Let's make
                  <br />
                  <em>something matter.</em>
                </h2>
                <p>Have a thoughtful problem, a curious idea, or just want to say hello? My inbox is open.</p>
              </div>

              <div className="contact-form-wrap">
                <div className="form-topline">
                  <span>
                    <i className="status-pulse" /> TRANSMISSION FORM
                  </span>
                  <span>EST. 2 MIN</span>
                </div>
                {contactStatus === "sent" ? (
                  <div className="form-success" role="status" aria-live="polite">
                    <span className="success-particle-burst" aria-hidden="true">
                      <i /><i /><i /><i /><i /><i /><i /><i />
                    </span>
                    <span className="success-icon">
                      <Check size={21} />
                    </span>
                    <h3>Message sent — thank you.</h3>
                    <p>Your message is on its way to Yuvraj’s inbox. You can expect any reply at the email address you provided.</p>
                    <button type="button" className="text-link" onClick={() => setContactStatus("idle")}>
                      Send another message <ArrowRight size={15} />
                    </button>
                  </div>
                ) : (
                  <form
                    noValidate
                    onSubmit={handleSubmit}
                    onReset={() => {
                      setFieldErrors({});
                      setEmailError("");
                      setContactStatus("idle");
                    }}
                  >
                    <label htmlFor="name">Your name</label>
                    <input
                      id="name"
                      name="name"
                      maxLength={100}
                      placeholder="e.g. Alex Morgan"
                      required
                      aria-invalid={fieldErrors.name ? "true" : undefined}
                      aria-describedby={fieldErrors.name ? "name-error" : undefined}
                      onBlur={(event) => updateFieldError("name", event.currentTarget.value)}
                      onChange={(event) => {
                        if (fieldErrors.name) updateFieldError("name", event.currentTarget.value);
                      }}
                    />
                    {fieldErrors.name && (
                      <p className="field-error" id="name-error" role="alert">
                        <AlertCircle size={13} />
                        {fieldErrors.name}
                      </p>
                    )}

                    <label htmlFor="email">Email address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      maxLength={254}
                      placeholder="alex@somewhere.com"
                      required
                      aria-invalid={fieldErrors.email ? "true" : undefined}
                      aria-describedby={fieldErrors.email ? "email-error" : undefined}
                      onBlur={(event) => updateFieldError("email", event.currentTarget.value)}
                      onChange={(event) => {
                        if (fieldErrors.email) updateFieldError("email", event.currentTarget.value);
                      }}
                    />
                    {fieldErrors.email && (
                      <p className="field-error" id="email-error" role="alert">
                        <AlertCircle size={13} />
                        {fieldErrors.email}
                      </p>
                    )}

                    <label htmlFor="message">What's on your mind?</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      maxLength={5000}
                      placeholder="Tell me a little about it…"
                      required
                      aria-invalid={fieldErrors.message ? "true" : undefined}
                      aria-describedby={fieldErrors.message ? "message-error" : undefined}
                      onBlur={(event) => updateFieldError("message", event.currentTarget.value)}
                      onChange={(event) => {
                        if (fieldErrors.message) updateFieldError("message", event.currentTarget.value);
                      }}
                    />
                    {fieldErrors.message && (
                      <p className="field-error" id="message-error" role="alert">
                        <AlertCircle size={13} />
                        {fieldErrors.message}
                      </p>
                    )}

                    <div className="contact-honeypot" aria-hidden="true">
                      <label htmlFor="website">Leave this field empty</label>
                      <input id="website" name="website" tabIndex={-1} autoComplete="off" />
                    </div>

                    {contactStatus === "error" && (
                      <div className="form-error-panel" role="alert" aria-live="assertive">
                        <span className="error-icon">
                          <X size={16} />
                        </span>
                        <div>
                          <strong>Message not sent</strong>
                          <p>We couldn’t deliver your message. Your details are still here—please try again.</p>
                        </div>
                      </div>
                    )}

                    <p className="form-note">Messages go to Yuvraj's inbox; automatic email replies are not sent.</p>
                    <div className="form-actions">
                      <button type="reset" className="form-reset" disabled={contactStatus === "sending"}>
                        Clear form
                      </button>
                      <button type="submit" className="button-primary submit-button" disabled={contactStatus === "sending"}>
                        {contactStatus === "sending" ? (
                          <>
                            <span className="uplink-indicator" aria-hidden="true">
                              <i />
                            </span>{" "}
                            Establishing uplink…
                          </>
                        ) : contactStatus === "error" ? (
                          <>
                            Try again <ArrowRight size={15} />
                          </>
                        ) : (
                          <>
                            Send message <Send size={15} />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </section>
          </main>

          <footer className="site-footer section-wrap">
            <a className="wordmark footer-mark" href="#home">
              <span className="mark">Y<span>.</span></span>
              <span className="wordmark-name">YUVRAJ SINGH</span>
            </a>
            <span className="footer-note">Made with care, somewhere among the stars.</span>
            <a className="back-top" href="#home">
              BACK TO TOP ↑
            </a>
          </footer>

          {activeProject && (
            <div
              className="project-modal-backdrop"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setActiveProject(null);
              }}
            >
              <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" tabIndex={-1}>
                <header className="project-modal-head">
                  <div>
                    <div className="project-kind">{activeProject.kind} · PROJECT DETAIL</div>
                    <h2 id="project-modal-title">{activeProject.title}</h2>
                  </div>
                  <button className="modal-close" type="button" aria-label="Close project details" onClick={() => setActiveProject(null)}>
                    <X size={18} />
                  </button>
                </header>
                <p className="modal-summary">{activeProject.description}</p>
                <div className="modal-section-title">
                  <span>01</span> SYSTEM ARCHITECTURE
                </div>
                <div className="architecture-flow">
                  {activeProject.architecture.map((step, index) => (
                    <div className="architecture-step" key={step}>
                      <div className="architecture-node">
                        <span className="architecture-index">0{index + 1}</span>
                        <b>{step.split("\n")[0]}</b>
                        <small>{step.split("\n")[1]}</small>
                      </div>
                      {index < activeProject.architecture.length - 1 && <ArrowRight className="architecture-arrow" size={15} />}
                    </div>
                  ))}
                </div>
                <div className="modal-section-title stack-title">
                  <span>02</span> {activeProject.stackLabel || "TECHNOLOGY STACK"}
                </div>
                <div className="stack-grid">
                  {activeProject.stacks.map(([group, items]) => (
                    <div className="stack-row" key={group}>
                      <span>{group}</span>
                      <b>{items}</b>
                    </div>
                  ))}
                </div>
                <footer className="modal-footer">
                  <span>
                    {activeProject.url ? "Details based on the project repository README." : "Work in progress · technology choices not specified."}
                  </span>
                  {activeProject.url && (
                    <a className="button-primary" href={activeProject.url} target="_blank" rel="noopener noreferrer">
                      Open GitHub repository <Github size={15} />
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </footer>
              </section>
            </div>
          )}
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
