"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { useLocale } from "@/components/LocaleProvider";

const inputClass = cn(
  "h-11 w-full rounded-md border border-border bg-bg-elevated px-4 text-sm text-fg",
  "placeholder:text-fg-subtle",
  "transition-colors duration-200",
  "focus:border-border-strong focus:outline-none focus:ring-1 focus:ring-accent-ring",
);

const labelClass = "font-mono text-xs uppercase tracking-[0.14em] text-fg-muted";

export function WaitlistForm() {
  const { tr } = useLocale();
  const f = tr.waitlistForm;

  const [form, setForm] = useState({ name: "", email: "", challenge: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const set = (field: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [field]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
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

  if (status === "success") {
    return (
      <div className="flex flex-col gap-4 rounded-xl border border-accent/25 bg-accent-subtle p-8">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {f.successBadge}
          </p>
        </div>
        <p className="text-lg font-medium tracking-tight text-fg">{f.successHeading}</p>
        <p className="text-sm text-fg-secondary">
          {f.successP} <span className="text-fg">{form.email}</span>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="wl-name" className={labelClass}>
            {f.name}
          </label>
          <input
            id="wl-name"
            type="text"
            placeholder={f.namePlaceholder}
            value={form.name}
            onChange={set("name")}
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="wl-email" className={labelClass}>
            {f.email} <span className="text-accent">*</span>
          </label>
          <input
            id="wl-email"
            type="email"
            placeholder={f.emailPlaceholder}
            value={form.email}
            onChange={set("email")}
            required
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="wl-challenge" className={labelClass}>
          {f.challengeLabel}
        </label>
        <textarea
          id="wl-challenge"
          placeholder={f.challengePlaceholder}
          value={form.challenge}
          onChange={set("challenge")}
          rows={3}
          className={cn(inputClass, "h-auto resize-none py-3 leading-relaxed")}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading" || !form.email}
        className={cn(
          "inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-base font-medium tracking-tight",
          "bg-accent text-bg shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset]",
          "transition-colors duration-200",
          "hover:bg-accent-hover",
          "disabled:opacity-50 disabled:pointer-events-none",
        )}
      >
        {status === "loading" ? f.submitting : f.submitButton}
      </button>

      <p className="text-xs text-fg-subtle">{f.fineprint}</p>

      {status === "error" && (
        <p className="text-sm text-red-400">
          {f.error}{" "}
          <a href="mailto:inquiries@elvq.net" className="underline">
            inquiries@elvq.net
          </a>
        </p>
      )}
    </form>
  );
}
