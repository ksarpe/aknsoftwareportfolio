"use client";

import { useState, type FormEvent } from "react";
import s from "@/app/kontakt/page.module.css";

const TO = "hello@aknsoftware.com";

/**
 * Name, email, message. The site is static and has no mail server, so sending
 * opens the visitor's own mail app with the message ready to go.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const message = String(data.get("message")).trim();

    const subject = `Project inquiry from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className={s.form} onSubmit={onSubmit}>
      <label className={s.field}>
        <span className={s.label}>Name</span>
        <input className={s.input} name="name" autoComplete="name" required />
      </label>

      <label className={s.field}>
        <span className={s.label}>Email</span>
        <input className={s.input} name="email" type="email" autoComplete="email" required />
      </label>

      <label className={s.field}>
        <span className={s.label}>Message</span>
        <textarea className={`${s.input} ${s.textarea}`} name="message" rows={4} required />
      </label>

      <div className={s.actions}>
        <button className={s.send} type="submit">
          Send message
        </button>
        <p className={s.note} aria-live="polite">
          {sent ? "Your mail app should open with the message ready to send." : ""}
        </p>
      </div>
    </form>
  );
}
