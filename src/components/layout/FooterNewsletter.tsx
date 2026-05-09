"use client";

import { FormEvent, useState } from "react";
import { FooterHoverOverlay } from "../ui/FooterHoverOverlay";

export function FooterNewsletter() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <form className="footer-newsletter" aria-label="Newsletter signup" onSubmit={handleSubmit}>
      <div className="footer-newsletter-bg" aria-hidden="true" />
      <div className="footer-newsletter-content">
        <h2 className="footer-newsletter-title">Never miss what's next</h2>
        <div className="footer-newsletter-controls">
          <input
            className="footer-newsletter-input"
            type="email"
            placeholder="youremail.com"
            aria-label="Email address"
            required
          />
          <button className="footer-newsletter-submit" type="submit">
            <span>Submit</span>
            <FooterHoverOverlay gradient="mintBlueRTL" />
          </button>
        </div>
        <p className="footer-newsletter-copy" aria-live="polite">
          {isSubmitted
            ? "You're on the update list."
            : "By submitting your email, you'll be the first to know about upcoming updates. You can unsubscribe at any time."}
        </p>
      </div>
    </form>
  );
}
