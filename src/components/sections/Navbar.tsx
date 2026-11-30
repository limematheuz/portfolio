import { Moon, Sun } from "lucide-react";
import { type Locale, PROFILE_LINKS, UI_COPY } from "@/data/portfolio";

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export function Navbar({
  locale,
  onToggleLocale,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const t = UI_COPY[locale];

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-accent-foreground">
            MR
          </span>
          <span className="hidden sm:inline">Matheus Ribeiro</span>
          <span className="font-mono text-xs font-normal text-muted">
            · {PROFILE_LINKS.location}
          </span>
        </a>

        <div className="flex items-center gap-2">
          <nav
            aria-label="Secciones principales"
            className="mr-2 hidden items-center gap-5 text-sm font-medium text-muted md:flex"
          >
            <a
              href="#projects"
              className="transition-colors hover:text-foreground"
            >
              {t.navProjects}
            </a>
            <a
              href="#experience"
              className="transition-colors hover:text-foreground"
            >
              {t.navExperience}
            </a>
            <a
              href="#stack"
              className="transition-colors hover:text-foreground"
            >
              {t.navStack}
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-foreground"
            >
              {t.navContact}
            </a>
          </nav>

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={t.dockLang}
            className="inline-flex h-9 cursor-pointer items-center rounded-lg border border-border bg-surface px-2.5 font-mono text-xs font-semibold text-foreground transition-colors hover:border-accent/45 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {locale === "es" ? "EN" : "ES"}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? t.dockThemeLight : t.dockThemeDark
            }
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-accent/45 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
