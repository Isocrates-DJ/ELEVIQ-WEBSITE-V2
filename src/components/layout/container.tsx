import { cn } from "@/lib/cn";

type ContainerProps = {
  as?: "div" | "section" | "header" | "footer" | "main" | "nav" | "article";
  size?: "default" | "wide" | "prose";
  className?: string;
  children: React.ReactNode;
};

const sizeClasses = {
  default: "max-w-container",
  wide: "max-w-wide",
  prose: "max-w-prose",
} as const;

export function Container({
  as: Tag = "div",
  size = "default",
  className,
  children,
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-6 md:px-8",
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
