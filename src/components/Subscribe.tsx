"use client";
import { useForm, ValidationError } from "@formspree/react";

export function SubscribeForm({ source = "site" }: { source?: string }) {
  const [state, handleSubmit] = useForm("mzzjdjbz");
  if (state.succeeded) return <p style={{ marginTop: 16 }}>Thanks. You&rsquo;re on the list.</p>;
  return (
    <>
      <form className="subscribe" onSubmit={handleSubmit}>
        <input type="hidden" name="source" value={source} />
        <label htmlFor={`sub-${source}`} className="skip">
          Email address
        </label>
        <input id={`sub-${source}`} type="email" name="email" required placeholder="you@example.com" />
        <button className="btn" type="submit" disabled={state.submitting}>
          Subscribe
        </button>
      </form>
      <ValidationError prefix="Email" field="email" errors={state.errors} className="err" />
    </>
  );
}

export default function Subscribe({ source = "site" }: { source?: string }) {
  return (
    <div className="subscribe-block">
      <h3>Get new write-ups by email</h3>
      <p>A few times a year: what I built, what the numbers were, what broke. No spam.</p>
      <SubscribeForm source={source} />
    </div>
  );
}
