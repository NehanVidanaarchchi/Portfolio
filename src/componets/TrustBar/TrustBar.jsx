import "./TrustBar.css";


const items = [
  { title: "Clear Communication", desc: "Daily/weekly updates and honest timelines." },
  { title: "Modern UI", desc: "Professional design that builds client confidence." },
  { title: "Clean Code", desc: "Readable structure, scalable components." },
  { title: "On-time Delivery", desc: "Scope first, then deliver exactly what you need." },
];

export default function TrustBar() {
  return (
    <section className="trust">
      <div className="container trust__wrap card">
        {items.map((i) => (
          <div key={i.title} className="trust__item">
            <div className="trust__title">{i.title}</div>
            <div className="trust__desc">{i.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
