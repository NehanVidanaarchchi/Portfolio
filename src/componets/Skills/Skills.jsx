import "./Skills.css";
import { SKILLS } from "../../data";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <span className="kicker">Skills</span>
        <h2 className="h2">A stack that supports real client work.</h2>
        <p className="p">These are the skills I use to deliver modern UI, smooth performance, and stable builds.</p>

        <div className="skills__grid">
          {SKILLS.map((s) => (
            <div key={s.title} className="skills__card card">
              <div className="skills__title">{s.title}</div>
              <div className="skills__chips">
                {s.items.map((i) => (
                  <span key={i} className="badge">{i}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
