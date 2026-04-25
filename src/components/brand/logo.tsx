import Link from "next/link";
import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  href?: string | null;
  ariaLabel?: string;
};

export function Logo({
  className,
  href = "/",
  ariaLabel = "Eleviq home",
}: LogoProps) {
  const content = (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-sans text-fg",
        className,
      )}
    >
      <LogoMark className="h-[18px] w-[18px]" />
      <span className="text-[17px] font-medium tracking-tight leading-none">
        Eleviq
      </span>
    </span>
  );

  if (href === null) return content;

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className="inline-flex items-center transition-opacity duration-200 hover:opacity-80"
    >
      {content}
    </Link>
  );
}

function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
    >
      <rect x="2" y="3" width="14" height="2" rx="1" fill="#E8A33D" />
      <rect
        x="2"
        y="8"
        width="14"
        height="2"
        rx="1"
        fill="#E8A33D"
        fillOpacity="0.65"
      />
      <rect
        x="2"
        y="13"
        width="14"
        height="2"
        rx="1"
        fill="#E8A33D"
        fillOpacity="0.35"
      />
    </svg>
  );
}
