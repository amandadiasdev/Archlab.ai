import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "hsl(var(--bg))",
        "bg-soft": "hsl(var(--bg-soft))",
        "bg-elevated": "hsl(var(--bg-elevated))",
        surface: "hsl(var(--surface))",
        "surface-soft": "hsl(var(--surface-soft))",
        "surface-raised": "hsl(var(--surface-raised))",
        "surface-inset": "hsl(var(--surface-inset))",
        stroke: "hsl(var(--stroke))",
        "stroke-strong": "hsl(var(--stroke-strong))",
        text: "hsl(var(--text))",
        "text-soft": "hsl(var(--text-soft))",
        "text-muted": "hsl(var(--text-muted))",
        "text-faint": "hsl(var(--text-faint))",
        accent: "hsl(var(--accent))",
        "accent-hover": "hsl(var(--accent-hover))",
        "accent-strong": "hsl(var(--accent-strong))",
        "accent-soft": "hsl(var(--accent-soft))",
        success: "hsl(var(--success))",
        warning: "hsl(var(--warning))",
        danger: "hsl(var(--danger))",
        info: "hsl(var(--info))",
      },
      fontFamily: {
        sans: ["Google Sans", "Inter", "Geist", "Satoshi", "system-ui", "sans-serif"],
      },
      fontVariantNumeric: {
        tabular: "tabular-nums",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;

export default config;
