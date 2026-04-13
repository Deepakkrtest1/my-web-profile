import { SectionTitle } from "@/components/section-title";
import { profile } from "@/data/profile";

export function Education() {
  return (
    <section id="education">
      <div className="container">
        <SectionTitle
          title="Education"
          description="Your academic background is a strength here, especially with a solid CGPA and clear progression."
        />

        <div className="grid-3">
          {profile.education.map((item) => (
            <article className="panel card" key={`${item.title}-${item.period}`}>
              <h3>{item.title}</h3>
              <p className="timeline-meta">{item.period}</p>
              <p className="muted">{item.school}</p>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
