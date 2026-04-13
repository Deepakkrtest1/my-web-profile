import { SectionTitle } from "@/components/section-title";
import { profile } from "@/data/profile";

export function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <SectionTitle
          title="Skills"
          description="Your resume skills are grouped for clarity so recruiters can scan technical strength faster."
        />

        <div className="grid-2">
          {profile.skillGroups.map((group) => (
            <div className="panel card" key={group.title}>
              <h3 className="skill-category-title">{group.title}</h3>
              <div className="tag-list">
                {group.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
