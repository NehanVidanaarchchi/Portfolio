import "./Navbar.css";
import { PROFILE } from "../../data";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a className="nav__brand" href="#top">
          <span className="nav__dot" />
          <span className="nav__name">{PROFILE.name}</span>
          <span className="nav__role">{PROFILE.role}</span>
        </a>

        <nav className="nav__links">
          {links.map((l) => (
            <a key={l.href} className="nav__link" href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="btn" href={PROFILE.ctas.resume.href}>
            {PROFILE.ctas.resume.label}
          </a>
          <a className="btn btnPrimary" href={PROFILE.ctas.primary.href}>
            {PROFILE.ctas.primary.label}
          </a>
        </div>
      </div>
    </header>
  );
}
