import "./Contact.css";
import { PROFILE } from "../../data";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact__grid">
        <div>
          <span className="kicker">Contact</span>
          <h2 className="h2">Let’s build something professional.</h2>
          <p className="p">
            Tell me about your idea. I’ll reply with a clear plan, timeline, and next steps.
          </p>

          <div className="contact__cards">
            <a className="contact__mini card" href={`mailto:${PROFILE.email}`}>
              <div className="contact__miniLabel">Email</div>
              <div className="contact__miniValue">{PROFILE.email}</div>
            </a>
            <a className="contact__mini card" href={`tel:${PROFILE.phone}`}>
              <div className="contact__miniLabel">Phone</div>
              <div className="contact__miniValue">{PROFILE.phone}</div>
            </a>
          </div>

          <div className="contact__socials">
            {PROFILE.socials.map((s) => (
              <a key={s.href} className="btn" href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <form className="contact__form card" onSubmit={(e) => e.preventDefault()}>
          <div className="contact__formTitle">Quick Message</div>

          <label className="contact__label">
            Your Name
            <input className="contact__input" placeholder="John / Company name" />
          </label>

          <label className="contact__label">
            Email
            <input className="contact__input" placeholder="john@email.com" />
          </label>

          <label className="contact__label">
            Project Details
            <textarea className="contact__input contact__textarea" placeholder="What do you want to build? timeline? budget?" />
          </label>

          <button className="btn btnPrimary" type="submit">
            Send (demo)
          </button>

          <div className="contact__note">
            *This form is UI only. If you want, I’ll add email sending using EmailJS or a backend.
          </div>
        </form>
      </div>
    </section>
  );
}
