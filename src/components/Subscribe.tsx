"use client";

import { useForm, ValidationError } from "@formspree/react";
import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";

export default function Subscribe() {
  const [state, handleSubmit] = useForm("mzzjdjbz");
  const [email, setEmail] = useState("");

  if (state.succeeded) {
    return (
      <div className="subscribe-success" role="status">
        <span className="subscribe-success-icon" aria-hidden="true">
          <Check size={18} strokeWidth={2.25} />
        </span>
        <span>
          <strong>You’re on the list.</strong>
          <small>I’ll be in touch when the new site is live.</small>
        </span>
      </div>
    );
  }

  return (
    <form className="subscribe-form" onSubmit={handleSubmit}>
      <input type="hidden" name="source" value="paused-site" />
      <input
        type="text"
        name="website"
        className="subscribe-honeypot"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <label htmlFor="subscribe-email" className="sr-only">
        Email address
      </label>
      <div className="subscribe-control">
        <input
          id="subscribe-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          placeholder="you@domain.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button type="submit" disabled={state.submitting}>
          <span>{state.submitting ? "Joining…" : "Subscribe"}</span>
          <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
      <ValidationError
        prefix="Email"
        field="email"
        errors={state.errors}
        className="subscribe-error"
      />
      <p className="subscribe-note">
        Occasional updates only. No noise, no spam.
      </p>
    </form>
  );
}
