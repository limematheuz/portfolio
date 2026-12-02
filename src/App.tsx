import { useState } from "react";
import { ExperienceEducationSection } from "@/components/sections/ExperienceEducationSection";
import { FloatingDockNav } from "@/components/sections/FloatingDockNav";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { Navbar } from "@/components/sections/Navbar";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { StackSection } from "@/components/sections/StackSection";
import { type Locale } from "@/data/portfolio";
import { useTheme } from "@/hooks/use-theme";

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [locale, setLocale] = useState<Locale>("es");

  const toggleLocale = () => {
    setLocale((prev) => {
      const next = prev === "es" ? "en" : "es";
      document.documentElement.lang = next;
      return next;
    });
  };

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar
        locale={locale}
        onToggleLocale={toggleLocale}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main>
        <HeroSection locale={locale} theme={theme} />
        <ExperienceEducationSection locale={locale} />
        <ProjectsSection locale={locale} />
        <StackSection locale={locale} />
      </main>
      <Footer locale={locale} />
      <FloatingDockNav
        locale={locale}
        onToggleLocale={toggleLocale}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}

export default App;
