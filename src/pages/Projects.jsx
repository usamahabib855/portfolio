import useScrollReveal from "../hooks/useScrollReveal";

const projects = [
  { id: 1, title: "Fitness Tracker Web Application", description: "A full-stack fitness tracker built with the MERN Stack. Users can log and track workouts, monitor daily progress, and set personalized fitness goals, with a responsive interface and a secure backend for user data. Final Year Project.", tags: ["MongoDB", "Express.js", "React.js", "Node.js"], githubUrl: "https://github.com/yourusername/fitness-tracker", liveUrl: "", url: "fitness-tracker.app" },
  { id: 2, title: "On-Page SEO — Rapid IT Zone", description: "Full on-page SEO content strategy for rapiditzone.com: keyword research, meta titles/descriptions, heading structure, content optimization, and internal linking, driving data-backed decisions with Semrush for clients across Pakistan, UAE, USA, and Canada.", tags: ["Technical SEO", "Semrush", "Content Strategy"], githubUrl: "", liveUrl: "https://rapiditzone.com", url: "rapiditzone.com" },
];

export default function Projects() {
  useScrollReveal();
  return (
    <section id="projects">
      <div className="container">
        <div className="proj-head reveal">
          <div className="eyebrow">projects</div>
          <h2>Things<br />I've built</h2>
          <p>A mix of development and SEO work.</p>
        </div>

        <div className="proj-list">
          {projects.map((p, i) => (
            <article className="proj-item reveal" key={p.id}>
              <div className="proj-window">
                <div className="proj-bar"><i /><i /><i /><span>{p.url}</span></div>
                <div className="proj-screen">
                  <span className="proj-bignum">0{i + 1}</span>
                  <div className="proj-code">{p.tags.map((t) => <code key={t}>{t}</code>)}</div>
                </div>
              </div>
              <div className="proj-info">
                <span className="proj-badge">featured</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="proj-links">
                  {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer">github ↗</a>}
                  {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">visit site ↗</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
