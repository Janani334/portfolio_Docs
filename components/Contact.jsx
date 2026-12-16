"use client";

import { useState } from "react";
import { profile } from "@/lib/data";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon, ext } from "./Icons";
import { ResumeButton } from "./Resume";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const empty = { name: "", email: "", subject: "", message: "" };

function validate(v) {
  const err = {};
  if (!v.name.trim()) err.name = "Please enter your name.";
  if (!v.email.trim()) err.email = "Please enter your email.";
  else if (!EMAIL_RE.test(v.email.trim())) err.email = "Please enter a valid email address.";
  if (!v.message.trim()) err.message = "Please write a message.";
  else if (v.message.trim().length < 10)
    err.message = "Message should be at least 10 characters.";
  return err;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", msg: "" });

  const onChange = (e) => {
    const name = e.target.name;
    const next = { ...values, [name]: e.target.value };
    setValues(next);
    if (errors[name]) setErrors(validate(next));
  };
  const field = (name) => ({
    name,
    value: values[name],
    onChange,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-err` : undefined,
  });

  const onSubmit = (e) => {
    e.preventDefault();
    const err = validate(values);
    setErrors(err);
    if (Object.keys(err).length) {
      setStatus({ type: "error", msg: "> please fix the highlighted fields" });
      return;
    }
    const subject = values.subject.trim() || `Portfolio message from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setValues(empty);
    setStatus({ type: "ok", msg: "> message sent. Thank you, I will get back to you soon!" });
  };

  return (
    <section id="contact">
      <h2 className="title">Contact</h2>
      <div className="contact-grid">
        <form className="card glass portal" name="contact" onSubmit={onSubmit} noValidate>
          <p className="mono tag">&gt; open a channel</p>
          <label>
            Name *
            <input {...field("name")} autoComplete="name" />
            {errors.name && (
              <em id="name-err" className="err">
                {errors.name}
              </em>
            )}
          </label>
          <label>
            Email *
            <input {...field("email")} type="email" autoComplete="email" />
            {errors.email && (
              <em id="email-err" className="err">
                {errors.email}
              </em>
            )}
          </label>
          <label>
            Subject
            <input {...field("subject")} placeholder="Job opportunity, collaboration…" />
          </label>
          <label>
            Message *
            <textarea {...field("message")} rows={5} />
            {errors.message && (
              <em id="message-err" className="err">
                {errors.message}
              </em>
            )}
          </label>
          <button className="btn primary" type="submit" disabled={status.type === "sending"}>
            {status.type === "sending" ? "Sending…" : "Send Message"}
          </button>
          <p className={`mono small status ${status.type}`} role="status" aria-live="polite">
            {status.msg}
          </p>
        </form>
        <div className="card glass links">
          <h3>Let&apos;s connect</h3>
          <p>Open to entry-level opportunities in Data Analytics, Business Intelligence, Python Development, Machine Learning and Generative AI.</p>
          <a href={`mailto:${profile.email}`}>
            <MailIcon /> {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
            <PhoneIcon /> {profile.phone}
          </a>
          <a href={profile.linkedin} {...ext}>
            <LinkedInIcon /> linkedin.com/in/m--janani
          </a>
          <a href={profile.github} {...ext}>
            <GitHubIcon /> github.com/Janani334
          </a>
          <ResumeButton className="link-btn" />
          <a href={profile.resume} download="Janani_Murugan_Resume.pdf">
            <DownloadIcon /> Download Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
