import { useState } from "react";
import Reveal from "./Reveal";
import { IconMail, IconPin, IconClock, IconSend } from "./icons";

const EMAIL_RE = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // {type:'ok'|'err', text}

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name.";
    if (!EMAIL_RE.test(form.email)) e.email = "Enter a valid email address.";
    if (form.subject.trim().length < 3) e.subject = "Add a short subject.";
    if (form.message.trim().length < 10) e.message = "Tell us a little more.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) {
      setStatus({ type: "err", text: "Please fix the highlighted fields." });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("https://formsubmit.co/ajax/contact@vrsoftec.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _captcha: false }),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus({ type: "ok", text: "Message sent. We'll get back to you shortly." });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({ type: "err", text: "Something went wrong. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="vr-section vr-contact">
      <div className="vr-wrap">
        <Reveal as="span" className="vr-eyebrow">
          Get in touch
        </Reveal>
        <Reveal as="h2" className="vr-h2" delay={0.05}>
          Tell us what you're <span className="vr-gradient-text">building</span>
        </Reveal>
        <Reveal as="p" className="vr-lead" delay={0.1}>
          A landing page, a mobile app, an AI workflow or a VR Pulse rollout —
          send a few lines and we'll come back with a plan.
        </Reveal>

        <div className="vr-contact__layout">
          <div className="vr-contact__info">
            <h3>Contact information</h3>
            <div className="vr-contact__row">
              <IconMail />
              <div>
                <b>Email</b>
                <span>contact@vrsoftec.com</span>
              </div>
            </div>
            <div className="vr-contact__row">
              <IconPin />
              <div>
                <b>Location</b>
                <span>Chennai, Tamil Nadu, India</span>
              </div>
            </div>
            <div className="vr-contact__row">
              <IconClock />
              <div>
                <b>Working hours</b>
                <span>Mon – Sat, 9:00 AM – 6:00 PM IST</span>
              </div>
            </div>
          </div>

          <form className="vr-form" onSubmit={submit} noValidate>
            <div className="vr-field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={form.name} onChange={update} disabled={loading} />
              {errors.name && <small style={{ color: "#ff8a8a" }}>{errors.name}</small>}
            </div>
            <div className="vr-field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={update} disabled={loading} />
              {errors.email && <small style={{ color: "#ff8a8a" }}>{errors.email}</small>}
            </div>
            <div className="vr-field vr-field--full">
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" value={form.subject} onChange={update} disabled={loading} />
              {errors.subject && <small style={{ color: "#ff8a8a" }}>{errors.subject}</small>}
            </div>
            <div className="vr-field vr-field--full">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" value={form.message} onChange={update} disabled={loading} />
              {errors.message && <small style={{ color: "#ff8a8a" }}>{errors.message}</small>}
            </div>

            {status && (
              <div className={`vr-form__msg ${status.type === "ok" ? "ok" : "err"}`}>
                {status.text}
              </div>
            )}

            <div className="vr-field--full">
              <button className="vr-btn" type="submit" disabled={loading}>
                {loading ? "Sending…" : "Send message"} <IconSend />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
