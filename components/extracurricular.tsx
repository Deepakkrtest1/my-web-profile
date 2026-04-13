import { SectionTitle } from "@/components/section-title";
import { profile } from "@/data/profile";

export function Extracurricular() {
  return (
    <section id="leadership">
      <div className="container">
        <SectionTitle
          title="Leadership & Activities"
          description="These roles help show initiative, communication skills, and responsibility beyond academics."
        />

        <div className="grid-2">
          {profile.extracurricular.map((item) => (
            <article className="panel card" key={`${item.title}-${item.period}`}>
              <h3>{item.title}</h3>
              <p className="timeline-meta">
                {item.organization} | {item.period}
              </p>
              <p className="muted" style={{ lineHeight: 1.8 }}>
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
