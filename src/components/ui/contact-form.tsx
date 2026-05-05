"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { useLocale } from "@/components/LocaleProvider";

export function ContactForm() {
  const { tr } = useLocale();
  const f = tr.contactForm;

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
            {f.successBadge}
          </p>
        </div>
        <p className="text-lg font-medium tracking-tight text-fg">{f.successHeading}</p>
        <p className="text-sm text-fg-secondary">
          {f.successP.replace("{email}", "")}{" "}
          <span className="text-fg">{form.email}</span>. {" "}
          <a
            href="mailto:inquiries@elvq.net"
            className="text-fg underline underline-offset-4 hover:text-fg-secondary"
          >
            inquiries@elvq.net
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-name" className={labelClass}>
            {f.name} <span className="text-accent">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            placeholder={f.namePlaceholder}
            value={form.name}
            onChange={set("name")}
            required
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-company" className={labelClass}>
            {f.company}
          </label>
          <input
            id="cf-company"
            type="text"
            placeholder={f.companyPlaceholder}
            value={form.company}
            onChange={set("company")}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-email" className={labelClass}>
          {f.email} <span className="text-accent">*</span>
        </label>
        <input
          id="cf-email"
          type="email"
          placeholder={f.emailPlaceholder}
          value={form.email}
          onChange={set("email")}
          required
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-tier" className={labelClass}>
          {f.tierLabel}
        </label>
        <select
          id="cf-tier"
          value={form.tier}
          onChange={set("tier")}
          className={cn(inputClass, "cursor-pointer appearance-none")}
        >
          <option value="">{f.tierPlaceholder}</option>
          {f.tierOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-challenge" className={labelClass}>
          {f.challengeLabel} <span className="text-accent">*</span>
        </label>
        <textarea
          id="cf-challenge"
          placeholder={f.challengePlaceholder}
          value={form.challenge}
          onChange={set("challenge")}
          required
          rows={4}
          className={cn(inputClass, "h-auto resize-none py-3 leading-relaxed")}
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
