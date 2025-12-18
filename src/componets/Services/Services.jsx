import "./Services.css";

const services = [
  {
    title: "Web Apps",
    desc: "Modern responsive websites, admin dashboards, and business systems.",
  },
  {
    title: "Mobile Apps",
    desc: "Android/iOS apps with clean UI, APIs, Firebase, and smooth performance.",
  },
  {
    title: "Fix & Improve Projects",
    desc: "Bug fixes, UI upgrades, speed improvements, and new features.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <span className="kicker">Services</span>
        <h2 className="h2">What I can build for you</h2>
        <p className="p">Clear deliverables that clients can understand and trust.</p>

        <div className="services__grid">
          {services.map((s) => (
            <div key={s.title} className="services__card card">
              <div className="services__title">{s.title}</div>
              <div className="services__desc">{s.desc}</div>
              <a className="btn btnPrimary" href="#contact">Get a quote</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
