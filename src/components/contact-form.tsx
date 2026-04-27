"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>({ kind: "idle" });
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      role: String(data.get("role") || ""),
      topic: String(data.get("topic") || "intro-call"),
      preferredTime: String(data.get("preferredTime") || ""),
      message: String(data.get("message") || ""),
    };

    const next: Record<string, string> = {};
    if (!payload.name.trim()) next.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email))
      next.email = "Enter a valid email";
    if (!payload.message.trim()) next.message = "Required";
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus({ kind: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus({
          kind: "error",
          message: json.error || "Something went wrong. Please try again.",
        });
        return;
      }
      form.reset();
      setStatus({ kind: "success" });
    } catch {
      setStatus({
        kind: "error",
        message: "Network problem. Check your connection and try again.",
      });
    }
  }

  if (status.kind === "success") {
    return (
      <div className="rounded-lg border border-border bg-bg-elevated p-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
          Message received
        </p>
        <h3 className="mt-4 text-2xl font-medium tracking-tight text-fg">
          Talk soon.
        </h3>
        <p className="mt-3 max-w-md text-fg-secondary">
          I read every message myself and reply within one working day. If
          you suggested a time, you&rsquo;ll get a calendar invite to confirm.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-5 rounded-lg border border-border bg-bg-elevated p-6 md:p-8"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name" htmlFor="ct-name" required error={errors.name}>
          <Input name="name" autoComplete="name" placeholder="Maya Okonkwo" />
        </Field>
        <Field label="Work email" htmlFor="ct-email" required error={errors.email}>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="maya@studio.co"
          />
        </Field>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Company" htmlFor="ct-company">
          <Input
            name="company"
            autoComplete="organization"
            placeholder="Studio name"
          />
        </Field>
        <Field label="Your role" htmlFor="ct-role">
          <Input name="role" placeholder="Founder, Ops lead…" />
        </Field>
      </div>

      <Field label="What's this about?" htmlFor="ct-topic">
        <Select name="topic" defaultValue="intro-call">
          <option value="intro-call">Book an intro call</option>
          <option value="pilot">Run a pilot at my company</option>
          <option value="partnership">Partnership / integration</option>
          <option value="press">Press &amp; speaking</option>
          <option value="other">Something else</option>
        </Select>
      </Field>

      <Field
        label="A few times that work for you"
        htmlFor="ct-time"
        hint="e.g. Tue or Thu afternoons CET. I&rsquo;ll confirm with a calendar invite."
      >
        <Input
          name="preferredTime"
          placeholder="Tue 2–4pm CET, Wed mornings…"
        />
      </Field>

      <Field
        label="What would you like to discuss?"
        htmlFor="ct-message"
        required
        error={errors.message}
      >
        <Textarea
          name="message"
          rows={5}
          placeholder="A short note about what you're working on and what you'd want from a call."
        />
      </Field>

      {status.kind === "error" && (
        <p
          role="alert"
          className="rounded-md border border-accent/40 bg-accent-subtle px-3 py-2 text-sm text-accent"
        >
          {status.message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button type="submit" size="lg" disabled={status.kind === "submitting"}>
          {status.kind === "submitting" ? "Sending…" : "Request a call"}
        </Button>
        <p className="text-xs text-fg-muted">
          Reply within one working day, written by a human.
        </p>
      </div>
    </form>
  );
}
