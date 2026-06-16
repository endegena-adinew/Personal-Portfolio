import './../styles/projects.css';

const projects = [
  {
    badge: 'In depth',
    title: 'Deep JavaScript Mastery',
    summary:
      'A multi-month deep dive into modern JavaScript: closures, prototypes, the event loop, async patterns, and ES2022 internals — distilled into a custom mini-library.',
    tags: ['JavaScript', 'ES2022', 'Jest'],
    cta: 'Read the case study',
    accent: 'amber'
  },
  {
    badge: 'Team based',
    title: 'EduPlatform Learning Dashboard',
    summary:
      'Cross-functional team of five engineers building an interactive learning dashboard — agile sprints, paired reviews, and a shared component library.',
    tags: ['React', 'Firebase', 'Git'],
    cta: 'Open live demo',
    accent: 'cyan'
  },
  {
    badge: 'Enterprise scale',
    title: 'Warehouse Inventory System',
    summary:
      'Role-based warehouse management platform handling 10k+ daily transactions. Built for performance, real-time sync, and bullet-proof access control.',
    tags: ['Next.js', 'PostgreSQL', 'Redis'],
    cta: 'See the architecture',
    accent: 'violet'
  },
  {
    badge: 'High impact',
    title: 'Logistics Analytics Suite',
    summary:
      'Data-heavy dashboard for a logistics client — millions of records surfaced fast using Web Workers and virtualized tables, with a custom D3 layer for charts.',
    tags: ['TypeScript', 'D3', 'Node.js'],
    cta: 'Explore the build',
    accent: 'rose'
  }
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <header className="section-head">
          <span className="section-tag">Selected work</span>
          <h2 className="section-title">Projects that earned their place on the shelf.</h2>
          <p className="section-lead">
            A small, honest selection of recent work - each one pushed me to learn something new
            and ship something I'd be proud to maintain.
          </p>
        </header>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <article className={`project-card accent-${p.accent}`} key={p.title}>
              <div className="project-index">0{i + 1}</div>
              <div className="project-badge">
                <i className={p.icon} aria-hidden="true"></i>
                <span>{p.badge}</span>
              </div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-summary">{p.summary}</p>
              <ul className="project-tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <a href="#contact" className="project-link">
                <span>{p.cta}</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
