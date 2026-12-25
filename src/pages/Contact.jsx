import { useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const emptyForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  useScrollReveal();
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const data = new FormData(e.target);
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!res.ok) throw new Error("Request failed");
      setForm(emptyForm);
      setStatus("success");
    } catch (err) {
      setStatus("error");
    }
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

        {/* right: underline form (Netlify Forms) */}
        <form
          className="contact-form"
          name="contact"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="hp">
            <label>Don't fill this out: <input name="bot-field" tabIndex="-1" autoComplete="off" /></label>
          </p>

          <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" /></div>
          <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" /></div>
          <div className="field"><label htmlFor="subject">Subject</label><input id="subject" name="subject" type="text" value={form.subject} onChange={handleChange} placeholder="What's this about?" /></div>
          <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" rows="5" required value={form.message} onChange={handleChange} placeholder="Tell me about your project…" /></div>

          <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
            {status === "sending" ? "sending…" : "send message →"}
          </button>

          {status === "success" && (
            <p className="form-status success" role="status">Thanks! Your message has been sent. I'll get back to you soon.</p>
          )}
          {status === "error" && (
            <p className="form-status error" role="alert">Something went wrong. Please try again, or email me directly at usamahabib8777@gmail.com.</p>
          )}
        </form>
      </div>
    </section>
  );
}