import Link from "next/link";
import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  href?: string;
  withWordmark?: boolean;
};

export function Logo({ className, href = "/", withWordmark = true }: LogoProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span aria-hidden className="relative inline-block h-7 w-7">
        <svg
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          <rect
            x="0.5"
            y="0.5"
            width="27"
            height="27"
            rx="7.5"
            fill="#0E0E12"
            stroke="#2A2A30"
          />
          <path
            d="M8 19V9h12v2.6h-9.2v1.7h7.8v2.4h-7.8v2.7H20V21H8z"
            fill="#E8A33D"
          />
          <circle cx="22.4" cy="6" r="2" fill="#E8A33D" opacity="0.9" />
        </svg>
      </span>
      {withWordmark && (
        <span className="font-sans text-base font-semibold tracking-tight text-fg">
          Eleviq
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="inline-flex items-center rounded-md outline-none transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-accent-ring"
        aria-label="Eleviq home"
      >
        {content}
      </Link>
    );
  }

  return content;
}
