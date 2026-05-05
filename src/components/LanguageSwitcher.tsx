"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useLocale } from "./LocaleProvider";
import type { Locale } from "@/lib/i18n";

export function LanguageSwitcher() {
  const router = useRouter();
  const { locale } = useLocale();
  const [isPending, startTransition] = useTransition();

  async function setLocale(next: Locale) {
    if (next === locale) return;
    await fetch("/api/locale", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locale: next }),
    });
    startTransition(() => router.refresh());
  }

  return (
    <div className="inline-flex items-center gap-0.5 rounded-md border border-border/60 bg-bg-elevated/50 p-0.5 text-xs">
      {(["en", "nl"] as const).map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLocale(l)}
            disabled={isPending}
            className={`rounded px-2 py-1 font-mono font-medium uppercase tracking-wide transition-colors ${
              active
                ? "bg-accent text-bg"
                : "text-fg-muted hover:text-fg-secondary"
            } disabled:opacity-60`}
            aria-pressed={active}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
