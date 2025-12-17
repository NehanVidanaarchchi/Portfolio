import "./Hero.css";
import { PROFILE } from "../../data";

export default function Hero() {
  return (
    <section id="top" className="hero section">
      <div className="container hero__grid">
        <div>
          <span className="kicker">
            Available for freelance • {PROFILE.location}
          </span>

          <h1 className="hero__title">
            {PROFILE.name} — <span className="hero__grad">{PROFILE.role}</span>
          </h1>

          <p className="hero__subtitle">{PROFILE.tagline}</p>

          <div className="hero__cta">
            <a className="btn btnPrimary" href={PROFILE.ctas.primary.href}>
              {PROFILE.ctas.primary.label}
            </a>
            <a className="btn" href={PROFILE.ctas.secondary.href}>
              {PROFILE.ctas.secondary.label}
            </a>
          </div>

          <div className="hero__meta">
            <div className="hero__metaItem">
              <div className="hero__metaLabel">Email</div>
              <a className="hero__metaValue" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
            </div>
            <div className="hero__metaItem">
              <div className="hero__metaLabel">Phone</div>
              <a className="hero__metaValue" href={`tel:${PROFILE.phone}`}>
                {PROFILE.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="hero__card card">
          <div className="hero__cardTop">
            <div className="hero__avatar" aria-hidden="true">
              <span />
            </div>
            <div>
              <div className="hero__cardName">{PROFILE.name}</div>
              <div className="hero__cardRole">{PROFILE.role}</div>
            </div>
          </div>

          <hr className="hr" />

          <div className="hero__stats">
            {PROFILE.stats.map((s) => (
              <div key={s.label} className="hero__stat">
                <div className="hero__statValue">{s.value}</div>
                <div className="hero__statLabel">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="hero__socials">
            {PROFILE.socials.map((s) => (
              <a key={s.href} className="hero__social badge" href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
