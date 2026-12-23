import { useEffect, useRef, useState } from "react";
import Portrait from "../components/Portrait";
import { Link } from "wouter";
import { profile, experience, projects, portraitAnimation } from "../assets/portfolioData";
import "./Landing.css";

const sections = ["about", "experience", "projects", "interactive", "contact"] as const;
type Section = typeof sections[number];
const experienceTracks = ["backend", "infrastructure"] as const;
type ExperienceTrack = typeof experienceTracks[number];
const trackNames: Record<ExperienceTrack, string> = { backend: "Backend", infrastructure: "Infrastructure" };

function useDirectoryTyping(section: Section) {
  const [directory, setDirectory] = useState<Section>(section);
  const [command, setCommand] = useState("");
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion)
    {
      setDirectory(section);
      setCommand('');
      return;
    }

    const target = directory === section ? '' : `cd ~/${section}`;

    if (command === target && !target) return;

    const deleting = !target.startsWith(command);
    const timeout = window.setTimeout(() => {
      if (command === target)
      {
        setDirectory(section);
        setCommand('');
      }
      else
      {
        setCommand(deleting ? command.slice(0, -1) : target.slice(0, command.length + 1));
      }
    }, command === target ? 220 : deleting ? 24 : 42);
    return () => window.clearTimeout(timeout);
  }, [command, directory, section, reducedMotion]);

  return { directory: reducedMotion ? section : directory, command: reducedMotion ? '' : command };
}

function Landing()
{
  const homeRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<Section>("about");
  const { directory, command } = useDirectoryTyping(activeSection);
  const [focusedTrack, setFocusedTrack] = useState<ExperienceTrack | null>(null);

  useEffect(() => {
    const home = homeRef.current;
    const header = headerRef.current;
    if (!home || !header) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const headerHeight = header.getBoundingClientRect().height;
      home.style.setProperty("--home-header-height", `${headerHeight}px`);
      const firstSection = home.querySelector("main > section");
      const anchorOffset = firstSection ? parseFloat(getComputedStyle(firstSection).scrollMarginTop) : headerHeight;
      const readingLine = Math.max(headerHeight, anchorOffset || 0) + 8;
      let current: Section = "about";

      for (const id of sections)
      {
        const element = home.querySelector<HTMLElement>(`#${id}`);
        if (element && element.getBoundingClientRect().top <= readingLine) current = id;
      }

      setActiveSection(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(header);
    observer.observe(home);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.title = "Jhon Tabio | Software Engineer";
    const favicon = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (favicon) {
      favicon.type = "image/svg+xml";
      favicon.href = "/jtos.svg";
    }
  }, []);

  return (
    <div className="landing" ref={homeRef}>
      <a className="landing_skip" href="#main-content">Skip to content</a>
      <header className="landing_header" ref={headerRef}>
        <div className="landing_header-inner">
          <a className="landing_brand" href="#about" aria-label="Portfolio home">
            <span className="landing_terminal-prompt" aria-hidden="true">
              [client@portfolio <span className="landing_directory">~/{directory}</span>]$ <span className="landing_nav-command">{command}<span className="landing_nav-caret">_</span></span>
            </span>
          </a>
          <nav aria-label="Main navigation">
            {sections.map(section => (
              <a key={section} href={`#${section}`} aria-current={activeSection === section ? "location" : undefined}>
                {section}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} className="landing_main">
        <section id="about" className="landing_hero" aria-labelledby="hero-heading">
          <div className="landing_hero-content">
            <h1 id="hero-heading">{profile.name}</h1>
            <p className="landing_role">{profile.role}</p>
            <p className="landing_muted">{profile.focus}</p>
            <p className="landing_summary">{profile.summary}</p>
            <p className="landing_education">{profile.education}</p>
            <div className="landing_actions">
              <a className="landing_button landing_button--primary" href="#projects">[ View Projects ]</a>
              <a className="landing_button" href={`mailto:${profile.email}`}>[ Contact ]</a>
              {profile.resume && <a className="landing_button" href={profile.resume}>[ resume.pdf ]</a>}
              <a className="landing_button" href={profile.github}>[ GitHub ]</a>
              {profile.linkedin && <a className="landing_button" href={profile.linkedin}>[ LinkedIn ]</a>}
            </div>
          </div>
          {profile.portrait && <Portrait key={profile.portrait} src={profile.portrait} name={profile.name} animation={portraitAnimation} />}
        </section>
        <section id="experience" aria-labelledby="experience-heading">
          <h2 className="landing_section-title" id="experience-heading">Experience</h2>
          <div className="landing_track-headings" role="group" aria-label="Focus experience by discipline">
            {experienceTracks.map(track => (
              <button
                key={track}
                type="button"
                className={`landing_track-toggle landing_track-toggle--${track}`}
                aria-pressed={focusedTrack === track}
                aria-controls="experience-timeline"
                onClick={() => setFocusedTrack(current => current === track ? null : track)}
              >
                <span aria-hidden="true">[ </span>{trackNames[track]}<span aria-hidden="true"> ]</span>
              </button>
            ))}
          </div>
          <div id="experience-timeline" className="landing_timeline" data-focus={focusedTrack ?? 'both'}>
            {experience.map(job => (
              <article key={job.company} className="landing_job">
                <header className="landing_job-heading">
                  <p className="landing_meta">[{job.period}]</p>
                  <h3>{job.role}</h3>
                  <p className="landing_accent">{job.company}</p>
                </header>
                <div className="landing_job-tracks">
                  {experienceTracks.map(track => (
                    <div className={`landing_lane landing_lane--${track}`} key={track} aria-hidden={focusedTrack !== null && focusedTrack !== track ? true : undefined}>
                      <div className={`landing_track landing_track--${track}`}>
                        <h4 className="landing_track-title">{trackNames[track]}</h4>
                        {job[track].length ? <ul>{job[track].map(item => (
                          <li key={item.label}><strong>{item.label}</strong><span>{item.text}</span></li>
                        ))}</ul> : <p className="landing_track-empty" aria-label="No highlights listed">—</p>}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="landing_job-shared">
                  {!!job.shared?.length && <div className="landing_shared-achievements">
                    <h4>Cross-functional</h4>
                    <ul>{job.shared.map(item => <li key={item.label}><strong>{item.label}:</strong> {item.text}</li>)}</ul>
                  </div>}
                  <div className="landing_tags" aria-label="Technologies">{job.stack.map(item => <span key={item}>{item}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="projects" aria-labelledby="projects-heading">
          <h2 className="landing_section-title" id="projects-heading">Featured projects</h2>
          <div className="landing_projects">
            {projects.map(project => (
              <article className="landing_panel" key={project.slug}>
                <p className="landing_meta">drwxr-xr-x &nbsp; {project.slug}</p>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <div className="landing_tags" aria-label="Technologies">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                {project.url && <a className="landing_project-link" href={project.url}>View source ↗</a>}
              </article>
            ))}
          </div>
        </section>
        <section id="interactive" aria-labelledby="interactive-heading">
          <h2 className="landing_section-title" id="interactive-heading">Interactive JTOS</h2>
          <p>Connect to the simulated development server through its command-line interface or graphical desktop.</p><br />
          <p>There you can find a much more interactive and immersive experience on viewing my technical skills. You can find more in-depth stats about my different projects and even some hidden / fun features! Explore and find them all.</p><br />
          <p>[Notice] Currently the graphical experience is unavailable.</p>
          <div className="landing_interfaces">
            <Link href={profile.cli} className="landing_panel landing_interface">
              <div className="landing_preview" aria-hidden="true"><span>[client@portfolio ~]$ whoami</span><br />{profile.name}<br /><span>[client@portfolio ~]$ ls</span><br />Documents/ &nbsp; Downloads/<br /><span>[client@portfolio ~]$ _</span></div>
              <h3>Terminal / CLI →</h3><p>Explore commands, files and directories</p>
            </Link>
            <Link href={"#"} className="landing_panel landing_interface">
              <div className="landing_preview landing_desktop" aria-hidden="true"><div className="landing_mock-window"><div>File Explorer <span>− □ ×</span></div><div>▱ Documents/ <br />▱ Downloads/ <br />▤ welcome.txt</div></div></div>
              <h3>Desktop / GUI →</h3><p>Explore through a graphical file manager (Unavailable)</p>
            </Link>
          </div>
        </section>
        <section id="contact" aria-labelledby="contact-heading">
          <h2 className="landing_section-title" id="contact-heading">Get in touch</h2>
          <p>Interested in working together? Connect with me through the links below</p>
          <div className="landing_actions">
            {profile.email && <a className="landing_button" href={`mailto:${profile.email}`}>[ {profile.email} ]</a>}
            <a className="landing_button" href={profile.github}>[ GitHub ]</a>
            {profile.linkedin && <a className="landing_button" href={profile.linkedin}>[ LinkedIn ]</a>}
            {profile.resume && <a className="landing_button" href={profile.resume}>[ resume.pdf ]</a>}
          </div>
        </section>
      </main>
      <footer className="landing_footer">Portfolio designed &amp; engineered by {profile.name} <a href="#about">^ top</a></footer>
    </div>
  );
}

export default Landing;
