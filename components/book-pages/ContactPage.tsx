"use client";

import { useState } from "react";
import { ArrowRight } from "reicon-react";

export default function ContactPage({ folio }: Readonly<{ folio: string }>) {
  const [feedback, setFeedback] = useState("");
  const email = ["irawananggie", "gmail.com"].join("@");
  return (
    <div className="contact-page">
      <span className="contact-frame" aria-hidden="true" />
      <h2 id="book-heading-contact" className="contact-title" tabIndex={-1}>Let&rsquo;s build something useful.</h2>
      <p className="contact-copy">Have an idea, a business challenge, or a process you want to simplify? Tell me what you have in mind.</p>
      <div className="contact-actions">
        <a className="btn" href={"mailto:" + email + "?subject=Project%20Inquiry"}>Start a conversation <ArrowRight size={16} weight="Outline" /></a>
        <button type="button" className="copy-email" onClick={async () => {
          try { await navigator.clipboard.writeText(email); setFeedback("Email copied."); }
          catch { setFeedback("Copy unavailable. Email: " + email); }
        }}>Copy email address</button>
        <output className="contact-feedback">{feedback}</output>
      </div>
      <span className="folio" aria-hidden="true">{folio}</span>
    </div>
  );
}
