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
      <div className="tech-icons">
        <img src="/assets/techicon/Figma.svg" alt="Figma" />
        <img src="/assets/techicon/Node.js.svg" alt="Node.js" />
        <img src="/assets/techicon/HTML5.svg" alt="HTML5" />
        <img src="/assets/techicon/CSS3.svg" alt="CSS3" />
        <img src="/assets/techicon/React.svg" alt="React" />
        <img src="/assets/techicon/Flutter.svg" alt="Flutter" />
        <img src="/assets/techicon/JavaScript.svg" alt="JavaScript" />
        <img src="/assets/techicon/Firebase.svg" alt="Firebase" />
        <img src="/assets/techicon/Android Studio.svg" alt="Android Studio" />
        <img src="/assets/techicon/Arduino.svg" alt="Arduino" />
        <img src="/assets/techicon/Firebase.svg" alt="Firebase" />
      </div>
    </section>
  );
}
