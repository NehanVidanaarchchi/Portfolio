import "./Footer.css";
import { PROFILE } from "../../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <div className="footer__brand">
            <span className="footer__dot" />
            <span>{PROFILE.name}</span>
          </div>
          <div className="footer__muted">© {new Date().getFullYear()} • Built with React</div>
        </div>

        <div className="footer__right">
          <a className="footer__link" href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
