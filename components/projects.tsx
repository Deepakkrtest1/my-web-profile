import { SectionTitle } from "@/components/section-title";
import { profile } from "@/data/profile";

export function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <SectionTitle
          title="Projects"
          description="The strongest section for a fresher profile. These project cards are written to emphasize implementation, impact, and technical ownership."
        />

        <div className="grid-2">
          {profile.projects.map((project) => (
            <article className="panel card project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p className="muted" style={{ lineHeight: 1.8 }}>
                {project.summary}
              </p>
              <div className="tag-list" style={{ marginTop: "20px" }}>
                {project.stack.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
              <ul className="list">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="project-actions">
                <a
                  className="project-link"
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  View GitHub Repository
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
