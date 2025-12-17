import "./Experience.css";
import { EXPERIENCE } from "../../data";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <span className="kicker">Experience</span>
        <h2 className="h2">How I work and deliver.</h2>
        <p className="p">Clients trust process. This section makes you look professional.</p>

        <div className="exp__grid">
          {EXPERIENCE.map((e) => (
            <div key={e.title} className="exp__card card">
              <div className="exp__top">
                <div className="exp__title">{e.title}</div>
                <div className="exp__period badge">{e.period}</div>
              </div>
              <ul className="exp__list">
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="exp__process card">
          <div className="exp__processTitle">Work Process</div>
          <div className="exp__steps">
            <div className="exp__step"><span className="badge">1</span> Understand requirements</div>
            <div className="exp__step"><span className="badge">2</span> Confirm scope & timeline</div>
            <div className="exp__step"><span className="badge">3</span> Build with updates</div>
            <div className="exp__step"><span className="badge">4</span> Deliver + support</div>
          </div>
        </div>
      </div>
    </section>
  );
}
