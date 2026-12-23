import { useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Contact() {
  useScrollReveal();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:usamahabib8777@gmail.com?subject=${encodeURIComponent(form.subject || "Portfolio Contact")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact">
      <div className="contact-split">
        {/* left: solid colour side */}
        <div className="contact-side">
          <div className="eyebrow">contact</div>
          <h2>Let's work<br />together.</h2>
          <p>Have an SEO project, a dev project, or both? My inbox is open.</p>
          <div className="contact-links">
            <a href="mailto:usamahabib8777@gmail.com">usamahabib8777@gmail.com</a>
            <a href="tel:03134338644">0313 4338644</a>
            <span>📍 Shahdara, Lahore</span>
          </div>
        </div>

        {/* right: underline form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" /></div>
          <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" /></div>
          <div className="field"><label htmlFor="subject">Subject</label><input id="subject" name="subject" type="text" value={form.subject} onChange={handleChange} placeholder="What's this about?" /></div>
          <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" rows="5" required value={form.message} onChange={handleChange} placeholder="Tell me about your project…" /></div>
          <button type="submit" className="btn btn-primary">send message →</button>
        </form>
      </div>
    </section>
  );
}
