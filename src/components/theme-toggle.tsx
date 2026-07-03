import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

type ThemeToggleProps = {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
};

export function ThemeToggle({ theme, onThemeChange }: ThemeToggleProps): JSX.Element {
  const isDark = theme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
      className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-stroke-strong bg-surface-soft px-3 text-sm font-medium text-text-soft transition hover:border-accent hover:text-text"
      type="button"
      onClick={() => onThemeChange(nextTheme)}
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}
