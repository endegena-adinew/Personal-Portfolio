import './../styles/about.css';

const skills = [
  'React',
  'Next.js',
  'JavaScript (ES2022)',
  'Node.js',
  'PostgreSQL',
  'Tailwind CSS',
  'Jest',
  'Responsive Design',
];

const highlights = [
  {
    title: 'Clean, Modern Frontend',
    body: 'Component-driven interfaces built with React, Next.js, and TypeScript — accessible, responsive, and a pleasure to use.'
  },
  {
    title: 'Reliable Data Layer',
    body: 'Schema design, query optimization, and high-availability setups across PostgreSQL, Redis, and Firebase.'
  },
  {
    title: 'Performance First',
    body: 'Profiling, code-splitting, Web Workers, and virtualization — measured results, not guesswork.'
  },
  {
    title: 'Team & Mentorship',
    body: 'Comfortable in agile squads: code reviews, pair programming, and helping junior devs level up.'
  }
];

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <header className="section-head">
          <span className="section-tag">About</span>
          <h2 className="section-title">Developer and Designer.</h2>
          <p className="section-lead">
            A self-driven web developer with one-plus years of experience turning ideas into
            shipped products. I split my time between polished front-end interfaces and the
            data systems that quietly keep them running.
          </p>
        </header>

        <div className="about-grid">
          <div className="about-bio">
            <p>
              I've worked with early-stage startups and established agencies to deliver design
              systems, interactive dashboards, and e-commerce platforms that scale beyond their
              first thousand users. My approach is practical: ship the smallest useful thing,
              measure it, and iterate.
            </p>
          </div>

          <div className="about-highlights">
            {highlights.map((h) => (
              <article className="highlight-card" key={h.title}>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="skills">
          <span className="skills-label">Toolkit</span>
          <div className="skills-list">
            {skills.map((s) => (
              <span className="skill-pill" key={s}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
