"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";

const STORAGE_KEY = "eleviq-announcement-dismissed-v1";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(false);
  const { tr } = useLocale();

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) setVisible(true);
  }, []);

  function dismiss() {
    localStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="relative z-50 border-b border-accent/20 bg-accent/[0.07] px-4 py-2.5">
      <div className="flex items-center justify-center gap-3">
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        <p className="text-center text-xs text-fg-secondary">
          <span className="font-medium text-fg">{tr.announcement.badge}</span>
          {" "}{tr.announcement.text}{" "}
          <Link
            href="/waitlist"
            className="font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
          >
            {tr.announcement.cta}
          </Link>
        </p>
      </div>
      <button
        onClick={dismiss}
        aria-label={tr.announcement.dismiss}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-fg-muted transition-colors hover:text-fg"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
