"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

const tiers = [
  { value: "start", label: "Start — €499/mo" },
  { value: "grow", label: "Grow — €999/mo" },
  { value: "scale", label: "Scale — €2,250+/mo" },
  { value: "unsure", label: "Not sure yet" },
];

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    tier: "",
    challenge: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [field]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const inputClass = cn(
    "h-11 w-full rounded-md border border-border bg-bg-elevated px-4 text-sm text-fg",
    "placeholder:text-fg-subtle",
    "transition-colors duration-200",
    "focus:border-border-strong focus:outline-none focus:ring-1 focus:ring-accent-ring",
  );

  const labelClass = "font-mono text-xs uppercase tracking-[0.14em] text-fg-muted";

  if (status === "success") {
    return (
      <div className="flex flex-col gap-4 rounded-xl border border-accent/25 bg-accent-subtle p-8">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Request received
          </p>
        </div>
        <p className="text-lg font-medium tracking-tight text-fg">
          We&apos;ll respond within one business day.
        </p>
        <p className="text-sm text-fg-secondary">
          You&apos;ll hear from us at{" "}
          <span className="text-fg">{form.email}</span>. If you&apos;d
          prefer a faster response, email us directly at{" "}
          <a
            href="mailto:inquiries@elvq.net"
            className="text-fg underline underline-offset-4 hover:text-fg-secondary"
          >
            inquiries@elvq.net
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-name" className={labelClass}>
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            placeholder="Julian Peters"
            value={form.name}
            onChange={set("name")}
            required
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-company" className={labelClass}>
            Company
          </label>
          <input
            id="cf-company"
            type="text"
            placeholder="Eleviq BV"
            value={form.company}
            onChange={set("company")}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-email" className={labelClass}>
          Email <span className="text-accent">*</span>
        </label>
        <input
          id="cf-email"
          type="email"
          placeholder="julian@eleviq.nl"
          value={form.email}
          onChange={set("email")}
          required
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-tier" className={labelClass}>
          Retainer you&apos;re considering
        </label>
        <select
          id="cf-tier"
          value={form.tier}
          onChange={set("tier")}
          className={cn(inputClass, "cursor-pointer appearance-none")}
        >
          <option value="">Select a tier…</option>
          {tiers.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-challenge" className={labelClass}>
          What&apos;s your biggest growth challenge right now?{" "}
          <span className="text-accent">*</span>
        </label>
        <textarea
          id="cf-challenge"
          placeholder="We're struggling to generate consistent leads from LinkedIn. We've tried…"
          value={form.challenge}
          onChange={set("challenge")}
          required
          rows={4}
          className={cn(
            inputClass,
            "h-auto resize-none py-3 leading-relaxed",
          )}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className={cn(
          "inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-base font-medium tracking-tight",
          "bg-accent text-bg shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset]",
          "transition-colors duration-200 hover:bg-accent-hover",
          "disabled:opacity-50 disabled:pointer-events-none",
        )}
      >
        {status === "loading" ? "Sending…" : "Request a discovery call"}
      </button>

      <p className="text-xs text-fg-subtle">
        We respond within one business day. No sales pressure — just a
        diagnosis of whether we&apos;re the right fit.
      </p>

      {status === "error" && (
        <p className="text-sm text-red-400">
          Something went wrong. Email us directly at{" "}
          <a href="mailto:inquiries@elvq.net" className="underline">
            inquiries@elvq.net
          </a>
        </p>
      )}
    </form>
  );
}
