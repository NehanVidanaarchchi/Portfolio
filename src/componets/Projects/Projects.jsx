import "./Projects.css";
import { PROJECTS } from "../../data";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <span className="kicker">Projects</span>
        <h2 className="h2">Work that builds trust.</h2>
        <p className="p">Add real screenshots later. Even now, strong descriptions make clients confident.</p>

        <div className="projects__grid">
          {PROJECTS.map((p) => (
            <article key={p.title} className="projects__card card">
              <div className="projects__preview" aria-hidden="true">
                <div className="projects__glow" />
                <div className="projects__mock">Preview</div>
              </div>

              <div className="projects__body">
                <h3 className="projects__title">{p.title}</h3>
                <p className="projects__desc">{p.desc}</p>

                <div className="projects__tags">
                  {p.tags.map((t) => (
                    <span key={t} className="badge">{t}</span>
                  ))}
                </div>

                <div className="projects__links">
                  {p.links.map((l) => (
                    <a key={l.label} className="btn" href={l.href} target="_blank" rel="noreferrer">
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
