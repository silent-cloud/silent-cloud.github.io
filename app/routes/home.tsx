import type { Route } from "./+types/home";

type Project = {
  number: string;
  name: string;
  type: string;
  description: string;
  repository?: string;
  demo?: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    number: "01",
    name: "Care Home Toolkit",
    type: "Operations toolkit",
    description:
      "A practical toolkit exploring how software can support care homes through planning, documentation, compliance, and reporting.",
    repository: "https://github.com/silent-cloud/care-home-toolkit",
  },
  {
    number: "02",
    name: "Care Home Website",
    type: "Web experience",
    description:
      "A responsive website for Long Creek Haven Care Home, with service information and an image-led introduction to the home.",
    repository: "https://github.com/silent-cloud/care-home-website",
    demo: "https://care-home-website.vercel.app",
    featured: true,
  },
  {
    number: "03",
    name: "Task Checklist Bot",
    type: "Discord bot",
    description:
      "A focused Discord bot built to help the Silent Origins event server keep track of tasks.",
    repository: "https://github.com/silent-cloud/task-checklist-bot",
  },
  {
    number: "04",
    name: "Channel Renaming Bot",
    type: "Discord bot",
    description:
      "A small Discord utility for renaming channels and keeping a server organized.",
    repository: "https://github.com/silent-cloud/channel-renaming-bot",
  },
];

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Projects | silent-cloud" },
    {
      name: "description",
      content:
        "A portfolio of personal projects built while learning full-stack development.",
    },
  ];
}

export default function Home() {
  return (
    <main id="top">
      <section className="hero page-container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">PERSONAL PROJECTS · FULL-STACK DEVELOPMENT</p>
          <h1 id="hero-title">Ideas, turned into useful things.</h1>
          <p className="hero-description">
            A growing collection of projects built to learn, experiment, and
            solve real problems across the stack.
          </p>
          <a className="button button-primary" href="#projects">
            Explore projects <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <img className="hero-image" src="/cloudy_day.png" alt="" />
        </div>
      </section>

      <section className="about-section page-container" id="about">
        <div className="section-heading">
          <p className="eyebrow">ABOUT THIS PORTFOLIO</p>
          <h2>Learning by building.</h2>
        </div>
        <p className="section-copy">
          These personal projects are part of learning full-stack development:
          taking ideas from the interface through the tools and systems
          behind them. Each one is a chance to explore a different problem and
          make something useful.
        </p>
      </section>

      <section className="projects-section" id="projects">
        <div className="page-container">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>A few things I&apos;ve been building.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article
                className={`project-card${
                  project.featured ? " project-card-featured" : ""
                }`}
                key={project.name}
              >
                <span className="card-number">{project.number}</span>
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-links">
                  {project.repository && (
                    <a
                      className="project-link"
                      href={project.repository}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.demo && (
                    <a
                      className="project-link project-link-secondary"
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live demo <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="resume-section page-container" id="resume">
        <div className="resume-heading">
          <div className="section-heading">
            <p className="eyebrow">EXPERIENCE &amp; SKILLS</p>
            <h2>John Salva</h2>
          </div>
        </div>
        <p className="resume-intro">
          Full-stack software engineer with 4+ years of production experience
          modernizing POS and mobile applications with React, Next.js, and
          React Native. Currently building a cross-platform desktop app with
          Electron, TypeScript, and Supabase.
        </p>
        <div className="resume-grid">
          <div className="resume-card">
            <h3>Experience</h3>
            <div className="resume-entry">
              <h4>Programmer</h4>
              <p className="resume-meta">
                Furniture Retail Operations Group · February 2022 – Present
              </p>
              <ul>
                <li>
                  Modernized legacy POS workflows into a responsive web
                  application using Next.js, React, and Ant Design.
                </li>
                <li>
                  Upgraded and deployed features for a truck delivery mobile app
                  using React Native and Expo.
                </li>
                <li>
                  Resolved production issues and built custom software for
                  retail customers.
                </li>
              </ul>
            </div>
            <div className="resume-entry">
              <h3>Education</h3>
              <h4>Bachelor of Science, Computer Science</h4>
              <p className="resume-meta">
                California State University, Sacramento · May 2020
              </p>
              <p>Magna Cum Laude · GPA 3.79</p>
            </div>
          </div>
          <div className="resume-card">
            <h3>Knowledge &amp; skills</h3>
            <dl className="resume-skills">
              <div>
                <dt>Languages</dt>
                <dd>Java, Python, JavaScript, TypeScript, HTML, CSS</dd>
              </div>
              <div>
                <dt>Frameworks &amp; libraries</dt>
                <dd>React, Next.js, React Native, Expo, Electron, Ant Design</dd>
              </div>
              <div>
                <dt>Databases</dt>
                <dd>MySQL, PostgreSQL, Supabase, Revelation OpenInsight</dd>
              </div>
              <div>
                <dt>Tools &amp; methodologies</dt>
                <dd>Git, Eclipse, IntelliJ IDEA, Scrum, Agile Development</dd>
              </div>
              <div>
                <dt>Operating systems</dt>
                <dd>Windows, Linux</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="closing-section page-container">
        <div className="closing-card">
          <div>
            <p className="eyebrow">MORE TO COME</p>
            <h2>Always learning. Always building.</h2>
          </div>
          <a
            className="button button-light"
            href="https://github.com/silent-cloud"
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub <span aria-hidden="true">↗</span>
          </a>
          <div className="closing-decoration" aria-hidden="true" />
        </div>
      </section>
    </main>
  );
}
