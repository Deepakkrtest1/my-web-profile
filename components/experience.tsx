import { SectionTitle } from "@/components/section-title";
import { profile } from "@/data/profile";

export function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <SectionTitle
          title="Internship"
          description="Even a training-based internship becomes valuable when we present it around exposure, tools, and practical learning."
        />

        <div className="timeline-grid">
          {profile.experience.map((item) => (
            <article className="panel card" key={`${item.organization}-${item.period}`}>
              <h3>{item.role}</h3>
              <div className="timeline-meta">
                {item.organization} | {item.period}
              </div>
              <ul className="list">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
