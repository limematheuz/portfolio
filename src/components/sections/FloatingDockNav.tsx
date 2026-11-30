import {
  Briefcase,
  Code2,
  FolderGit2,
  Github,
  Home,
  Languages,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { Dock, DockIcon, DockSeparator } from "@/components/ui/dock";
import { type Locale, PROFILE_LINKS, UI_COPY } from "@/data/portfolio";

interface FloatingDockNavProps {
  locale: Locale;
  onToggleLocale: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export function FloatingDockNav({
  locale,
  onToggleLocale,
  theme,
  onToggleTheme,
}: FloatingDockNavProps) {
  const t = UI_COPY[locale];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-3">
      <div className="pointer-events-auto">
        <Dock iconSize={38} iconMagnification={54} iconDistance={130}>
          <DockIcon href="#top" label={t.dockHome}>
            <Home className="h-4 w-4" />
          </DockIcon>
          <DockIcon href="#projects" label={t.dockProjects}>
            <FolderGit2 className="h-4 w-4" />
          </DockIcon>
          <DockIcon href="#experience" label={t.dockExperience}>
            <Briefcase className="h-4 w-4" />
          </DockIcon>
          <DockIcon href="#stack" label={t.dockStack}>
            <Code2 className="h-4 w-4" />
          </DockIcon>

          <DockSeparator />

          <DockIcon href={PROFILE_LINKS.github} external label="GitHub">
            <Github className="h-4 w-4" />
          </DockIcon>
          <DockIcon href={PROFILE_LINKS.linkedin} external label="LinkedIn">
            <Linkedin className="h-4 w-4" />
          </DockIcon>
          <DockIcon href={`mailto:${PROFILE_LINKS.email}`} label="Email">
            <Mail className="h-4 w-4" />
          </DockIcon>

          <DockSeparator />

          <DockIcon onClick={onToggleLocale} label={t.dockLang}>
            <Languages className="h-4 w-4" />
          </DockIcon>
          <DockIcon
            onClick={onToggleTheme}
            label={theme === "dark" ? t.dockThemeLight : t.dockThemeDark}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </DockIcon>
        </Dock>
      </div>
    </div>
  );
}
