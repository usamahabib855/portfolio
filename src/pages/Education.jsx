import useScrollReveal from "../hooks/useScrollReveal";

const education = [
  { id: 1, role: "BS Computer Science", year: "2022–2026", current: true, description: "Afro-Asian Institute, affiliated with Government College University Faisalabad (GCUF)." },
  { id: 2, role: "Intermediate — ICS", year: "2020–2022", current: false, description: "Punjab College, City Campus, Lahore." },
];
const certifications = [
  { title: "MERN Stack Development", issuer: "Ideoversity, Aarfa Kareem" },
  { title: "SEO and Digital Marketing", issuer: "Navttc" },
];
const languages = ["English", "Urdu", "Punjabi"];

export default function Education() {
  useScrollReveal();
  return (
    <section id="education">
      <div className="container edu-layout">
        {/* left: sticky intro */}
        <aside className="edu-intro reveal">
          <div className="eyebrow">education</div>
          <h2>My academic<br />background</h2>
          <p>Formal education, certifications, and the languages I work in.</p>
          <h4>Languages</h4>
          <div className="edu-langs">{languages.map((l) => <span key={l}>{l}</span>)}</div>
        </aside>

        {/* right: stepped path + tickets */}
        <div className="edu-main">
          <div className="edu-steps">
            {education.map((e) => (
              <article className={`edu-step reveal ${e.current ? "current" : ""}`} key={e.id}>
                <span className="edu-year">{e.year}</span>
                <h3>{e.role}</h3>
                <p>{e.description}</p>
                {/* {e.current && <span className="edu-badge">in progress</span>} */}
              </article>
            ))}
          </div>
          <h4 className="edu-cert-title reveal">Certifications</h4>
          <div className="edu-tickets">
            {certifications.map((c) => (
              <div className="edu-ticket reveal" key={c.title}>
                <strong>{c.title}</strong>
                <span>{c.issuer}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
