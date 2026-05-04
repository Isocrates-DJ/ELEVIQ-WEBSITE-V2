import { cn } from "@/lib/cn";

type SectionProps = {
  id?: string;
  size?: "default" | "hero" | "large" | "compact";
  className?: string;
  children: React.ReactNode;
};

const sizeClasses = {
  default: "py-24 md:py-32",
  hero: "pt-28 pb-24 md:pt-36 md:pb-32",
  large: "py-28 md:py-40",
  compact: "py-16 md:py-20",
} as const;

export function Section({
  id,
  size = "default",
  className,
  children,
}: SectionProps) {
  return (
    <section id={id} className={cn(sizeClasses[size], className)}>
      {children}
    </section>
  );
}
