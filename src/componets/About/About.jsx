import "./About.css";
import { PROFILE } from "../../data";


export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about__grid">
        <div>
          <span className="kicker">About</span>
          <h2 className="h2">I build software that feels premium and works reliably.</h2>
          <p className="p">
            I’m a {PROFILE.role} focused on creating real-world web and mobile applications.
            My style is modern UI, clean structure, and delivering exactly what a client needs.
          </p>
          <p className="p">
            If you want a developer who communicates clearly, gives honest timelines, and ships quality —
            I’m ready to help.
          </p>
        </div>

        <div className="about__card card">
          <div className="about__row">
            <div className="about__label">Services</div>
            <div className="about__value">
              <span className="badge">Web Apps</span>
              <span className="badge">Admin Dashboards</span>
              <span className="badge">Mobile Apps</span>
              <span className="badge">API Integration</span>
            </div>
          </div>
          <div className="about__row">
            <div className="about__label">Focus</div>
            <div className="about__value">
              <span className="badge">Speed</span>
              <span className="badge">UI Quality</span>
              <span className="badge">Trust</span>
              <span className="badge">Delivery</span>
            </div>
          </div>
          <div className="about__row">
            <div className="about__label">Location</div>
            <div className="about__value">{PROFILE.location}</div>
          </div>

          <hr className="hr" />

          <a className="btn btnPrimary" href="#contact">Let’s work together</a>
        </div>
      </div>
    </section>
  );
}
