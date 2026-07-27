"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

/**
 * A deliberately simple form: it composes an email in the visitor's own mail
 * client, so there's no backend to run or break. Swap the submit handler for a
 * Formspree/Resend endpoint later if you want silent delivery — see README.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name || "your website"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${from ? ` (${from})` : ""}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  const field =
    "w-full rounded-xl border border-line bg-bone-raised px-4 py-3 text-ink placeholder:text-ink-faint focus:border-line-strong";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm text-ink-soft">Your name</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
            placeholder="Jane Naval-Architect"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm text-ink-soft">Your email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className={field}
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm text-ink-soft">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={field}
          placeholder="What are you building?"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="rounded-full bg-ink px-7 py-3 text-sm tracking-wide text-bone transition-colors hover:bg-clay-deep"
        >
          Send message
        </button>
        <p className="text-sm text-ink-faint">
          Opens your email client — or write to me directly at{" "}
          <a href={`mailto:${site.email}`} className="link-quiet text-ink-soft">
            {site.email}
          </a>
        </p>
      </div>
    </form>
  );
}
