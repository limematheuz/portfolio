import { useState } from "react";
import { ArrowDownRight, FileText, Github, Linkedin, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import {
  type DistortionMode,
  PixelatedCanvas,
} from "@/components/ui/pixelated-canvas";
import { ButtonLink } from "@/components/ui/primitives";
import { type Locale, PROFILE_LINKS, UI_COPY } from "@/data/portfolio";

interface HeroSectionProps {
  locale: Locale;
  theme: "light" | "dark";
}

export function HeroSection({ locale, theme }: HeroSectionProps) {
  const t = UI_COPY[locale];
  const [mode, setMode] = useState<DistortionMode>("swirl");
  const [cellSize, setCellSize] = useState<number>(4);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border blueprint-grid"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:pt-20 lg:pb-24">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/35 bg-accent-soft px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>{t.internshipPill}</span>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-sm font-medium text-muted">
              {t.heroGreeting} · Full Stack Developer
            </p>
            <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.4rem]">
              {t.heroHeadline}
            </h1>
          </div>

          <p className="max-w-[64ch] text-base leading-relaxed text-muted sm:text-lg">
            {t.heroBio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <ButtonLink href="#projects" variant="primary">
              <span>{t.ctaProjects}</span>
              <ArrowDownRight className="h-4 w-4" />
            </ButtonLink>

            <ButtonLink
              href={PROFILE_LINKS.cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <FileText className="h-4 w-4 text-accent" />
              <span>{t.ctaResume}</span>
            </ButtonLink>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-accent/45 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-accent/45 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Centerpiece: Aceternity Interactive PixelatedCanvas Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          className="mx-auto w-full max-w-[430px]"
        >
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
            {/* Top Frame Bar */}
            <div className="flex items-center justify-between border-b border-border bg-elevated/65 px-4 py-2.5 font-mono text-[11px] text-muted">
              <div className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>{t.canvasLabel}</span>
              </div>
              <span className="tabular-nums">
                {coords ? `x:${coords.x} y:${coords.y}` : `${cellSize}px grid`}
              </span>
            </div>

            {/* Canvas Stage */}
            <div className="relative flex items-end justify-center bg-gradient-to-b from-transparent via-accent-soft/25 to-accent-soft/55 pt-4">
              <PixelatedCanvas
                src="/images/matheus-portrait.png"
                width={390}
                height={410}
                cellSize={cellSize}
                dotScale={0.86}
                shape="square"
                interactive
                distortionMode={mode}
                distortionRadius={95}
                distortionStrength={15}
                followSpeed={0.18}
                dropoutStrength={0.05}
                tintColor={theme === "dark" ? "#3b82f6" : "#2563eb"}
                tintStrength={theme === "dark" ? 0.14 : 0.08}
                onPointerCoordsChange={setCoords}
              />
            </div>

            {/* Interactive Canvas Controls Footer */}
            <div className="flex items-center justify-between gap-2 border-t border-border bg-surface px-4 py-2.5 font-mono text-xs">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMode("swirl")}
                  className={`cursor-pointer rounded-md px-2 py-1 transition-colors ${
                    mode === "swirl"
                      ? "bg-accent text-accent-foreground"
                      : "bg-elevated text-muted hover:text-foreground"
                  }`}
                >
                  {t.canvasModeSwirl}
                </button>
                <button
                  type="button"
                  onClick={() => setMode("repel")}
                  className={`cursor-pointer rounded-md px-2 py-1 transition-colors ${
                    mode === "repel"
                      ? "bg-accent text-accent-foreground"
                      : "bg-elevated text-muted hover:text-foreground"
                  }`}
                >
                  {t.canvasModeRepel}
                </button>
              </div>

              <div className="flex items-center gap-1">
                {[3, 4, 6].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setCellSize(size)}
                    className={`cursor-pointer rounded-md px-2 py-1 transition-colors ${
                      cellSize === size
                        ? "border border-accent/40 bg-accent-soft text-accent"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {size}px
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
