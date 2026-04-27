"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; position: number }
  | { kind: "error"; message: string };

export function WaitlistForm() {
  const [status, setStatus] = React.useState<Status>({ kind: "idle" });
  const [count, setCount] = React.useState<number | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    let cancelled = false;
    fetch("/api/waitlist", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.count === "number") {
          setCount(data.count);
        }
      })
      .catch(() => {
        // count is non-critical; silently leave null
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      focus: String(data.get("focus") || ""),
    };

    const errors: Record<string, string> = {};
    if (!payload.name.trim()) errors.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email))
      errors.email = "Enter a valid email";
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setStatus({ kind: "submitting" });

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as {
        position?: number;
        error?: string;
      };
      if (!res.ok) {
        setStatus({
          kind: "error",
          message: json.error || "Something went wrong. Please try again.",
        });
        return;
      }
      form.reset();
      setStatus({
        kind: "success",
        position: json.position ?? (count ?? 0) + 1,
      });
      setCount(json.position ?? null);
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
          You&rsquo;re in
        </p>
        <h3 className="mt-4 text-2xl font-medium tracking-tight text-fg">
          Thanks for signing up.
        </h3>
        <p className="mt-3 max-w-md text-fg-secondary">
          You&rsquo;re number{" "}
          <span className="tabular font-medium text-fg">
            #{String(status.position).padStart(3, "0")}
          </span>{" "}
          on the list. We&rsquo;ll send a private invite when access opens.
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
      {count !== null && (
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
          <span className="tabular text-fg-secondary">
            {String(count).padStart(3, "0")}
          </span>{" "}
          on the list so far
        </p>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <Field
          label="Name"
          htmlFor="wl-name"
          required
          error={fieldErrors.name}
        >
          <Input name="name" autoComplete="name" placeholder="Maya Okonkwo" />
        </Field>

        <Field
          label="Work email"
          htmlFor="wl-email"
          required
          error={fieldErrors.email}
        >
          <Input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="maya@studio.co"
          />
        </Field>
      </div>

      <Field label="Company" htmlFor="wl-company">
        <Input name="company" autoComplete="organization" placeholder="Studio name" />
      </Field>

      <Field
        label="What are you hoping to use it for?"
        htmlFor="wl-focus"
        hint="Pick the closest fit — helps us prioritise."
      >
        <Select name="focus" defaultValue="">
          <option value="" disabled>
            Select one…
          </option>
          <option value="ops">Internal ops &amp; SOPs</option>
          <option value="sales">Sales &amp; client comms</option>
          <option value="research">Research &amp; analysis</option>
          <option value="content">Marketing &amp; content</option>
          <option value="other">Something else</option>
        </Select>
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
          {status.kind === "submitting" ? "Adding you…" : "Join the waitlist"}
        </Button>
        <p className="text-xs text-fg-muted">
          No spam. One launch email when access opens.
        </p>
      </div>
    </form>
  );
}
