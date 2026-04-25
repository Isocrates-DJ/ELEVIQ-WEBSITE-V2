import { cn } from "@/lib/cn";

type EyebrowProps = {
  className?: string;
  children: React.ReactNode;
};

export function Eyebrow({ className, children }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-fg-muted",
        className,
      )}
    >
      <span aria-hidden className="h-px w-6 bg-border-strong" />
      {children}
    </span>
  );
}
