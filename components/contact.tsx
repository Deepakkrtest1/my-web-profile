import { profile } from "@/data/profile";
import { SectionTitle } from "@/components/section-title";

export function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <SectionTitle
          title="Contact"
          description="This section is ready for recruiters. Replace the LinkedIn and GitHub URLs with your real profile links before publishing."
        />

        <div className="panel contact-panel">
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>Email: {profile.email}</a>
            <a href={`tel:${profile.phone}`}>Phone: {profile.phone}</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="/resume.pdf" download>
              Download Resume
            </a>
          </div>

          <p className="footer-note">
            Based in {profile.location}. Built with Next.js and exported as a static site for GitHub Pages.
          </p>
        </div>
      </div>
    </section>
  );
}
