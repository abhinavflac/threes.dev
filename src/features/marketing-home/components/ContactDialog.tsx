"use client";

import { type FormEvent, useEffect, useState } from "react";
import Image from "next/image";

const contactFields = [
  { label: "Name", placeholder: "John Doe", type: "text", required: true },
  { label: "Your Email", placeholder: "your@email.com", type: "email", required: true },
  {
    label: "Phone Number",
    placeholder: "+1 (555) 000-0000",
    type: "tel",
    required: false,
    optional: "Optional"
  }
] as const;

export function ContactDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  function openDialog() {
    setIsSubmitted(false);
    setIsOpen(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <>
      <button className="contact-dialog-trigger" type="button" onClick={openDialog}>
        <span>Get in touch</span>
        <span aria-hidden="true">→</span>
        <span className="contact-dialog-trigger-hover" aria-hidden="true">
          <span />
          <Image src="/home/visuals/noise.webp" alt="" fill sizes="12rem" />
          <Image src="/home/visuals/noise.webp" alt="" fill sizes="12rem" />
          <Image src="/home/visuals/noise.webp" alt="" fill sizes="12rem" />
        </span>
      </button>

      {isOpen ? (
        <div
          className="contact-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <button
            className="contact-modal-backdrop"
            type="button"
            aria-label="Close contact form"
            onClick={() => setIsOpen(false)}
          />
          <div className="contact-modal-panel">
            <div className="contact-modal-header">
              <div>
                <p className="contact-modal-kicker">// Message channel</p>
                <h3 id="contact-modal-title">Tell us what you're building.</h3>
              </div>
              <button
                className="contact-modal-close"
                type="button"
                onClick={() => setIsOpen(false)}
              >
                Close
              </button>
            </div>

            <form className="contact-form" aria-label="Contact form" onSubmit={handleSubmit}>
              <label className="contact-field contact-field-full">
                <span>
                  How can we help you? <strong>*</strong>
                </span>
                <select defaultValue="General Inquiry">
                  <option>General Inquiry</option>
                  <option>AI Project</option>
                  <option>Data Product</option>
                  <option>Creative Tech</option>
                  <option>Partnership</option>
                </select>
              </label>

              {contactFields.map((field) => (
                <label key={field.label} className="contact-field">
                  <span>
                    {field.label} {"optional" in field ? `(${field.optional})` : <strong>*</strong>}
                  </span>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.required}
                  />
                </label>
              ))}

              <label className="contact-field contact-field-full">
                <span>
                  Message <strong>*</strong>
                </span>
                <textarea placeholder="Tell us about your project..." required />
              </label>

              <label className="contact-newsletter-toggle">
                <input type="checkbox" defaultChecked />
                <span>Subscribe to our newsletter for updates on AI, tech, and new projects!</span>
              </label>

              {isSubmitted ? (
                <p className="contact-submit-status" role="status">
                  Message queued. We'll get back to you soon.
                </p>
              ) : null}

              <button className="contact-submit" type="submit">
                Send My Message
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
