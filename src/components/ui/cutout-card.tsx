import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/primitives";

export interface CutoutCardMedia {
  src: string;
  caption: string;
}

export interface CutoutCardProps {
  title: string;
  period: string;
  category: string;
  description: string;
  technologies: string[];
  media: CutoutCardMedia[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  liveLabel: string;
  codeLabel: string;
  inDevLabel: string;
}

export function CutoutCard({
  title,
  period,
  category,
  description,
  technologies,
  media,
  liveUrl,
  repoUrl,
  featured = false,
  liveLabel,
  codeLabel,
  inDevLabel,
}: CutoutCardProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentMedia = media[activeSlide] ?? media[0];
  const hasMultipleSlides = media.length > 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-colors duration-300 hover:border-accent/45",
        featured && "lg:col-span-2"
      )}
    >
      {/* Visual Cutout Image Stage */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-elevated">
        {currentMedia && (
          <img
            src={currentMedia.src}
            alt={`${title} — ${currentMedia.caption}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />
        )}

        {/* Subtle bottom vignette only for multi-slide caption legibility */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

        {/* Cult UI Top-Left Architectural Cutout Tab */}
        <div className="absolute top-0 left-0 z-10 flex items-center gap-2 rounded-br-2xl border-r border-b border-border bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>{category}</span>
        </div>

        {/* Cult UI Bottom-Right Cutout Action Notch */}
        <div className="absolute right-0 bottom-0 z-10 flex items-center gap-1.5 rounded-tl-2xl border-t border-l border-border bg-surface px-3 py-2">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-accent px-2.5 py-1 font-mono text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>{liveLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-lg border border-border bg-elevated px-2.5 py-1 font-mono text-xs text-muted">
              <Layers className="h-3 w-3 text-accent" />
              <span>{inDevLabel}</span>
            </span>
          )}

          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-elevated px-2.5 py-1 font-mono text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>{codeLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* Interactive Screenshot Switcher for multi-view projects (WorkHive & Elha) */}
        {hasMultipleSlides && (
          <div className="absolute top-2.5 right-3 z-10 flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2 py-1 text-white backdrop-blur-md">
            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev - 1 + media.length) % media.length)
              }
              aria-label="Captura anterior"
              className="cursor-pointer rounded-full p-0.5 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span
              title={currentMedia?.caption}
              className="max-w-[120px] truncate px-1 font-mono text-[11px]"
            >
              {activeSlide + 1}/{media.length} · {currentMedia?.caption}
            </span>
            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 1) % media.length)}
              aria-label="Siguiente captura"
              className="cursor-pointer rounded-full p-0.5 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Content Body */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              {title}
            </h3>
            <span className="font-mono text-xs text-muted">{period}</span>
          </div>
          <p className="text-sm leading-relaxed text-muted">{description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {technologies.map((tech) => (
            <Badge key={tech} variant="subtle">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
