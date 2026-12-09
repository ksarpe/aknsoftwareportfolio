import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import s from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact - AKN Software",
  description: "Tell me what you're building: apps, websites and SaaS.",
  alternates: { canonical: "/kontakt/" },
};

export default function Contact() {
  return (
    <main className={s.page}>
      <Link className={s.back} href="/">
        <span aria-hidden="true">←</span> Back
      </Link>

      <section className={s.box}>
        <h1 className={s.title}>
          Let&apos;s talk.
          <span className={s.dim}>Tell me what you&apos;re building.</span>
        </h1>
        <ContactForm />
      </section>
    </main>
  );
}
