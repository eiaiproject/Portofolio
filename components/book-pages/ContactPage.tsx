"use client";

import { useState } from "react";
import { ArrowRight } from "reicon-react";

export default function ContactPage({ folio }: Readonly<{ folio: string }>) {
  const [feedback, setFeedback] = useState("");
  const email = ["irawananggie", "gmail.com"].join("@");
  return (
    <div className="contact-page">
      <span className="contact-frame" aria-hidden="true" />
      <h2 id="book-heading-contact" className="contact-title" tabIndex={-1}>LET&rsquo;S SHIP V1.</h2>
      <p className="contact-copy">Have a rough idea? Tell me what you want to build. We&apos;ll start with one useful version.</p>
      <div className="contact-actions">
        <a className="btn" href={"mailto:" + email + "?subject=Project%20Inquiry"}>Reach Me <ArrowRight size={16} weight="Outline" /></a>
        <button type="button" className="copy-email" onClick={async () => {
          try { await navigator.clipboard.writeText(email); setFeedback("Email copied."); }
          catch { setFeedback(email); }
        }}>Copy email address</button>
        <p className="contact-feedback" role="status">{feedback}</p>
      </div>
      <span className="folio" aria-hidden="true">{folio}</span>
    </div>
  );
}
