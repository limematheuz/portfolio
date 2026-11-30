import { ArrowUpRight, FileText, Guitar, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/primitives";
import { type Locale, PROFILE_LINKS, UI_COPY } from "@/data/portfolio";

export function Footer({ locale }: { locale: Locale }) {
  const t = UI_COPY[locale];

  return (
    <footer id="contact" className="pt-20 pb-32 sm:pt-24 sm:pb-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-3xl border border-border bg-surface p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                <Guitar className="h-4 w-4" />
                <span>Barcelona · Girona</span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {t.footerHeadline}
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {t.footerSub}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink
                href={`mailto:${PROFILE_LINKS.email}`}
                variant="primary"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE_LINKS.email}</span>
              </ButtonLink>

              <ButtonLink
                href={PROFILE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>

              <ButtonLink
                href={PROFILE_LINKS.cvPdf}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <FileText className="h-4 w-4 text-accent" />
                <span>CV PDF</span>
              </ButtonLink>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 font-mono text-xs text-muted">
            <span>© {new Date().getFullYear()} Matheus Ribeiro Lima</span>
            <span>React 19 · TypeScript · Tailwind v4 · Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
