import "./Testimonials.css";
import { TESTIMONIALS } from "../../data";

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <span className="kicker">Testimonials</span>
        <h2 className="h2">Proof builds confidence.</h2>
        <p className="p">If you don’t have clients yet, use teacher/teammate feedback.</p>

        <div className="test__grid">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="test__card card">
              <div className="test__quote">“{t.text}”</div>
              <div className="test__person">
                <div className="test__name">{t.name}</div>
                <div className="test__role">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
