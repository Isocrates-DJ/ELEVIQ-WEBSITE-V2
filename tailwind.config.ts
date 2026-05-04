import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.5rem",
        md: "2rem",
      },
    },
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0A0A0B",
          elevated: "#111114",
          inset: "#070708",
        },
        border: {
          DEFAULT: "#1F1F23",
          strong: "#2A2A30",
        },
        fg: {
          DEFAULT: "#F5F5F7",
          secondary: "#B8B8C0",
          muted: "#8A8A93",
          subtle: "#5C5C65",
        },
        accent: {
          DEFAULT: "#E8A33D",
          hover: "#F4B557",
          subtle: "#E8A33D14",
          ring: "#E8A33D55",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // 1.25 modular scale; mobile body 15, desktop 16
        xs: ["0.75rem", { lineHeight: "1.5" }],
        sm: ["0.875rem", { lineHeight: "1.55" }],
        base: ["1rem", { lineHeight: "1.65" }],
        lg: ["1.25rem", { lineHeight: "1.55" }],
        xl: ["1.5625rem", { lineHeight: "1.4" }],
        "2xl": ["1.953rem", { lineHeight: "1.3" }],
        "3xl": ["2.441rem", { lineHeight: "1.2" }],
        "4xl": ["3.052rem", { lineHeight: "1.1" }],
        "5xl": ["3.815rem", { lineHeight: "1.05" }],
        "6xl": ["4.768rem", { lineHeight: "1" }],
      },
      letterSpacing: {
        tightest: "-0.03em",
        tighter: "-0.025em",
        tight: "-0.015em",
        normal: "0",
        mono: "-0.01em",
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "10px",
        md: "10px",
        lg: "16px",
        xl: "24px",
      },
      maxWidth: {
        prose: "65ch",
        container: "72rem",
        wide: "80rem",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "ambient-a": {
          "0%, 100%": { transform: "scale(1) translate(0px, 0px)" },
          "50%": { transform: "scale(1.18) translate(3%, -2%)" },
        },
        "ambient-b": {
          "0%, 100%": { transform: "scale(1) translate(0px, 0px)" },
          "50%": { transform: "scale(0.88) translate(-4%, 3%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 400ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "ambient-a": "ambient-a 11s ease-in-out infinite",
        "ambient-b": "ambient-b 15s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
