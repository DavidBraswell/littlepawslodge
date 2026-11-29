"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/contact/actions";

const label = "block text-sm text-ink";
const required = "text-ink/70";
const field =
  "mt-1 w-full rounded-lg border border-ink/50 bg-white px-3 py-2 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-deep";

const initial: ContactState = { ok: false };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, initial);

  if (state.ok) {
    return (
      <div
        role="status"
        className="mt-8 rounded-lg border-2 border-tan bg-cream p-6 text-ink"
      >
        <p className="font-heading text-2xl">Thank you!</p>
        <p className="mt-2 font-body text-lg">
          Your message has been sent. Callie will get back to you soon.
        </p>
      </div>
    );
  }

  // After a failed send, refill what the visitor typed.
  const v = state.values;

  return (
    <form action={formAction} className="mt-8 space-y-5">
      {/* Honeypot */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <fieldset>
        <legend className="block text-sm text-ink">Name</legend>

        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className={label}>
              First Name <span className={required}>(required)</span>
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
              maxLength={100}
              autoComplete="given-name"
              defaultValue={v?.firstName}
              className={field}
            />
          </div>

          <div>
            <label htmlFor="lastName" className={label}>
              Last Name <span className={required}>(required)</span>
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
              maxLength={100}
              autoComplete="family-name"
              defaultValue={v?.lastName}
              className={field}
            />
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor="email" className={label}>
          Email <span className={required}>(required)</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          defaultValue={v?.email}
          className={field}
        />
      </div>

      <div>
        <label htmlFor="message" className={label}>
          Message <span className={required}>(required)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={5000}
          defaultValue={v?.message}
          className={`${field} resize-y`}
        />
      </div>

      {state.error && (
        <p role="alert" className="font-body font-semibold text-red-800">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-2xl bg-blush px-9 py-5 font-heading text-ink transition-colors hover:bg-blush/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-deep disabled:opacity-60"
      >
        {pending ? "SENDING..." : "SEND"}
      </button>
    </form>
  );
}
