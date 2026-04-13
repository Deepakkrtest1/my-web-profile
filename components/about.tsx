import { profile } from "@/data/profile";
import { SectionTitle } from "@/components/section-title";

export function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionTitle
          title="About Me"
          description="A concise introduction that positions you as a motivated fresher with practical project experience and a strong learning mindset."
        />

        <div className="grid-2">
          <div className="panel card">
            {profile.about.map((paragraph) => (
              <p className="muted" key={paragraph} style={{ lineHeight: 1.8 }}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="stat-strip">
            {profile.stats.map((stat) => (
              <div className="panel stat-box" key={stat.label}>
                <strong>{stat.value}</strong>
                <span className="muted">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
