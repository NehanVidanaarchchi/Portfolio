import "./Testimonials.css";
import { TESTIMONIALS } from "../../data";
import { FiStar } from "react-icons/fi";

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <span className="kicker">Testimonials</span>
        <h2 className="h2">What clients say</h2>
        <p className="p">Real feedback from people I’ve worked with.</p>

        <div className="test__grid">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="test__card card">
              
              {/* Rating */}
              <div className="test__rating">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className={i < t.rating ? "star active" : "star"}
                  />
                ))}
              </div>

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
